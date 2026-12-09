<?php
/**
 * Section builder output (task 4.4): every row of the flexible field `nb_sections` is printed by
 * template-parts/sections/<layout>.php with the same markup as the prototype section (tools/proto/*.mjs).
 * Helpers here are shared by those parts: H1 rule, text output, images, placeholders, key figures, generated art.
 */

defined( 'ABSPATH' ) || exit;

/** Visible rows of the section builder, or an empty array (rows switched to „Abschnitt ausblenden" keep their content but are left out). */
function nobil_sections( $post_id = null ) {
	if ( ! function_exists( 'get_field' ) ) {
		return array();
	}
	$rows = get_field( 'nb_sections', $post_id ? $post_id : get_the_ID() );
	return is_array( $rows ) ? array_values( array_filter( $rows, function ( $row ) {
		return empty( $row['hide'] );
	} ) ) : array();
}

/** Does this page carry the inline quiz (#quiz)? Otherwise quiz links go to the /quiz/ page. */
function nobil_quiz_href( $post_id = null ) {
	foreach ( nobil_sections( $post_id ) as $row ) {
		if ( 'quiz_inline' === $row['acf_fc_layout'] ) {
			return '#quiz';
		}
	}
	return home_url( '/quiz/' );
}

/** Prints all sections; returns false when the page has none (caller shows the editor content instead). */
function nobil_render_sections( $post_id = null ) {
	$rows = nobil_sections( $post_id );
	if ( ! $rows ) {
		return false;
	}
	foreach ( $rows as $i => $row ) {
		$layout = sanitize_key( $row['acf_fc_layout'] );
		ob_start();
		get_template_part( 'template-parts/sections/' . str_replace( '_', '-', $layout ), null, array( 's' => $row, 'i' => $i ) );
		echo nobil_keep_ranges( ob_get_clean() ); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in the parts
		if ( 'hero_home' === $layout && is_front_page() && nobil_promo_active() ) {
			get_template_part( 'template-parts/offer-strip' ); // year-end offer strip, in the flow right under the hero (until NOBIL_PROMO_UNTIL)
		}
	}
	return true;
}

/** Does any section of this page carry the page heading? (templates then skip their own H1) */
function nobil_sections_have_h1( $post_id = null ) {
	$h1 = array( 'hero_home', 'hero_page', 'hero_intro', 'contact', 'projects_list', 'posts_list', 'quiz_full', 'article', 'thanks' );
	foreach ( nobil_sections( $post_id ) as $row ) {
		if ( in_array( $row['acf_fc_layout'], $h1, true ) ) {
			return true;
		}
	}
	return false;
}

/**
 * One H1 per page: the first section that asks gets it, later ones get an H2.
 * Returns the tag name to print.
 */
function nobil_heading_tag() {
	static $used = false;
	if ( $used ) {
		return 'h2';
	}
	$used = true;
	return 'h1';
}

/** Ranges like „1–2 Werktage" never break at the dash: word joiners around it, in text only (prototype page()). */
function nobil_keep_ranges( $html ) {
	return preg_replace_callback( '/>([^<]+)</', function ( $m ) {
		return '>' . preg_replace( '/(\d)–(\d)/u', '$1&#8288;–&#8288;$2', $m[1] ) . '<';
	}, $html );
}

/** Editor text in a single-line field: plain text plus the few inline tags the copy uses (&nbsp;, <br>, <strong> …). */
function nobil_inline( $text ) {
	return wp_kses(
		(string) $text,
		array(
			'a'      => array( 'href' => true, 'class' => true, 'rel' => true ),
			'br'     => array(),
			'strong' => array(),
			'b'      => array(),
			'em'     => array(),
			'small'  => array(),
			'span'   => array( 'class' => true ),
			'sub'    => array(),
			'sup'    => array(),
		)
	);
}

/** Textarea with one item per line → array of non-empty lines. */
function nobil_lines( $text ) {
	return array_values( array_filter( array_map( 'trim', preg_split( '/\R/', (string) $text ) ), 'strlen' ) );
}

