<?php
/**
 * Plugin Name: Nobil – Inhalte importieren (temporär)
 * Description: Runs tools/wp/import-content.php without SSH / WP-CLI. Temporary — delete this file after the import.
 *
 * For hosts without WP-CLI (docs/RUNBOOK.md): upload the unzipped nobil-content/ folder to wp-content/nobil-content/ and this
 * file to wp-content/mu-plugins/, open Werkzeuge → Nobil-Import as an administrator, confirm, run. The import is idempotent:
 * if the host stops it (time limit), run it again — uploaded images are reused. Afterwards delete this file and the folder.
 * Easier: `npm run release` also builds nobil-import.zip (this file + nobil-content/ inside one plugin) → Plugins → Installieren →
 * Plugin hochladen → aktivieren → Werkzeuge → Nobil-Import. Afterwards deactivate and delete the plugin (removes everything).
 */

defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', function () {
	add_management_page( 'Nobil-Import', 'Nobil-Import', 'manage_options', 'nobil-import', 'nobil_import_runner_page' );
} );

function nobil_import_runner_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Keine Berechtigung.' );
	}
	// inside the plugin zip the content lies next to this file; as an mu-plugin it lies in wp-content/nobil-content/
	$base       = is_dir( __DIR__ . '/nobil-content' ) ? __DIR__ . '/nobil-content' : WP_CONTENT_DIR . '/nobil-content';
	$json       = $base . '/tools/wp/content.json';
	$script     = $base . '/tools/wp/import-content.php';
	$production = 'production' === wp_get_environment_type();
	echo '<div class="wrap"><h1>Nobil – Inhalte importieren</h1>';
	if ( ! file_exists( $json ) || ! file_exists( $script ) ) {
		echo '<p>Ordner <code>wp-content/nobil-content/</code> (aus nobil-content.zip) nicht gefunden.</p></div>';
		return;
	}
	if ( isset( $_POST['nobil_import'] ) && check_admin_referer( 'nobil_import' ) ) {
		$log = nobil_import_runner_run( $json, $script, $production && ! empty( $_POST['launch'] ) );
		echo '<pre style="max-height:60vh;overflow:auto;background:#fff;padding:1em;border:1px solid #ccd0d4">' . esc_html( implode( "\n", $log ) ) . '</pre>';
		echo '<p><strong>Danach:</strong> das Plugin „Nobil – Inhalte importieren“ deaktivieren und löschen (bzw. <code>mu-plugins/import-runner.php</code> und <code>wp-content/nobil-content/</code> löschen).</p></div>';
		return;
	}
	echo '<p>Schreibt die Inhalte der neuen Website (Abschnitte, Projekte, Ratgeber-Texte, SEO-Felder, Einstellungen, Bilder) aus <code>nobil-content.zip</code>. Felder des alten Themes bleiben unverändert.</p>';
	echo '<form method="post">';
	wp_nonce_field( 'nobil_import' );
	if ( $production ) {
		echo '<p><label><input type="checkbox" name="launch" value="1" required> Live-Website: das Backup ist gemacht (RUNBOOK 5.5, Schritt 1).</label></p>';
	}
	echo '<p><button class="button button-primary" name="nobil_import" value="1">Import starten</button></p></form></div>';
}

/** Runs the import with a minimal WP_CLI stand-in (log / warning / success / error); returns the log lines. */
function nobil_import_runner_run( $json, $script, $launch ) {
	// declared only now, during the import request (plugins that test class_exists( 'WP_CLI' ) see nothing on other requests)
	if ( ! class_exists( 'Nobil_Import_Stop', false ) ) {
		class Nobil_Import_Stop extends Exception {}
	}
	if ( ! class_exists( 'WP_CLI', false ) ) {
		class WP_CLI {
			public static $lines = array();
			public static function log( $m ) { self::$lines[] = $m; }
			public static function warning( $m ) { self::$lines[] = 'Warnung: ' . $m; }
			public static function success( $m ) { self::$lines[] = 'OK: ' . $m; }
			public static function error( $m ) { throw new Nobil_Import_Stop( $m ); }
		}
	}
	if ( function_exists( 'set_time_limit' ) ) {
		@set_time_limit( 0 ); // phpcs:ignore WordPress.PHP.NoSilencedErrors -- shared hosts may forbid it; the import can simply be run again
	}
	$args = array( $json, $launch ? 'launch' : '' );
	try {
		( function () use ( $script, $args ) {
			include $script;
		} )();
	} catch ( Nobil_Import_Stop $e ) {
		WP_CLI::$lines[] = 'Abgebrochen: ' . $e->getMessage();
	}
	return WP_CLI::$lines;
}
