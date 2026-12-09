<?php
// Router for the PHP built-in server (tools/qa/php82/start.sh): static files direct, everything else through WordPress.
require_once __DIR__ . '/prepend.php'; // the CLI server does not apply auto_prepend_file to a router script
$root = $_SERVER['DOCUMENT_ROOT'];
$path = rawurldecode( parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH ) );
$file = $root . $path;
if ( '/' !== $path && is_file( $file ) && '.php' !== substr( $file, -4 ) ) {
	return false; // static file
}
if ( is_file( $file ) && '.php' === substr( $file, -4 ) ) {
	$_SERVER['SCRIPT_FILENAME'] = $file; $_SERVER['SCRIPT_NAME'] = $path; $_SERVER['PHP_SELF'] = $path;
	chdir( dirname( $file ) ); require $file; return;
}
if ( is_dir( $file ) && is_file( rtrim( $file, '/' ) . '/index.php' ) ) {
	$f = rtrim( $file, '/' ) . '/index.php'; $_SERVER['SCRIPT_FILENAME'] = $f; $_SERVER['SCRIPT_NAME'] = rtrim( $path, '/' ) . '/index.php';
	chdir( dirname( $f ) ); require $f; return;
}
$_SERVER['SCRIPT_FILENAME'] = $root . '/index.php'; $_SERVER['SCRIPT_NAME'] = '/index.php'; $_SERVER['PHP_SELF'] = '/index.php';
chdir( $root ); require $root . '/index.php';