/** One <li> per line of a textarea ('' when empty). */
function nobil_list( $text, $class = '' ) {
	$lines = nobil_lines( $text );
	return $lines ? '<ul' . ( $class ? ' class="' . esc_attr( $class ) . '"' : '' ) . '>' . implode( '', array_map( function ( $li ) {
		return '<li>' . nobil_inline( $li ) . '</li>';
	}, $lines ) ) . '</ul>' : '';
}

/** Running text that may carry an open note („… [[TODO: …]]"): live without the note, local/staging with it. */
function nobil_open( $text ) {
	return nobil_show_drafts() ? (string) $text : trim( preg_replace( '/\s*\[\[TODO.*?\]\]/su', '', (string) $text ) );
}

/** Key figure of a product; a range („6,3–" + „15,8") reads as one figure (prototype service.mjs asRange/keyFigure). */
function nobil_product_figure( $f ) {
	$pre = isset( $f['pre'] ) ? (string) $f['pre'] : '';
	$num = isset( $f['num'] ) ? (string) $f['num'] : '';
	if ( preg_match( '/[–-]$/u', $pre ) ) {
		$num = $pre . $num;
		$pre = '';
	}
	return '<p class="specs__num">' . ( '' !== $pre ? '<small>' . esc_html( $pre ) . ' </small>' : '' ) . esc_html( $num ) . '<small>' . esc_html( isset( $f['unit'] ) ? $f['unit'] : '' ) . '</small></p>
				<p class="specs__label">' . nobil_inline( isset( $f['label'] ) ? $f['label'] : '' ) . '</p>';
}

/** Brand logo from the theme's partner list, else the name as a word mark (e.g. Sigenergy). */
function nobil_brand_mark( $file, $name ) {
	$logo = $file ? nobil_partner_logo( $file ) : '';
	return $logo ? $logo : '<span class="brand-wordmark">' . esc_html( $name ) . '</span>';
}

/** Two-digit counter: 1 → „01". */
function nobil_pad( $n ) {
	return str_pad( (string) $n, 2, '0', STR_PAD_LEFT );
}

/** The phone link used in running text („oder anrufen: …"). */
function nobil_tel_link() {
	$phone = nobil_option( 'phone' );
	return sprintf( '<a class="link" href="%s">%s</a>', esc_url( nobil_tel_href( $phone ) ), esc_html( $phone ) );
}

/** Stars of the Google rating (decorative). */
function nobil_stars() {
	return '<span class="rating__stars" aria-hidden="true">' . str_repeat( nobil_icon( 'star' ), 5 ) . '</span>';
}

/**
 * Media-library image in a <picture> wrapper, like the prototype's pic() (the CSS styles „.x img").
 * $attr: alt, loading (lazy by default; 'eager' for the LCP image), fetchpriority, sizes, style, picture (class of <picture>).
 * WordPress adds width/height + srcset.
 */
function nobil_image( $id, $size = 'large', $attr = array() ) {
	if ( ! $id ) {
		return '';
	}
	$class = isset( $attr['picture'] ) ? $attr['picture'] : '';
	unset( $attr['picture'] );
	$attr = array_merge( array( 'loading' => 'lazy', 'decoding' => 'async' ), array_filter( $attr, 'strlen' ) );
	if ( 'eager' === $attr['loading'] ) {
		unset( $attr['loading'] );
	}
	$img = wp_get_attachment_image( $id, $size, false, $attr );
	return $img ? '<picture' . ( $class ? ' class="' . esc_attr( $class ) . '"' : '' ) . '>' . $img . '</picture>' : '';
}

/**
 * Launch guard: open content („[[TODO …]]" in a field, prototype labels, the MEDIA.md id on photo placeholders) shows on local
 * and staging so it gets filled, never on the live site (WordPress environment type „production", the default without
 * WP_ENVIRONMENT_TYPE). Filter nobil_show_drafts to force either way.
 */
function nobil_show_drafts() {
	return (bool) apply_filters( 'nobil_show_drafts', 'production' !== wp_get_environment_type() );
}

/** True when a value is still open content („[[TODO …]]") or empty. */
function nobil_is_todo( $value ) {
	return '' === trim( (string) $value ) || false !== strpos( (string) $value, '[[TODO' );
}

/** The value, or '' when it is open content and drafts are hidden (callers then leave out the element). */
function nobil_filled( $value ) {
	return nobil_is_todo( $value ) && ( '' === trim( (string) $value ) || ! nobil_show_drafts() ) ? '' : (string) $value;
}

