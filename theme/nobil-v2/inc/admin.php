<?php
/**
 * A calm wp-admin for the people who edit the site (user 2026-10-26: „too crowded").
 * Content first in the menu, plugin settings grouped under „Technik", comments off, plain edit screens,
 * section picker limited per post type (labels: tools/acf-fields.mjs), one dashboard panel.
 * Only while this theme is active — switching back to the old theme restores the old admin.
 */

defined( 'ABSPATH' ) || exit;

// ---------- Names editors understand ----------
add_filter( 'post_type_labels_post', function ( $labels ) {
	return nobil_relabel( $labels, 'Ratgeber', 'Artikel', 'Neuer Artikel' );
} );
add_filter( 'post_type_labels_product', function ( $labels ) {
	return nobil_relabel( $labels, 'Leistungen', 'Leistungsseite', 'Neue Leistungsseite' );
} );
add_filter( 'post_type_labels_project', function ( $labels ) {
	return nobil_relabel( $labels, 'Projekte', 'Projekt', 'Neues Projekt' );
} );

function nobil_relabel( $labels, $plural, $singular, $new ) {
	$labels->name          = $plural;
	$labels->menu_name     = $plural;
	$labels->name_admin_bar = $singular;
	$labels->singular_name = $singular;
	$labels->all_items     = 'Alle ' . $plural;
	$labels->add_new       = 'Hinzufügen';
	$labels->add_new_item  = $new;
	$labels->new_item      = $new;
	$labels->edit_item     = $singular . ' bearbeiten';
	$labels->view_item     = $singular . ' ansehen';
	$labels->search_items  = $plural . ' durchsuchen';
	return $labels;
}

// ---------- Menu: content first, plugin settings under „Technik" ----------

/** Plugin pages moved under „Technik": admin URL → label. */
function nobil_technik_pages() {
	return array(
		'admin.php?page=wpcf7'                  => 'Formulare (Contact Form 7)',
		'admin.php?page=wpseo_dashboard'        => 'SEO (Yoast)',
		'admin.php?page=grw'                    => 'Google-Bewertungen',
		'admin.php?page=click-to-chat'          => 'WhatsApp-Button',
		'admin.php?page=cookieadmin'            => 'CookieAdmin (alte Website)',
		'edit.php?post_type=acf-field-group'    => 'ACF-Feldgruppen',
	);
}

add_action( 'admin_menu', function () {
	global $menu;

	add_menu_page( 'Technik', 'Technik', 'manage_options', 'nobil-technik', 'nobil_render_technik', 'dashicons-admin-tools', 80 );
	foreach ( nobil_technik_pages() as $url => $label ) {
		$slug = 0 === strpos( $url, 'admin.php?page=' ) ? substr( $url, 15 ) : $url;
		foreach ( $menu as $position => $item ) {
			if ( isset( $item[2] ) && $item[2] === $slug ) {
				unset( $menu[ $position ] );
			}
		}
		// full admin URL as slug → WordPress links it as is
		add_submenu_page( 'nobil-technik', $label, $label, 'manage_options', $url );
	}
	remove_submenu_page( 'nobil-technik', 'nobil-technik' );

	foreach ( $menu as $position => $item ) {
		if ( isset( $item[2] ) && 'cfdb7-list.php' === $item[2] ) {
			$menu[ $position ][0] = 'Anfragen';
			$menu[ $position ][6] = 'dashicons-email-alt';
		}
	}
	remove_menu_page( 'edit-comments.php' );
}, 9999 );

add_filter( 'custom_menu_order', '__return_true' );
add_filter( 'menu_order', function () {
	return array(
		'index.php',
		'separator1',
		'edit.php?post_type=page',
		'edit.php?post_type=product',
		'edit.php?post_type=project',
		'edit.php',
		'upload.php',
		'cfdb7-list.php',
		'nobil-settings',
		'separator2',
		'nobil-technik',
		'themes.php',
		'plugins.php',
		'users.php',
		'tools.php',
		'options-general.php',
	);
} );

function nobil_render_technik() {
	echo '<div class="wrap"><h1>Technik</h1><p>Einstellungen der Plugins – im Alltag nicht nötig.</p><ul>';
	foreach ( nobil_technik_pages() as $url => $label ) {
		printf( '<li><a href="%s">%s</a></li>', esc_url( admin_url( $url ) ), esc_html( $label ) );
	}
	echo '</ul></div>';
}

// ---------- Comments: not used on this site ----------
add_action( 'init', function () {
	foreach ( get_post_types() as $type ) {
		remove_post_type_support( $type, 'comments' );
		remove_post_type_support( $type, 'trackbacks' );
	}
}, 100 );
add_filter( 'comments_open', '__return_false', 20 );
add_filter( 'pings_open', '__return_false', 20 );
add_action( 'admin_bar_menu', function ( $bar ) {
	$bar->remove_node( 'comments' );
	$bar->remove_node( 'wp-logo' );
}, 999 );

