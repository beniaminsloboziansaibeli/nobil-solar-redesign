<?php
/**
 * SEO parity (task 4.7). Titles, descriptions and robots stay Yoast fields (filled by tools/wp/import-content.php from the
 * prototype heads); this file only adds what Yoast cannot know:
 * - projects are public (single pages /project/<town>/ in the sitemap; the ACF post type keeps public = false for the old theme);
 * - schema: the Yoast Organization becomes a LocalBusiness (address, phone, hours, area; no self-serving rating), service pages get a
 *   Service, pages with an FAQ section become an FAQPage. Rating = Widget Google Reviews data (user 2026-10-26).
 */

defined( 'ABSPATH' ) || exit;

add_filter( 'register_post_type_args', function ( $args, $type ) {
	if ( 'project' === $type ) {
		$args['public'] = true;
	}
	return $args;
}, 10, 2 );

/*
 * Archives the new site has no layout for (5.2): category / tag archives → 301 to the Ratgeber (they printed every post as
 * a full article with its own H1); the site has no search form, so search URLs answer 404. Author and date archives are
 * already redirected by Yoast. Categories leave the sitemap.
 */
add_action( 'template_redirect', function () {
	if ( is_category() || is_tag() ) {
		wp_safe_redirect( home_url( '/blog/' ), 301 );
		exit;
	}
	// Old PV landing page (removed in the 2026-11-20 relaunch) → its successor (R13, owner-approved 2026-11-28).
	if ( is_404() && '/photovoltaik-augsburg' === untrailingslashit( (string) wp_parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH ) ) ) {
		wp_safe_redirect( home_url( '/photovoltaik/' ), 301 );
		exit;
	}
	if ( is_search() ) {
		global $wp_query;
		$wp_query->set_404();
		status_header( 404 );
		nocache_headers();
	}
} );

add_filter( 'wpseo_sitemap_exclude_taxonomy', function ( $exclude, $taxonomy ) {
	return in_array( $taxonomy, array( 'category', 'post_tag' ), true ) ? true : $exclude;
}, 10, 2 );

/*
 * Ratgeber articles name the company, not the WordPress user (5.3): the posts belong to „admin", whose name and Gravatar
 * (hash of the e-mail address) Yoast printed as author (schema Person, meta author, Slack „Verfasst von"). Visitors also do
 * not get the user list from the REST API (name, old agency URL, Gravatar); logged-in editors still do.
 */
add_filter( 'wpseo_schema_needs_author', '__return_false' );
add_filter( 'wpseo_schema_article', function ( $data ) {
	$data['author'] = array( '@id' => trailingslashit( home_url() ) . '#organization' );
	return $data;
} );
add_filter( 'wpseo_meta_author', '__return_empty_string' );
add_filter( 'the_author', function ( $name ) {
	return is_feed() ? 'Nobil Solar' : $name; // RSS <dc:creator>
} );
add_filter( 'wpseo_enhanced_slack_data', function ( $data ) {
	unset( $data[ __( 'Written by', 'wordpress-seo' ) ] );
	return $data;
} );
add_filter( 'rest_endpoints', function ( $endpoints ) {
	if ( ! is_user_logged_in() ) {
		unset( $endpoints['/wp/v2/users'], $endpoints['/wp/v2/users/(?P<id>[\d]+)'] );
	}
	return $endpoints;
} );

/** „86150 Augsburg" → [ '86150', 'Augsburg' ]. */
function nobil_postal_parts( $city ) {
	return preg_match( '/^(\d{5})\s+(.+)$/u', trim( $city ), $m ) ? array( $m[1], $m[2] ) : array( '', $city );
}

/** Opening hours „Mo–Sa 07:30–18:00 Uhr" → schema OpeningHoursSpecification ([] if the text has another shape). */
function nobil_opening_hours() {
	$days = array( 'Mo' => 'Monday', 'Di' => 'Tuesday', 'Mi' => 'Wednesday', 'Do' => 'Thursday', 'Fr' => 'Friday', 'Sa' => 'Saturday', 'So' => 'Sunday' );
	if ( ! preg_match( '/^(Mo|Di|Mi|Do|Fr|Sa|So)\s*[–-]\s*(Mo|Di|Mi|Do|Fr|Sa|So),?\s+(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/u', nobil_option( 'hours' ), $m ) ) {
		return array();
	}
	$keys = array_keys( $days );
	$span = array_slice( $keys, array_search( $m[1], $keys, true ), array_search( $m[2], $keys, true ) - array_search( $m[1], $keys, true ) + 1 );
	return array( array(
		'@type'     => 'OpeningHoursSpecification',
		'dayOfWeek' => array_map( function ( $d ) use ( $days ) {
			return $days[ $d ];
		}, $span ),
		'opens'     => $m[3],
		'closes'    => $m[4],
	) );
}