/** Photo placeholder until the real photo exists (docs/MEDIA.md, DESIGN §6b); live: an empty surface, without icon and MEDIA.md id. */
function nobil_media_ph( $media_id, $label, $ratio = '4 / 5', $dark = false ) {
	if ( ! nobil_show_drafts() ) {
		return sprintf( '<div class="media-ph%s" style="--ratio: %s" aria-hidden="true"></div>', $dark ? ' media-ph--dark' : '', esc_attr( $ratio ) ); // no photo yet: a calm surface, nothing announced
	}
	return sprintf(
		'<div class="media-ph%s is-proto" data-media="%s · %s" style="--ratio: %s" role="img" aria-label="%s (Platzhalter)">%s</div>',
		$dark ? ' media-ph--dark' : '',
		esc_attr( $media_id ),
		esc_attr( str_replace( ' ', '', $ratio ) ),
		esc_attr( $ratio ),
		esc_attr( $label ),
		nobil_icon( 'map-pin' )
	);
}

/** Key figure „<small>bis zu </small>22<small> kW</small>" (+ optional star). */
function nobil_figure( $row ) {
	$html  = ! empty( $row['pre'] ) ? '<small>' . esc_html( $row['pre'] ) . ' </small>' : '';
	$html .= esc_html( isset( $row['num'] ) ? $row['num'] : '' );
	$html .= ! empty( $row['unit'] ) ? '<small>' . esc_html( $row['unit'] ) . '</small>' : '';
	$html .= ! empty( $row['star'] ) ? '<span class="rating__stars" aria-hidden="true">' . nobil_icon( 'star' ) . '</span>' : '';
	return $html;
}

/** Breadcrumb „Startseite › <current page>" ($label: short name, default the post title). */
function nobil_breadcrumb( $label = '', $post_id = null ) {
	$post_id = $post_id ? $post_id : get_the_ID();
	return sprintf(
		'<nav class="breadcrumb" aria-label="Brotkrümelnavigation"><ol><li><a href="%s">Startseite</a></li><li><a href="%s" aria-current="page">%s</a></li></ol></nav>',
		esc_url( home_url( '/' ) ),
		esc_url( get_permalink( $post_id ) ),
		$label ? nobil_inline( $label ) : esc_html( get_the_title( $post_id ) )
	);
}

/** Opening hours in running text: „Mo–Sa, 07:30–18:00 Uhr" (the option reads „Mo–Sa 07:30–18:00 Uhr"). */
function nobil_hours_text() {
	return preg_replace( '/^(\S+) (?=\d)/u', '$1, ', nobil_option( 'hours' ) );
}

/** Generated illustration from art/ (tools/proto/gen-theme-art.mjs); $vars replace {{name}} placeholders. */
function nobil_art( $name, $vars = array() ) {
	$file = get_theme_file_path( 'art/' . $name );
	if ( ! file_exists( $file ) ) {
		return '';
	}
	$html = preg_replace( '/^<!--.*?-->\s*/s', '', file_get_contents( $file ) );
	$vars['assets'] = untrailingslashit( nobil_asset( '' ) );
	foreach ( $vars as $key => $value ) {
		$html = str_replace( '{{' . $key . '}}', $value, $html );
	}
	return $html;
}

/** Region map: size + projection (art/map.json) and lon/lat → map units. */
function nobil_map() {
	static $map = null;
	if ( null === $map ) {
		$map = json_decode( (string) file_get_contents( get_theme_file_path( 'art/map.json' ) ), true );
	}
	return $map;
}

function nobil_map_point( $lon, $lat ) {
	$m = nobil_map();
	return array( ( $lon - $m['w'] ) * $m['K'] * $m['scale'], ( $m['n'] - $lat ) * $m['scale'] );
}

/** Percentage of the map size, like the prototype's pct(). */
function nobil_map_pct( $value, $total ) {
	return number_format( $value / $total * 100, 2, '.', '' ) . '%';
}

/** Augsburg (head office) on the map. */
function nobil_map_hq() {
	return nobil_map_point( 10.8978, 48.3705 );
}

