<?php
/**
 * Nobil – WordPress-Grundinstallation für Staging (temporär).
 *
 * For hosts where only SFTP/file-manager access exists and no archive extraction (docs/RUNBOOK.md §2): upload this file into the
 * empty staging folder, open it in the browser (behind the folder protection), confirm. It downloads the official German
 * WordPress package from de.wordpress.org, checks its SHA-1 against the checksum file published there, extracts it into this
 * folder and deletes itself. Afterwards the normal WordPress installer (wp-admin/setup-config.php) takes over.
 * PHP 7.4-compatible. Refuses to run if WordPress is already present.
 */

$version = '6.8.3';
$base    = 'https://de.wordpress.org/wordpress-' . $version . '-de_DE.zip';
$dir     = __DIR__;

header( 'Content-Type: text/html; charset=utf-8' );
header( 'X-Robots-Tag: noindex' );

function nobil_setup_fetch( $url ) {
	$ch = curl_init( $url );
	curl_setopt_array( $ch, array(
		CURLOPT_RETURNTRANSFER => true,
		CURLOPT_FOLLOWLOCATION => true,
		CURLOPT_TIMEOUT        => 120,
		CURLOPT_SSL_VERIFYPEER => true,
	) );
	$body = curl_exec( $ch );
	$code = curl_getinfo( $ch, CURLINFO_HTTP_CODE );
	curl_close( $ch );
	return ( 200 === $code && false !== $body ) ? $body : null;
}

function nobil_setup_out( $msg ) {
	echo '<p>' . htmlspecialchars( $msg, ENT_QUOTES, 'UTF-8' ) . '</p>';
}

echo '<!doctype html><title>WordPress-Setup</title><body style="font:16px/1.5 system-ui;max-width:40rem;margin:3rem auto">';
echo '<h1>WordPress ' . $version . ' (de_DE) installieren</h1>';

if ( file_exists( $dir . '/wp-includes' ) || file_exists( $dir . '/wp-config.php' ) ) {
	nobil_setup_out( 'WordPress ist hier bereits vorhanden – abgebrochen. Bitte diese Datei löschen.' );
	exit;
}
if ( ! class_exists( 'ZipArchive' ) || ! function_exists( 'curl_init' ) ) {
	nobil_setup_out( 'PHP ohne ZipArchive oder cURL – abgebrochen.' );
	exit;
}
if ( 'POST' !== $_SERVER['REQUEST_METHOD'] ) {
	nobil_setup_out( 'Ordner: ' . $dir );
	echo '<form method="post"><button name="go" value="1" style="font:inherit;padding:.5rem 1rem">Herunterladen und entpacken</button></form>';
	exit;
}

@set_time_limit( 300 );
$expected = trim( (string) nobil_setup_fetch( $base . '.sha1' ) );
$zip_data = nobil_setup_fetch( $base );
if ( 40 !== strlen( $expected ) || null === $zip_data ) {
	nobil_setup_out( 'Download fehlgeschlagen – abgebrochen.' );
	exit;
}
if ( ! hash_equals( $expected, sha1( $zip_data ) ) ) {
	nobil_setup_out( 'Prüfsumme stimmt nicht – abgebrochen.' );
	exit;
}

$tmp = $dir . '/wp-setup-' . bin2hex( random_bytes( 6 ) ) . '.zip';
file_put_contents( $tmp, $zip_data );
unset( $zip_data );

$zip = new ZipArchive();
if ( true !== $zip->open( $tmp ) ) {
	unlink( $tmp );
	nobil_setup_out( 'ZIP konnte nicht geöffnet werden – abgebrochen.' );
	exit;
}
$count = 0;
for ( $i = 0; $i < $zip->numFiles; $i++ ) {
	$name = $zip->getNameIndex( $i );
	// Strip the leading "wordpress/" and refuse anything that could leave this folder.
	$rel = preg_replace( '#^wordpress/#', '', $name );
	if ( '' === $rel || false !== strpos( $rel, '..' ) || '/' === $rel[0] ) {
		continue;
	}
	$target = $dir . '/' . $rel;
	if ( '/' === substr( $rel, -1 ) ) {
		if ( ! is_dir( $target ) ) {
			mkdir( $target, 0755, true );
		}
		continue;
	}
	if ( ! is_dir( dirname( $target ) ) ) {
		mkdir( dirname( $target ), 0755, true );
	}
	file_put_contents( $target, $zip->getFromIndex( $i ) );
	$count++;
}
$zip->close();
unlink( $tmp );
unlink( __FILE__ );

nobil_setup_out( $count . ' Dateien entpackt, SHA-1 geprüft, Setup-Datei gelöscht.' );
echo '<p><a href="wp-admin/setup-config.php">Weiter zur WordPress-Einrichtung →</a></p>';
