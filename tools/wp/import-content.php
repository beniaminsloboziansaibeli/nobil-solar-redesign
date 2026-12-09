<?php
/**
 * Imports tools/wp/content.json (written by tools/proto/export-wp.mjs) into the nobil-v2 fields.
 * Local / staging:  wp eval-file tools/wp/import-content.php tools/wp/content.json
 * Launch (live, after the full backup — docs/RUNBOOK.md):  wp eval-file tools/wp/import-content.php tools/wp/content.json launch
 * Without SSH: tools/wp/import-runner.php (temporary admin page) runs this same file.
 *
 * Idempotent: writes only nb_* fields and the „Nobil – Einstellungen" values it carries; images are uploaded once
 * (meta _nobil_src = asset path) and reused. Old theme fields stay untouched. Pages are found by their URL path,
 * projects by the old ACF field `author` (customer name) or a previous import (meta _nobil_key).
 */

defined( 'ABSPATH' ) || exit;

if ( 'production' === wp_get_environment_type() && ( empty( $args[1] ) || 'launch' !== $args[1] ) ) {
	WP_CLI::error( 'Production site: run it only at launch, after the backup, with the extra argument „launch" (docs/RUNBOOK.md).' );
}

$json = isset( $args[0] ) ? $args[0] : '';
$data = $json && file_exists( $json ) ? json_decode( file_get_contents( $json ), true ) : null;
if ( ! $data ) {
	WP_CLI::error( 'Usage: wp eval-file tools/wp/import-content.php tools/wp/content.json' );
}
$assets = dirname( realpath( $json ), 3 ) . '/src/assets/'; // repo/src/assets/ (images/…, video/…)

require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/media.php';
require_once ABSPATH . 'wp-admin/includes/image.php';

/** Asset → attachment ID (uploads once). */
$attach = function ( $image ) use ( $assets ) {
	if ( empty( $image['src'] ) ) {
		return '';
	}
	$found = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'inherit', 'numberposts' => 1, 'fields' => 'ids', 'meta_key' => '_nobil_src', 'meta_value' => $image['src'] ) );
	if ( $found ) {
		return $found[0];
	}
	$file = $assets . $image['src'];
	if ( ! file_exists( $file ) ) {
		WP_CLI::warning( "missing asset {$image['src']}" );
		return '';
	}
	$tmp = wp_tempnam( basename( $file ) );
	copy( $file, $tmp );
	$id = media_handle_sideload( array( 'name' => basename( $file ), 'tmp_name' => $tmp ), 0 );
	if ( is_wp_error( $id ) ) {
		WP_CLI::warning( "{$image['src']}: " . $id->get_error_message() );
		return '';
	}
	update_post_meta( $id, '_nobil_src', $image['src'] );
	if ( ! empty( $image['alt'] ) ) {
		update_post_meta( $id, '_wp_attachment_image_alt', $image['alt'] );
	}
	WP_CLI::log( "  uploaded {$image['src']} → #{$id}" );
	return $id;
};

// ---------- projects ----------
$project_ids = array();
/** Yoast title, description, noindex from the prototype <head> (task 4.7). Indexables are rebuilt at the end. */
$seo_ids = array();
$seo     = function ( $id, $seo ) use ( &$seo_ids ) {
	if ( empty( $seo ) ) {
		return;
	}
	update_post_meta( $id, '_yoast_wpseo_title', $seo['title'] );
	update_post_meta( $id, '_yoast_wpseo_metadesc', $seo['description'] );
	if ( $seo['noindex'] ) {
		update_post_meta( $id, '_yoast_wpseo_meta-robots-noindex', '1' );
	} else {
		delete_post_meta( $id, '_yoast_wpseo_meta-robots-noindex' );
	}
	$seo_ids[] = $id;
};