/** Projects with a customer video (for Kundenstimmen, Region, Vor Ort): explicit IDs or all, oldest first. */
function nobil_customer_projects( $ids = array(), $first = 0 ) {
	if ( ! $ids ) {
		$ids = get_posts( array( 'post_type' => 'project', 'post_status' => 'publish', 'numberposts' => -1, 'orderby' => 'menu_order date', 'order' => 'ASC', 'fields' => 'ids', 'meta_key' => 'nb_youtube', 'meta_compare' => '!=', 'meta_value' => '' ) );
	}
	if ( $first && in_array( (int) $first, array_map( 'intval', $ids ), true ) ) {
		$ids = array_merge( array( (int) $first ), array_values( array_diff( array_map( 'intval', $ids ), array( (int) $first ) ) ) );
	}
	$projects = array();
	foreach ( $ids as $id ) {
		$customer = (string) get_field( 'nb_customer', $id );
		$projects[] = array(
			'id'      => (int) $id,
			'slug'    => get_post_field( 'post_name', $id ),
			'name'    => $customer,
			'place'   => (string) get_field( 'nb_place', $id ),
			'quote'   => (string) get_field( 'nb_quote', $id ),
			'youtube' => (string) get_field( 'nb_youtube', $id ),
			'wide'    => 'wide' === get_field( 'nb_video_format', $id ),
			'poster'  => (int) get_field( 'nb_poster', $id ),
			'lat'     => (float) get_field( 'nb_lat', $id ),
			'lon'     => (float) get_field( 'nb_lon', $id ),
			'dx'      => (float) get_field( 'nb_dx', $id ),
			'dy'      => (float) get_field( 'nb_dy', $id ),
			'on_map'  => (bool) get_field( 'nb_on_map', $id ),
			'url'     => get_permalink( $id ),
			'n'       => (int) get_post_field( 'menu_order', $id ) + 1,
			'who'     => 'Kunde' === $customer ? 'Kunde aus ' . get_field( 'nb_place', $id ) : $customer,
			'summary' => (string) get_field( 'nb_summary', $id ),
			'specs'   => (array) get_field( 'nb_specs', $id ),
			'gallery' => (array) get_field( 'nb_gallery', $id ),
			'wide_poster' => (int) get_field( 'nb_poster_wide', $id ),
		);
	}
	return $projects;
}

function nobil_youtube_url( $p ) {
	return $p['wide'] ? 'https://www.youtube.com/watch?v=' . $p['youtube'] : 'https://www.youtube.com/shorts/' . $p['youtube'];
}

/** Poster alt text, like the prototype: „Standbild aus dem Kundenvideo mit <Name>, <Ort>". */
function nobil_poster_alt( $p ) {
	return 'Standbild aus dem Kundenvideo' . ( 'Kunde' === $p['name'] ? '' : ' mit ' . $p['name'] ) . ', ' . $p['place'];
}

/** First sentence of a quote, with „…" when shortened (region cards). */
function nobil_first_sentence( $text ) {
	return preg_match( '/^.*?[.!?](?=\s|$)/u', $text, $m ) && strlen( $m[0] ) < strlen( $text ) ? $m[0] . ' …' : $text;
}

/** Service pages for „Weitere Fragen und Antworten" (FAQ), without the current page. */
function nobil_faq_pages() {
	$pages = array();
	foreach ( array( '/photovoltaik/', '/warmepumpen/', '/stromspeicher/', '/wallbox/', '/klimaange/', '/energiemanagement/' ) as $path ) {
		foreach ( nobil_services() as $service ) {
			if ( $service['path'] === $path && ! nobil_is_current_url( home_url( $path ) ) ) {
				$pages[] = $service;
			}
		}
	}
	return $pages;
}

// Header over a hero film / full-bleed photo is transparent (prototype page({ overlay: true })).
add_filter( 'nobil_header_overlay', function ( $overlay ) {
	if ( ! is_singular() ) {
		return $overlay;
	}
	$rows = nobil_sections( get_queried_object_id() );
	if ( $rows ) {
		$first = $rows[0];
		if ( 'hero_home' === $first['acf_fc_layout'] || ( 'hero_page' === $first['acf_fc_layout'] && 'light' !== $first['style'] ) ) {
			return true;
		}
	}
	return $overlay;
} );

/**
 * Memberships / seals: options „Logos → Mitgliedschaften" or the prototype set (theme assets).
 * Each: html (<picture>), name.
 */