// ---------- Edit screens: sections first, no plugin clutter, no update nags ----------
add_filter( 'wpseo_metabox_prio', function () {
	return 'low';
} );
add_action( 'add_meta_boxes', function () {
	foreach ( get_post_types( array( 'show_ui' => true ) ) as $type ) {
		remove_meta_box( 'ht_ctc_settings_meta_box', $type, 'side' );
		remove_meta_box( 'commentsdiv', $type, 'normal' );
		remove_meta_box( 'commentstatusdiv', $type, 'normal' );
	}
	// service pages and projects take their images from their own fields
	remove_meta_box( 'postimagediv', 'product', 'side' );
	remove_meta_box( 'postimagediv', 'project', 'side' );
}, 99 );
// Permalink Manager's URI box: URLs must stay identical to the live site (SEO) — not an everyday edit.
add_filter( 'permalink_manager_show_uri_editor_post', '__return_false' );
add_action( 'admin_init', function () {
	remove_action( 'admin_notices', 'update_nag', 3 );
	remove_action( 'network_admin_notices', 'update_nag', 3 );
	remove_action( 'admin_notices', 'maintenance_nag', 10 );
} );

// ---------- Section picker: only the layouts that fit the post type ----------

/** Layouts that only make sense on service pages / only on normal pages. */
function nobil_layouts_only_for() {
	return array(
		'product' => array( 'energy_flow', 'reasons', 'local', 'products', 'products_brands', 'features', 'models', 'compare', 'spotlight', 'ems_levers', 'ems_product', 'ems_14a' ),
		'page'    => array( 'hero_home', 'services_explorer', 'quiz_full', 'statement', 'team', 'quality', 'contact', 'projects_list', 'posts_list', 'article', 'thanks', 'contact_closing' ),
	);
}

add_filter( 'acf/load_field/key=field_nb_sections', function ( $field ) {
	// edit screen only: saving, AJAX and the front end always see every layout
	if ( ! is_admin() || wp_doing_ajax() || 'GET' !== $_SERVER['REQUEST_METHOD'] || empty( $field['layouts'] ) ) {
		return $field;
	}
	$type = isset( $_GET['post'] ) ? get_post_type( (int) $_GET['post'] ) : ( isset( $_GET['post_type'] ) ? sanitize_key( $_GET['post_type'] ) : '' );
	if ( ! in_array( $type, array( 'page', 'product' ), true ) ) {
		return $field;
	}
	$hidden = array();
	foreach ( nobil_layouts_only_for() as $only_type => $names ) {
		if ( $only_type !== $type ) {
			$hidden = array_merge( $hidden, $names );
		}
	}
	foreach ( $field['layouts'] as $key => $layout ) {
		if ( in_array( $layout['name'], $hidden, true ) ) {
			unset( $field['layouts'][ $key ] );
		}
	}
	return $field;
} );

// ---------- Dashboard: one panel with the daily links ----------
add_action( 'wp_dashboard_setup', function () {
	global $wp_meta_boxes;
	$wp_meta_boxes['dashboard'] = array();
	remove_action( 'welcome_panel', 'wp_welcome_panel' );
	wp_add_dashboard_widget( 'nobil_dashboard', 'Nobil Solar – Website bearbeiten', 'nobil_render_dashboard' );
}, 999 );

function nobil_render_dashboard() {
	$front = (int) get_option( 'page_on_front' );
	$links = array(
		array( 'Startseite bearbeiten', $front ? get_edit_post_link( $front ) : admin_url( 'edit.php?post_type=page' ), 'Abschnitte, Texte und Bilder der Startseite' ),
		array( 'Leistungen', admin_url( 'edit.php?post_type=product' ), 'Photovoltaik, Speicher, Wärmepumpe, Klima, Wallbox, Energiemanagement' ),
		array( 'Projekte', admin_url( 'edit.php?post_type=project' ), 'Kundenprojekte mit Video, Fotos und Daten' ),
		array( 'Neuer Ratgeber-Artikel', admin_url( 'post-new.php' ), 'Artikel schreiben' ),
		array( 'Anfragen', admin_url( 'admin.php?page=cfdb7-list.php' ), 'Eingegangene Formulare' ),
		array( 'Kontaktdaten & gemeinsame Inhalte', admin_url( 'admin.php?page=nobil-settings' ), 'Telefon, E-Mail, Öffnungszeiten, Leistungsmenü, Logos' ),
		array( 'Website ansehen', home_url( '/' ), '' ),
	);
	echo '<ul class="nobil-dashboard">';
	foreach ( $links as $link ) {
		printf(
			'<li><a href="%s"><strong>%s</strong></a>%s</li>',
			esc_url( $link[1] ),
			esc_html( $link[0] ),
			$link[2] ? '<br><span class="description">' . esc_html( $link[2] ) . '</span>' : ''
		);
	}
	echo '</ul>';
}

add_action( 'admin_head-index.php', function () {
	echo '<style>.nobil-dashboard{margin:0}.nobil-dashboard li{padding:10px 0;border-bottom:1px solid #f0f0f1;margin:0}.nobil-dashboard li:last-child{border:0}.nobil-dashboard a{font-size:14px;text-decoration:none}</style>';
} );