/** 301 old path → new path in Redirection (group „Weiterleitungen"), once. */
$redirect = function ( $from, $to ) {
	global $wpdb;
	if ( $from === $to || ! class_exists( 'Red_Item' ) ) {
		return;
	}
	$table = $wpdb->prefix . 'redirection_items';
	if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$table} WHERE url = %s", $from ) ) ) {
		return;
	}
	$group = (int) $wpdb->get_var( "SELECT id FROM {$wpdb->prefix}redirection_groups WHERE module_id = 1 ORDER BY id LIMIT 1" );
	Red_Item::create( array( 'url' => $from, 'action_data' => array( 'url' => $to ), 'action_type' => 'url', 'match_type' => 'url', 'action_code' => 301, 'group_id' => $group, 'title' => 'nobil-v2: Projekt-URL (4.7)' ) );
	WP_CLI::log( "redirect {$from} → {$to}" );
};

foreach ( $data['projects'] as $p ) {
	$ids = get_posts( array( 'post_type' => 'project', 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids', 'meta_key' => '_nobil_key', 'meta_value' => $p['key'] ) );
	if ( ! $ids ) {
		$ids = get_posts( array( 'post_type' => 'project', 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids', 'meta_key' => 'author', 'meta_value' => $p['customer'] ) );
	}
	if ( ! $ids ) {
		WP_CLI::warning( "project {$p['key']} ({$p['customer']}) not found — skipped" );
		continue;
	}
	$id = $ids[0];
	update_post_meta( $id, '_nobil_key', $p['key'] );
	// speaking slug = town (task 4.7); the old URL gets a 301 (Redirection) — WordPress also keeps _wp_old_slug
	$old_path = wp_make_link_relative( get_permalink( $id ) );
	if ( ! empty( $p['slug'] ) && get_post_field( 'post_name', $id ) !== $p['slug'] ) {
		wp_update_post( array( 'ID' => $id, 'post_name' => $p['slug'] ) );
	}
	if ( ! empty( $p['slug'] ) ) {
		$uris = (array) get_option( 'permalink-manager-uris', array() );
		if ( isset( $uris[ $id ] ) && 'project/' . $p['slug'] !== $uris[ $id ] ) {
			$uris[ $id ] = 'project/' . $p['slug'];
			update_option( 'permalink-manager-uris', $uris );
		}
		$redirect( $old_path, '/project/' . $p['slug'] . '/' );
	}
	$seo( $id, $p['seo'] );
	// title „PV-Anlage in <Ort>" instead of „Project 3" (user 2026-10-26, task 4.6); slugs change in 4.7 (redirects)
	wp_update_post( array( 'ID' => $id, 'menu_order' => $p['order'], 'post_title' => 'PV-Anlage in ' . $p['place'] ) );
	$fields = array(
		'nb_customer'     => $p['customer'],
		'nb_place'        => $p['place'],
		'nb_quote'        => $p['quote'],
		'nb_youtube'      => $p['youtube'],
		'nb_video_format' => $p['format'],
		'nb_poster'       => $attach( $p['poster'] ),
		'nb_poster_wide'  => isset( $p['poster_wide'] ) ? $attach( $p['poster_wide'] ) : '',
		'nb_on_map'       => $p['on_map'],
		'nb_specs'        => isset( $p['specs'] ) ? $p['specs'] : array(),
	);
	foreach ( array( 'lat', 'lon', 'dx', 'dy' ) as $k ) {
		if ( isset( $p[ $k ] ) ) {
			$fields[ 'nb_' . $k ] = $p[ $k ];
		}
	}
	foreach ( $fields as $name => $value ) {
		update_field( $name, $value, $id );
	}
	$project_ids[ $p['key'] ] = $id;
	WP_CLI::log( "project {$p['key']} → #{$id}" );
}

/** URL path → page / service page ID (Permalink Manager URIs included). */
$find_post = function ( $path ) {
	$id = url_to_postid( home_url( $path ) );
	if ( $id && 'attachment' === get_post_type( $id ) ) { // an attachment page with the same slug
		$id = 0;
	}
	if ( ! $id && '/' === $path ) {
		$id = (int) get_option( 'page_on_front' );
	}
	if ( ! $id ) {
		$posts = get_posts( array( 'name' => basename( trim( $path, '/' ) ), 'post_type' => array( 'page', 'product', 'post' ), 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids' ) );
		$id    = $posts ? $posts[0] : 0;
	}
	if ( ! $id ) { // Permalink Manager custom URIs (e.g. /warmepumpen/, /klimaange/)
		$hit = array_search( trim( $path, '/' ), (array) get_option( 'permalink-manager-uris', array() ), true );
		$id  = $hit ? (int) $hit : 0;
	}
	return $id;
};

// ---------- section rows: files → attachment IDs, {key} → project ID, {path} → post ID ----------
$resolve = function ( $value ) use ( &$resolve, $attach, $project_ids, $find_post ) {
	if ( is_array( $value ) ) {
		if ( array_key_exists( 'src', $value ) ) {
			return $attach( $value );
		}
		if ( array_key_exists( 'path', $value ) && 1 === count( $value ) ) {
			return $find_post( $value['path'] );
		}
		if ( array_key_exists( 'key', $value ) && 1 === count( $value ) ) {
			return isset( $project_ids[ $value['key'] ] ) ? $project_ids[ $value['key'] ] : '';
		}
		return array_map( $resolve, $value );
	}
	return null === $value ? '' : $value;
};

foreach ( $data['pages'] as $page ) {
	$id = $find_post( $page['path'] );
	if ( ! $id && ! empty( $page['create'] ) ) { // a new page (e.g. /notstrom/, 2026-11-13): created once, published
		$id = wp_insert_post( array( 'post_type' => $page['create']['type'], 'post_title' => $page['create']['title'], 'post_name' => $page['create']['slug'], 'post_status' => 'publish' ) );
		$id = is_wp_error( $id ) ? 0 : (int) $id;
		if ( $id ) {
			WP_CLI::log( "page {$page['path']} created → #{$id}" );
		}
	}
	if ( ! $id ) {
		WP_CLI::warning( "page {$page['path']} not found — skipped" );
		continue;
	}
	update_field( 'nb_sections', $resolve( $page['sections'] ), $id );
	$seo( $id, $page['seo'] );
	$title = get_post_field( 'post_title', $id );
	if ( false !== strpos( $title, 'А' ) ) { // Cyrillic „А" in old titles („Photovoltaik Аugsburg") → Latin A
		wp_update_post( array( 'ID' => $id, 'post_title' => str_replace( 'А', 'A', $title ) ) );
	}
	WP_CLI::log( "page {$page['path']} → #{$id}: " . count( $page['sections'] ) . ' sections' );
}

// ---------- Ratgeber posts: cleaned body into post_content (the old content is kept once in _nobil_old_content) ----------
foreach ( isset( $data['posts'] ) ? $data['posts'] : array() as $post ) {
	$id = $find_post( $post['path'] );
	if ( ! $id || 'post' !== get_post_type( $id ) ) {
		WP_CLI::warning( "post {$post['path']} not found — skipped" );
		continue;
	}
	if ( ! metadata_exists( 'post', $id, '_nobil_old_content' ) ) {
		add_post_meta( $id, '_nobil_old_content', wp_slash( get_post_field( 'post_content', $id ) ) );
	}
	wp_update_post( wp_slash( array( 'ID' => $id, 'post_content' => $post['body'] ) ) );
	update_field( 'nb_lead', $post['lead'], $id );
	update_field( 'nb_service', $resolve( $post['service'] ), $id );
	update_field( 'nb_key', $post['key'], $id );
	$seo( $id, $post['seo'] );
	WP_CLI::log( "post {$post['path']} → #{$id}" );
}

// ---------- options ----------
foreach ( $data['options'] as $name => $value ) {
	update_field( $name, $resolve( $value ), 'nobil' );
}
// ---------- menus: on activation WordPress hands the old theme's menu to a location with the same name („primary") — the old
// 9-link menu then overflows the new header. Unassign what still equals the old theme's assignment → the theme's own links
// (inc/menus.php fallback). Menus the owners assign later in wp-admin are left alone.
if ( 'nobil-v2' === get_stylesheet() ) {
	$old_mods = get_option( 'theme_mods_nobil' );
	$old_locs = is_array( $old_mods ) && ! empty( $old_mods['nav_menu_locations'] ) ? $old_mods['nav_menu_locations'] : array();
	$new_locs = get_theme_mod( 'nav_menu_locations', array() );
	foreach ( (array) $new_locs as $loc => $menu_id ) {
		if ( $menu_id && in_array( (int) $menu_id, array_map( 'intval', $old_locs ), true ) ) {
			unset( $new_locs[ $loc ] );
			WP_CLI::log( "menu location {$loc}: old menu #{$menu_id} unassigned → theme links" );
		}
	}
	set_theme_mod( 'nav_menu_locations', $new_locs );
}

// ---------- Yoast globals (task 4.7, user 2026-10-26): „… | Nobil Solar", company + logo, default share image, projects indexed ----------
if ( class_exists( 'WPSEO_Options' ) ) {
	$logo  = $attach( array( 'src' => 'icons/app/icon-512.png', 'alt' => 'Nobil Solar' ) );
	$share = $attach( array( 'src' => 'images/og/nobil-solar-share.jpg', 'alt' => 'Nobil Solar – Solaranlage, Speicher & Wärmepumpe: Einfamilienhaus mit Photovoltaikanlage in der Abenddämmerung' ) );
	foreach ( array(
		'separator'         => 'sc-pipe',
		'website_name'      => 'Nobil Solar',
		'company_or_person' => 'company',
		'company_name'      => 'Nobil Solar',
		'company_logo'      => wp_get_attachment_url( $logo ),
		'company_logo_id'   => $logo,
		'title-project'     => '%%title%% %%sep%% %%sitename%%',
		'title-404-wpseo'   => 'Seite nicht gefunden %%sep%% %%sitename%%', // Yoast default is English (5.2)
		'noindex-project'   => false,
	) as $key => $value ) {
		WPSEO_Options::set( $key, $value );
	}
	WPSEO_Options::set( 'og_default_image', wp_get_attachment_url( $share ) );
	WPSEO_Options::set( 'og_default_image_id', $share );
	update_option( 'blogname', 'Nobil Solar' ); // %%sitename%% in Yoast titles = the WordPress site title
	WP_CLI::log( 'Yoast: separator |, site name „Nobil Solar", logo #' . $logo . ', share image #' . $share );

	// Yoast only rebuilds its indexables by itself on production sites — rebuild the touched posts here (local / staging)
	add_filter( 'Yoast\\WP\\SEO\\should_index_indexables', '__return_true' );
	$repo    = YoastSEO()->classes->get( 'Yoast\\WP\\SEO\\Repositories\\Indexable_Repository' );
	$builder = YoastSEO()->classes->get( 'Yoast\\WP\\SEO\\Builders\\Indexable_Builder' );
	foreach ( array_unique( $seo_ids ) as $id ) {
		$builder->build_for_id_and_type( $id, 'post', $repo->find_by_id_and_type( $id, 'post', false ) );
	}
	$builder->build_for_home_page( $repo->find_for_home_page( false ) ); // site name in the home / organization pieces
	$builder->build_for_system_page( '404', $repo->find_for_system_page( '404', false ) ); // German 404 title
	WP_CLI::log( 'Yoast: ' . count( array_unique( $seo_ids ) ) . ' indexables rebuilt' );
}

WP_CLI::success( 'Import done.' );
