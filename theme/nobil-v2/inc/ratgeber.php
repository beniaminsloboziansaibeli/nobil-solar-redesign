<?php
/**
 * Ratgeber (blog) data for the list stage and the article: one array per post. Category = the linked service page
 * (nb_service), reading time from the word count (≈ 200 words / minute), table of contents from the h2 ids,
 * teaser = the article's own short answer (callout--answer) or its lead. Source: tools/proto/blog.mjs.
 */

defined( 'ABSPATH' ) || exit;

function nobil_post_data( $post_id ) {
	$content = (string) get_post_field( 'post_content', $post_id );
	$lead    = (string) get_field( 'nb_lead', $post_id );
	$service = (int) get_field( 'nb_service', $post_id );
	$key     = (array) get_field( 'nb_key', $post_id );
	$words   = count( preg_split( '/\s+/u', trim( wp_strip_all_tags( $lead . ' ' . $content ) ), -1, PREG_SPLIT_NO_EMPTY ) );
	preg_match_all( '/<h2 id="([^"]+)"[^>]*>(.*?)<\/h2>/s', $content, $h2, PREG_SET_ORDER );
	$teaser = preg_match( '/callout--answer"><p>(?:<strong>[^<]*<\/strong>)?\s*(.*?)<\/p>/s', $content, $m )
		? wp_strip_all_tags( $m[1] )
		: nobil_excerpt( $lead, 200 );
	return array(
		'id'       => (int) $post_id,
		'url'      => get_permalink( $post_id ),
		'title'    => get_the_title( $post_id ),
		'date'     => get_the_date( 'Y-m-d', $post_id ),
		'datetext' => get_the_date( 'j. F Y', $post_id ),
		'minutes'  => max( 1, (int) ceil( $words / 200 ) ),
		'category' => $service ? nobil_service_title( $service ) : 'Ratgeber',
		'cat_url'  => $service ? get_permalink( $service ) : home_url( '/blog/' ),
		'lead'     => $lead,
		'teaser'   => $teaser,
		'key'      => $key,
		'toc'      => array_map( function ( $h ) {
			return array( 'id' => $h[1], 'text' => wp_strip_all_tags( $h[2] ) );
		}, $h2 ),
	);
}

/** Name of a service page as in the services list (menu), else its post title. */
function nobil_service_title( $post_id ) {
	$path = wp_make_link_relative( get_permalink( $post_id ) );
	foreach ( nobil_services() as $service ) {
		if ( $service['path'] === $path ) {
			return $service['title'];
		}
	}
	return get_the_title( $post_id );
}

/** Lead shortened at a word boundary („…"). */
function nobil_excerpt( $text, $max = 170 ) {
	if ( mb_strlen( $text ) <= $max ) {
		return $text;
	}
	$cut = mb_substr( $text, 0, $max + 1 ); // like JS lastIndexOf(" ", max): a space right at max counts
	return mb_substr( $cut, 0, mb_strrpos( $cut, ' ' ) ) . ' …';
}

/** Published articles, newest first; $with_key: only those with a key figure (list stage). */
function nobil_posts( $with_key = false ) {
	$ids   = get_posts( array( 'post_type' => 'post', 'post_status' => 'publish', 'numberposts' => -1, 'fields' => 'ids', 'orderby' => 'date', 'order' => 'DESC' ) );
	$posts = array_map( 'nobil_post_data', $ids );
	return $with_key ? array_values( array_filter( $posts, function ( $p ) {
		return '' !== (string) ( isset( $p['key']['num'] ) ? $p['key']['num'] : '' );
	} ) ) : $posts;
}

/** The key figure: <span class="$class"><small>pre</small><span data-num>num</span><small class="$class-unit">unit</small></span>. */
function nobil_key_number( $key, $class ) {
	return '<span class="' . $class . '">' . ( ! empty( $key['pre'] ) ? '<small>' . esc_html( $key['pre'] ) . '</small>' : '' )
		. '<span' . ( ! empty( $key['count'] ) ? ' data-num' : '' ) . '>' . esc_html( $key['num'] ) . '</span><small class="' . $class . '-unit">' . esc_html( $key['unit'] ) . '</small></span>';
}

/** Table of contents (Ratgeber, legal pages). Source: tools/proto/blog.mjs toc(). */
function nobil_toc( $toc, $class = 'toc', $open = false ) {
	$html = '<nav class="' . $class . '" aria-labelledby="toc-title">
			<details class="toc__box"' . ( $open ? ' open' : '' ) . ' data-toc-details>
				<summary class="toc__summary"><span id="toc-title">Inhalt</span><span class="toc__count">' . count( $toc ) . ' Abschnitte</span>' . nobil_icon( 'chevron-down' ) . '</summary>
				<ol class="toc__list">';
	foreach ( $toc as $t ) {
		$html .= '
					<li><a href="#' . esc_attr( $t['id'] ) . '">' . esc_html( $t['text'] ) . '</a></li>';
	}
	return $html . '
				</ol>
			</details>
		</nav>';
}
