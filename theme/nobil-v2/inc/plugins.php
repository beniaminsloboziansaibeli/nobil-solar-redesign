<?php
/**
 * Plugins of the old site whose job this theme now does itself.
 * CookieAdmin: replaced by the theme's own consent banner (template-parts/consent.php) — two banners must never show.
 * The plugin stays installed, so switching back to the old theme brings its banner back.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'wp', function () {
	remove_action( 'wp_enqueue_scripts', '\CookieAdmin\Enduser::enqueue_scripts' );
	remove_action( 'wp_footer', '\CookieAdmin\Enduser::cookieadmin_show_banner' );
} );

/**
 * Plugin assets the theme does not need on the front end:
 * - CF7 + spam blocker: our forms have their own JS (inc/forms.php); the spam blocker filters server-side only.
 * - Widget Google Reviews: no widget is shown — the rating comes from its stored data (nobil_google_rating()).
 * - jQuery Migrate: only jQuery itself stays, for the Click-to-Chat button (kept, user 2026-10-26).
 */
add_action( 'wp_enqueue_scripts', function () {
	wp_dequeue_script( 'spam-protect-for-contact-form7' );
	wp_dequeue_style( 'spam-protect-for-contact-form7' );
	foreach ( array( 'scripts', 'styles' ) as $type ) {
		foreach ( nobil_handles_like( $type, '/^(grw-public|rpi-)/' ) as $handle ) {
			'scripts' === $type ? wp_dequeue_script( $handle ) : wp_dequeue_style( $handle );
		}
	}
}, 100 );

/** Enqueued handles of one type whose name matches $pattern. */
function nobil_handles_like( $type, $pattern ) {
	$deps = 'scripts' === $type ? wp_scripts() : wp_styles();
	return preg_grep( $pattern, $deps->queue );
}

/**
 * CleanTalk (active on live, deactivated locally): server-side check only, as the Datenschutz says (user 2026-10-26, task 4.8).
 * Its front-end output would contact fd.cleantalk.org (bot detector) / show its pixel and store data in the browser before any
 * consent → removed while nobil-v2 is active. Its CF7 check on submit stays. Cookies it sets in PHP before the theme loads are
 * switched off in its settings at launch (MIGRATION §8). Untestable locally — check on staging with tools/consent-audit.mjs.
 */
add_action( 'wp', function () {
	if ( is_admin() ) {
		return;
	}
	remove_action( 'wp_enqueue_scripts', 'ct_enqueue_scripts_public' );
	remove_action( 'wp_enqueue_scripts', 'ct_enqueue_styles_public' );
	remove_action( 'wp_head', 'apbct_hook__wp_head__set_cookie__ct_checkjs', 1 );
	remove_action( 'wp_footer', 'apbct_hook__wp_footer', 1 );
	remove_action( 'wp_footer', 'apbct_hook__wp_footer_trusted_text', 999 );
	foreach ( array( 'wp_head', 'wp_footer' ) as $hook ) {
		remove_action( $hook, array( '\Cleantalk\ApbctWP\Localize\LocalizeHandler', 'handle' ), 1 );
		remove_action( $hook, array( 'Cleantalk\ApbctWP\Localize\LocalizeHandler', 'handle' ), 1 );
	}
}, 100 );

add_action( 'wp_enqueue_scripts', function () {
	foreach ( array( wp_scripts(), wp_styles() ) as $deps ) {
		foreach ( $deps->queue as $handle ) {
			$src = isset( $deps->registered[ $handle ] ) ? (string) $deps->registered[ $handle ]->src : '';
			if ( false !== strpos( $src, '/cleantalk-spam-protect/' ) || false !== strpos( $src, 'cleantalk.org' ) ) {
				$deps->dequeue( $handle );
			}
		}
	}
}, 1000 );

/**
 * Resource hints only for our own host: Site Kit (active on live, Search Console only) adds a dns-prefetch for
 * www.googletagmanager.com on every page — no request to another host before consent (5.x PHP 8.2 test, live plugin set).
 */
add_filter( 'wp_resource_hints', function ( $urls, $type ) {
	if ( ! in_array( $type, array( 'dns-prefetch', 'preconnect', 'prefetch', 'prerender' ), true ) ) {
		return $urls;
	}
	$own = wp_parse_url( home_url(), PHP_URL_HOST );
	return array_values( array_filter( $urls, function ( $url ) use ( $own ) {
		$href = is_array( $url ) ? ( isset( $url['href'] ) ? $url['href'] : '' ) : $url;
		$host = wp_parse_url( ( 0 === strpos( $href, '//' ) ? 'https:' : '' ) . $href, PHP_URL_HOST );
		return ! $host || $host === $own;
	} ) );
}, 99, 2 );

add_action( 'wp_default_scripts', function ( $scripts ) {
	if ( ! is_admin() && isset( $scripts->registered['jquery'] ) ) {
		$scripts->registered['jquery']->deps = array_diff( $scripts->registered['jquery']->deps, array( 'jquery-migrate' ) );
		// only Click-to-Chat (footer script) needs jQuery: print it in the footer, not render-blocking in <head> (5.2 Lighthouse)
		$scripts->add_data( 'jquery', 'group', 1 );
		$scripts->add_data( 'jquery-core', 'group', 1 );
	}
} );

/**
 * Google place data of the Widget-Google-Reviews plugin (refreshed server-side by the plugin — no request from the visitor's
 * browser): rating, review count, coordinates (from the place's Maps URL). null when the plugin has no data.
 */
function nobil_google_place() {
	static $place = false;
	if ( false === $place ) {
		global $wpdb;
		$table = $wpdb->prefix . 'grp_google_place';
		$row   = $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $table ) ) ? $wpdb->get_row( "SELECT rating, review_count, map_url FROM {$table} WHERE rating > 0 ORDER BY review_count DESC LIMIT 1" ) : null;
		$place = null;
		if ( $row ) {
			$place = array( 'rating' => round( (float) $row->rating, 1 ), 'count' => (int) $row->review_count, 'lat' => null, 'lon' => null );
			if ( preg_match( '/!3d(-?[\d.]+)!4d(-?[\d.]+)/', (string) $row->map_url, $m ) ) {
				$place['lat'] = (float) $m[1];
				$place['lon'] = (float) $m[2];
			}
		}
	}
	return $place;
}

/** Google rating as shown on the site („4,9"); '' without plugin data — nobil_option( 'rating' ) then uses the settings field. */
function nobil_google_rating() {
	$place = nobil_google_place();
	return $place ? str_replace( '.', ',', (string) $place['rating'] ) : '';
}

/**
 * Spam blocker for CF7: has no block lists on any form, and with empty lists it rejects every form whose optional E-Mail is
 * left empty (loose in_array on ""). Its checks are switched off while this theme is active — spam protection = reCAPTCHA
 * (after consent) + CleanTalk (live). (Lost in 4.7, restored in 5.2.)
 */
add_action( 'wpcf7_init', function () {
	global $wp_filter;
	foreach ( array( 'email', 'email*', 'text', 'text*', 'textarea', 'textarea*' ) as $type ) {
		$hook = 'wpcf7_validate_' . $type;
		if ( empty( $wp_filter[ $hook ] ) ) {
			continue;
		}
		foreach ( $wp_filter[ $hook ]->callbacks as $priority => $callbacks ) {
			foreach ( $callbacks as $cb ) {
				if ( is_array( $cb['function'] ) && $cb['function'][0] instanceof Spam_Protect_for_Contact_Form7_Front ) {
					remove_filter( $hook, $cb['function'], $priority );
				}
			}
		}
	}
}, 99 );
