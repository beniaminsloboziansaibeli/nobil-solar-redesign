<?php
/**
 * Menu locations. The theme prints its own markup (prototype classes), so menus are read as flat link lists;
 * an unassigned location falls back to the prototype's links. The „Leistungen" mega panel is built from
 * inc/services.php (images + KPIs), not from a menu.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'after_setup_theme', function () {
	register_nav_menus( array(
		'primary'         => 'Hauptnavigation (nach „Leistungen“)',
		'footer_services' => 'Footer · Leistungen',
		'footer_company'  => 'Footer · Unternehmen',
		'legal'           => 'Rechtliches (Footer unten)',
	) );
} );

/** Prototype links per location: [ title, path ]. */
function nobil_menu_fallback( $location ) {
	$fallbacks = array(
		'primary'         => array(
			array( 'Projekte', '/projects/' ),
			array( 'Über uns', '/uber-uns/' ),
			array( 'Ratgeber', '/blog/' ),
			array( 'Kontakt', '/kontakt/' ),
		),
		'footer_services' => array_merge(
			array_map( function ( $service ) {
				return array( $service['title'], $service['path'] );
			}, nobil_services() ),
			array(
				array( 'Photovoltaik München', '/photovoltaik-munchen/' ),
				array( 'Wärmepumpe München', '/muenchen-waermepumpen/' ),
			)
		),
		'footer_company'  => array(
			array( 'Über uns', '/uber-uns/' ),
			array( 'Projekte', '/projects/' ),
			array( 'Ratgeber', '/blog/' ),
			array( 'Systemberechnung', '/quiz/' ),
			array( 'Kontakt', '/kontakt/' ),
		),
		'legal'           => array(
			array( 'Impressum', '/impressum/' ),
			array( 'Datenschutz', '/datenschutzerklarung/' ),
		),
	);
	return isset( $fallbacks[ $location ] ) ? $fallbacks[ $location ] : array();
}

/**
 * Top-level links of a menu location as [ 'title' => …, 'url' => …, 'current' => bool ].
 */
function nobil_menu_links( $location ) {
	$links     = array();
	$locations = get_nav_menu_locations();
	$items     = ! empty( $locations[ $location ] ) ? wp_get_nav_menu_items( $locations[ $location ] ) : false;

	if ( $items ) {
		// The header bar already lists every service in „Leistungen": service links in the primary menu (the old theme's
		// menu had all of them) would only duplicate it and push the bar onto two lines → skipped there.
		$skip = array();
		if ( 'primary' === $location ) {
			foreach ( nobil_services() as $service ) {
				$skip[] = trailingslashit( (string) wp_parse_url( home_url( $service['path'] ), PHP_URL_PATH ) );
			}
		}
		foreach ( $items as $item ) {
			if ( $item->menu_item_parent ) {
				continue;
			}
			if ( $skip && in_array( trailingslashit( (string) wp_parse_url( $item->url, PHP_URL_PATH ) ), $skip, true ) ) {
				continue;
			}
			$links[] = array( 'title' => $item->title, 'url' => $item->url );
		}
	} else {
		foreach ( nobil_menu_fallback( $location ) as $link ) {
			$links[] = array( 'title' => $link[0], 'url' => home_url( $link[1] ) );
		}
	}

	foreach ( $links as $i => $link ) {
		$links[ $i ]['current'] = nobil_is_current_url( $link['url'] );
	}
	return $links;
}

function nobil_is_current_url( $url ) {
	$path    = trailingslashit( (string) wp_parse_url( $url, PHP_URL_PATH ) );
	$current = trailingslashit( (string) wp_parse_url( add_query_arg( array() ), PHP_URL_PATH ) );
	return '/' !== $path && $path === $current;
}

/** aria-current attribute for a link array. */
function nobil_current_attr( $link ) {
	return ! empty( $link['current'] ) ? ' aria-current="page"' : '';
}