function nobil_badges() {
	$rows   = function_exists( 'get_field' ) ? get_field( 'badges', 'nobil' ) : null;
	$badges = array();
	if ( $rows ) {
		foreach ( $rows as $row ) {
			$badges[] = array( 'name' => $row['name'], 'html' => nobil_image( $row['image'], 'medium', array( 'alt' => $row['name'] ) ) );
		}
		return $badges;
	}
	foreach ( array(
		array( 'trust/hwk-schwaben', 420, 197, 'Handwerkskammer für Schwaben' ),
		array( 'trust/swisswatt-gold-partner', 436, 141, 'SwissWatt One AG – Gold Partner' ),
		array( 'trust/lfu-bayern', 602, 120, 'Bayerisches Landesamt für Umwelt' ), // owner 2026-10-25: authorised to show it
	) as $b ) {
		$badges[] = array( 'name' => $b[3], 'html' => nobil_picture( $b[0], $b[1], $b[2], $b[3] ) );
	}
	return $badges;
}

/**
 * Partner / manufacturer logos for „Komponenten führender Hersteller": options „Logos → Partner" or the prototype set
 * (theme assets; SVG word marks stay theme files — the media library takes no SVG). Each: <li> markup.
 */
function nobil_partner_logos() {
	$rows  = function_exists( 'get_field' ) ? get_field( 'partners', 'nobil' ) : null;
	$items = array();
	if ( $rows ) {
		foreach ( $rows as $row ) {
			$zoom    = str_replace( ',', '.', (string) $row['scale'] );
			$items[] = '<li' . ( $zoom ? ' style="--logo-zoom: ' . esc_attr( $zoom ) . '"' : '' ) . '>' . str_replace( '<img ', '<img class="logos__img" ', nobil_image( $row['image'], 'medium', array( 'alt' => $row['name'] ) ) ) . '</li>';
		}
		return $items;
	}
	$list = nobil_partner_list();
	foreach ( $list as $l ) {
		$items[] = '<li' . ( isset( $l[4] ) ? ' style="--logo-zoom: ' . $l[4] . '"' : '' ) . '>' . nobil_partner_img( $l ) . '</li>';
	}
	return $items;
}

/** Built-in partner logos [file, width, height, name, zoom] (theme assets, same list as tools/proto/about.mjs). */
function nobil_partner_list() {
	return array(
		array( 'viessmann', 366, 80, 'Viessmann' ), array( 'bosch.svg', 433, 97, 'Bosch' ), array( 'byd', 479, 480, 'BYD', 1.5 ), array( 'fronius', 800, 228, 'Fronius' ),
		array( 'sungrow', 366, 80, 'Sungrow' ), array( 'solax', 294, 80, 'SolaX Power' ), array( 'buderus', 480, 480, 'Buderus', 2.2 ), array( 'daikin.svg', 298, 63, 'Daikin' ),
		array( 'aiko.svg', 137, 36, 'Aiko' ), array( 'e3dc.svg', 107, 62, 'E3/DC' ), array( 'heckert-solar.svg', 756, 166, 'Heckert Solar' ), array( 'k2-systems', 144, 144, 'K2 Systems' ),
		array( 'ecoflow', 438, 48, 'EcoFlow' ), array( 'smartfox', 290, 50, 'SMARTFOX' ), array( 'bauer-solar.svg', 298, 122, 'Bauer Solar' ), array( 'dvi', 480, 376, 'DVI Wärmepumpen' ),
		array( 'midea', 572, 230, 'Midea' ),
	);
}

/** One built-in partner logo as <img>/<picture>; white SVG word marks get the light class (shown dark on light). */
function nobil_partner_img( $l ) {
	$light    = array( 'aiko.svg', 'e3dc.svg', 'bauer-solar.svg' ); // white word marks
	$negative = array( 'buderus', 'k2-systems' ); // white on a dark shape → inverted
	list( $file, $w, $h, $name ) = $l;
	if ( '.svg' === substr( $file, -4 ) ) {
		return sprintf( '<img class="logos__img%s" src="%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">', in_array( $file, $light, true ) ? ' logos__img--light' : '', esc_url( nobil_asset( 'images/partners/' . $file ) ), $w, $h, esc_attr( $name ) );
	}
	$class = 'logos__img' . ( $w / $h < 1.6 ? ' logos__img--square' : '' ) . ( in_array( $file, $negative, true ) ? ' logos__img--negative' : '' );
	return str_replace( '<img ', '<img class="' . $class . '" ', nobil_picture( 'partners/' . $file, $w, $h, $name ) );
}

