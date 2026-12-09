<?php
/**
 * Nobil v2 — theme bootstrap. One file per concern in inc/.
 * PHP 7.4-compatible on purpose (CLAUDE.md §4): no match, nullsafe, named args, union types.
 */

defined( 'ABSPATH' ) || exit;

// Year-end offer „In 7 Tagen“: last day the promo window and the Home strip show (server clock). Ends by itself on 2027-01-01.
define( 'NOBIL_PROMO_UNTIL', '2026-12-31' );

/** Is the year-end offer still running today? */
function nobil_promo_active() {
	return wp_date( 'Y-m-d' ) <= NOBIL_PROMO_UNTIL;
}

require_once __DIR__ . '/inc/setup.php';
require_once __DIR__ . '/inc/assets.php';
require_once __DIR__ . '/inc/acf.php';
require_once __DIR__ . '/inc/options.php';
require_once __DIR__ . '/inc/menus.php';
require_once __DIR__ . '/inc/services.php';
require_once __DIR__ . '/inc/sections.php';
require_once __DIR__ . '/inc/ratgeber.php';
require_once __DIR__ . '/inc/forms.php';
require_once __DIR__ . '/inc/retention.php';
require_once __DIR__ . '/inc/seo.php';
require_once __DIR__ . '/inc/plugins.php';
require_once __DIR__ . '/inc/admin.php';
