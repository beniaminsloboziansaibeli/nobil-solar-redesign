<?php
/**
 * Pages (incl. the front page until front-page.php exists).
 */

defined( 'ABSPATH' ) || exit;

get_header();
get_template_part( 'template-parts/page-content' );
get_footer();