/** Built-in partner logo by file name (e.g. 'aiko.svg'), '' when unknown. */
function nobil_partner_logo( $file ) {
	foreach ( nobil_partner_list() as $l ) {
		if ( $l[0] === $file ) {
			return nobil_partner_img( $l );
		}
	}
	return '';
}


/** Video box of a project (4:5 poster, or 16:9 for a wide video on its own page). Source: tools/proto/projects.mjs videoBox(). */
function nobil_video_box( $p, $wide = false ) {
	$poster = $wide && $p['wide_poster'] ? $p['wide_poster'] : $p['poster'];
	return '<div class="video" style="--ratio: ' . ( $wide ? '16 / 9' : '4 / 5' ) . '">
				<a href="' . esc_url( nobil_youtube_url( $p ) ) . '" data-yt="' . esc_attr( $p['youtube'] ) . '" data-ratio="' . ( $p['wide'] ? '16:9' : '9:16' ) . '" data-title="' . esc_attr( 'Kundenvideo: ' . $p['who'] . ', ' . $p['place'] ) . '">
					' . wp_get_attachment_image( $poster, $wide ? 'large' : 'medium_large', false, array( 'alt' => nobil_poster_alt( $p ), 'loading' => 'lazy', 'decoding' => 'async' ) ) . '
					<span class="video__play"><span class="icon-btn icon-btn--accent">' . nobil_icon( 'play' ) . '</span>Video ansehen<span class="visually-hidden">: ' . esc_html( $p['who'] . ', ' . $p['place'] ) . '</span></span>
				</a>
			</div>';
}

/** „Beim Abspielen wird das Video von YouTube geladen." */
function nobil_yt_note() {
	return '<p class="video__note">Beim Abspielen wird das Video von YouTube geladen. <a class="link" href="' . esc_url( home_url( '/datenschutzerklarung/' ) ) . '">Datenschutz</a></p>';
}

/** Spec sheet of a project: place + the data rows. */
function nobil_project_specs( $p ) {
	$html = '<dl class="proj-specs">
				<div><dt>Ort</dt><dd>' . esc_html( $p['place'] ) . '</dd></div>';
	foreach ( nobil_project_rows( $p ) as $row ) {
		$html .= '
				<div><dt>' . esc_html( $row['label'] ) . '</dt><dd>' . esc_html( $row['value'] ) . '</dd></div>';
	}
	return $html . '
			</dl>';
}

/** First two data rows as badges (project cards). */
function nobil_project_badges( $p ) {
	$rows = array_slice( nobil_project_rows( $p ), 0, 2 );
	return $rows ? '<ul class="badges">' . implode( '', array_map( function ( $row ) {
		return '<li class="badge">' . esc_html( $row['value'] ) . '</li>';
	}, $rows ) ) . '</ul>' : '';
}

/** The project's data rows that are filled in (live: rows still „[[TODO]]" are left out). */
function nobil_project_rows( $p ) {
	return array_values( array_filter( $p['specs'], function ( $row ) {
		return '' !== nobil_filled( $row['value'] );
	} ) );
}

/** Project card (single project „Weitere Projekte"). */
function nobil_project_card( $p ) {
	return '<li class="card card--project">
			<div class="card__media" style="--ratio: 4 / 5">' . wp_get_attachment_image( $p['poster'], 'medium_large', false, array( 'alt' => nobil_poster_alt( $p ), 'loading' => 'lazy', 'decoding' => 'async' ) ) . '<span class="proj-grid__play" aria-hidden="true">' . nobil_icon( 'play' ) . '</span></div>
			<span class="card__meta">' . esc_html( $p['place'] ) . '</span>
			<h3><a class="card__link" href="' . esc_url( $p['url'] ) . '">' . esc_html( $p['who'] ) . '</a></h3>
			' . nobil_project_badges( $p ) . '
		</li>';
}
