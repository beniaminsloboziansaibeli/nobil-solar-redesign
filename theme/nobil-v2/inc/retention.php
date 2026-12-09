<?php
/**
 * Löschfrist (owners 2026-11-20, Datenschutz „spätestens 12 Monate nach Eingang Ihrer Anfrage"): once a day, stored enquiries
 * (CFDB7 table db7_forms) older than 12 months are deleted together with their uploaded files (uploads/cfdb7_uploads, e.g.
 * Dachfotos). Mails in the office mailbox are not touched — those are deleted by hand. Filter nobil_retention_days to change it.
 */

defined( 'ABSPATH' ) || exit;

const NOBIL_RETENTION_HOOK = 'nobil_retention_cleanup';

add_action( 'init', function () {
	if ( ! wp_next_scheduled( NOBIL_RETENTION_HOOK ) ) {
		wp_schedule_event( time() + HOUR_IN_SECONDS, 'daily', NOBIL_RETENTION_HOOK );
	}
} );

add_action( 'switch_theme', function () {
	wp_clear_scheduled_hook( NOBIL_RETENTION_HOOK );
} );

add_action( NOBIL_RETENTION_HOOK, 'nobil_retention_cleanup' );

/** Deletes enquiries and their files older than the retention period. Returns [rows, files] deleted. */
function nobil_retention_cleanup() {
	global $wpdb;
	$days   = (int) apply_filters( 'nobil_retention_days', 365 );
	$cutoff = time() - $days * DAY_IN_SECONDS;
	$db     = apply_filters( 'cfdb7_database', $wpdb );
	$table  = $db->prefix . 'db7_forms';
	$dir    = trailingslashit( wp_upload_dir()['basedir'] ) . 'cfdb7_uploads/';
	$rows   = 0;
	$files  = 0;

	if ( $table === $db->get_var( $db->prepare( 'SHOW TABLES LIKE %s', $table ) ) ) {
		$old = $db->get_results( $db->prepare( "SELECT form_id, form_value FROM {$table} WHERE form_date < %s", gmdate( 'Y-m-d H:i:s', $cutoff ) ) );
		foreach ( $old as $row ) {
			$data = maybe_unserialize( $row->form_value );
			if ( is_array( $data ) ) {
				foreach ( $data as $key => $value ) {
					if ( '' !== (string) $value && is_string( $value ) && 'cfdb7_file' === substr( $key, -10 ) ) {
						$file = $dir . basename( $value );
						if ( is_file( $file ) && unlink( $file ) ) {
							$files++;
						}
					}
				}
			}
			$rows += (int) $db->delete( $table, array( 'form_id' => (int) $row->form_id ), array( '%d' ) );
		}
	}

	// files without a row (e.g. an entry deleted by hand) — by their age
	if ( is_dir( $dir ) ) {
		foreach ( (array) glob( $dir . '*' ) as $file ) {
			if ( is_file( $file ) && 'index.php' !== basename( $file ) && '.htaccess' !== basename( $file ) && filemtime( $file ) < $cutoff && unlink( $file ) ) {
				$files++;
			}
		}
	}

	return array( $rows, $files );
}