add_filter( 'wpseo_schema_organization', function ( $data ) {
	list( $zip, $town ) = nobil_postal_parts( nobil_option( 'city' ) );
	$data['@type']     = array( 'Organization', 'HomeAndConstructionBusiness' );
	$data['legalName'] = nobil_option( 'company' );
	$data['address']   = array(
		'@type'           => 'PostalAddress',
		'streetAddress'   => nobil_option( 'street' ),
		'postalCode'      => $zip,
		'addressLocality' => $town,
		'addressRegion'   => 'Bayern',
		'addressCountry'  => 'DE',
	);
	$data['telephone']  = '+' . nobil_phone_digits( nobil_option( 'phone' ) );
	$data['email']      = nobil_option( 'email' );
	$data['areaServed'] = array( 'Bayern', 'Baden-Württemberg' );
	$data['hasMap']     = nobil_option( 'maps_url' );
	$data['sameAs']     = array_values( array_filter( array( nobil_option( 'facebook' ), nobil_option( 'instagram' ), nobil_option( 'youtube' ) ) ) );
	$hours              = nobil_opening_hours();
	if ( $hours ) {
		$data['openingHoursSpecification'] = $hours;
	}
	$google = nobil_google_place();
	if ( $google ) {
		$data['geo'] = array( '@type' => 'GeoCoordinates', 'latitude' => $google['lat'], 'longitude' => $google['lon'] );
		// no aggregateRating: our own Google rating on our own LocalBusiness/Organization is a self-serving review, which Google's
		// review-snippet guidelines exclude (offer-7-tage DRAFT 2026-11-27; SEO L-10, L-15). The 4,9 stays visible as text on the page.
	}
	return $data;
} );

add_filter( 'wpseo_schema_graph', function ( $graph, $context ) {
	if ( ! is_singular() ) {
		return $graph;
	}
	$id      = get_queried_object_id();
	$org     = array( '@id' => trailingslashit( home_url() ) . '#organization' );
	$webpage = null;
	foreach ( $graph as $i => $piece ) {
		if ( isset( $piece['@type'] ) && in_array( 'WebPage', (array) $piece['@type'], true ) ) {
			$webpage = $i;
		}
	}

	// service pages: one Service, offered by the business
	if ( 'product' === get_post_type( $id ) ) {
		$graph[] = array(
			'@type'       => 'Service',
			'@id'         => get_permalink( $id ) . '#service',
			'name'        => get_the_title( $id ),
			'serviceType' => preg_replace( '/\s+(Augsburg|München)$/u', '', get_the_title( $id ) ),
			'description' => (string) get_post_meta( $id, '_yoast_wpseo_metadesc', true ),
			'url'         => get_permalink( $id ),
			'provider'    => $org,
			'areaServed'  => false !== strpos( get_the_title( $id ), 'München' ) ? 'München' : array( 'Bayern', 'Baden-Württemberg' ),
		);
	}

	// pages with an FAQ section: the WebPage is also an FAQPage
	$questions = array();
	foreach ( nobil_sections( $id ) as $row ) {
		if ( 'faq' === $row['acf_fc_layout'] && ! empty( $row['items'] ) ) {
			foreach ( $row['items'] as $item ) {
				$questions[] = array(
					'@type'          => 'Question',
					'name'           => wp_strip_all_tags( $item['question'] ),
					'acceptedAnswer' => array( '@type' => 'Answer', 'text' => trim( wp_strip_all_tags( $item['answer'] ) ) ),
				);
			}
		}
	}
	if ( $questions && null !== $webpage ) {
		$graph[ $webpage ]['@type']      = array_values( array_unique( array_merge( (array) $graph[ $webpage ]['@type'], array( 'FAQPage' ) ) ) );
		$graph[ $webpage ]['mainEntity'] = $questions;
	}
	return $graph;
}, 10, 2 );

/**
 * Breadcrumbs in the schema = the visible ones: Startseite › (Projekte | Ratgeber) › page. The page label is the section's
 * „Name im Brotkrümelpfad" (crumb), else the title; projects use the town, Ratgeber articles their title.
 */
add_filter( 'wpseo_breadcrumb_links', function ( $links ) {
	if ( ! is_singular() ) {
		return $links;
	}
	$id    = get_queried_object_id();
	$type  = get_post_type( $id );
	$items = array( array( 'url' => home_url( '/' ), 'text' => 'Startseite' ) );
	$label = get_the_title( $id );
	if ( 'project' === $type ) {
		$items[] = array( 'url' => home_url( '/projects/' ), 'text' => 'Projekte' );
		$label   = (string) get_field( 'nb_place', $id );
	} elseif ( 'post' === $type ) {
		$items[] = array( 'url' => home_url( '/blog/' ), 'text' => 'Ratgeber' );
	} else {
		foreach ( nobil_sections( $id ) as $row ) {
			if ( ! empty( $row['crumb'] ) ) {
				$label = $row['crumb'];
				break;
			}
		}
	}
	if ( 'page' !== $type || (int) get_option( 'page_on_front' ) !== $id ) {
		$items[] = array( 'url' => get_permalink( $id ), 'text' => wp_strip_all_tags( $label ), 'id' => $id );
	}
	return $items;
} );
