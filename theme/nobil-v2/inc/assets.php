<?php
/**
 * Front-end assets. The theme ships the same build as the prototype: `npm run theme` copies dist/ → assets/dist/
 * and src/assets/ (brand, icons, images, video) → assets/. Nothing here is edited by hand.
 */

defined( 'ABSPATH' ) || exit;

/** URL of a file in the theme's assets/ folder, e.g. nobil_asset( 'brand/logo.svg' ). */
function nobil_asset( $path ) {
	return get_theme_file_uri( 'assets/' . ltrim( $path, '/' ) );
}

/** Cache-busting version: file modification time (the build already hashes chunk and font names). */
function nobil_asset_version( $path ) {
	$file = get_theme_file_path( 'assets/' . ltrim( $path, '/' ) );
	return file_exists( $file ) ? (string) filemtime( $file ) : null;
}

/** Inline SVG icon from the sprite (same markup as the prototype). */
function nobil_icon( $name, $class = '' ) {
	return sprintf(
		'<svg class="icon%s" aria-hidden="true"><use href="%s#%s"/></svg>',
		$class ? ' ' . esc_attr( $class ) : '',
		esc_url( nobil_asset( 'icons/sprite.svg' ) ),
		esc_attr( $name )
	);
}

/** <picture> with AVIF + WebP from assets/images/ (name without extension). */
function nobil_picture( $name, $width, $height, $alt = '', $lazy = true ) {
	return sprintf(
		'<picture><source srcset="%s" type="image/avif"><img src="%s" width="%d" height="%d" alt="%s"%s decoding="async"></picture>',
		esc_url( nobil_asset( 'images/' . $name . '.avif' ) ),
		esc_url( nobil_asset( 'images/' . $name . '.webp' ) ),
		(int) $width,
		(int) $height,
		esc_attr( $alt ),
		$lazy ? ' loading="lazy"' : ''
	);
}

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( 'nobil-main', nobil_asset( 'dist/main.css' ), array(), nobil_asset_version( 'dist/main.css' ) );
	// ES module entry; feature modules are lazy chunks next to it (src/js/main.js).
	wp_enqueue_script_module( 'nobil-main', nobil_asset( 'dist/main.js' ), array(), nobil_asset_version( 'dist/main.js' ) );
} );

add_action( 'wp_head', function () {
	printf(
		'<link rel="icon" href="%s" type="image/svg+xml"><link rel="icon" href="%s" sizes="32x32"><link rel="apple-touch-icon" href="%s">' . "\n",
		esc_url( nobil_asset( 'icons/app/favicon.svg' ) ),
		esc_url( nobil_asset( 'icons/app/favicon-32.png' ) ),
		esc_url( nobil_asset( 'icons/app/apple-touch-icon.png' ) )
	);
}, 5 );
