<?php
/**
 * Anfrage — closing text (+ address) left, the shared contact panel right (Über uns, Projekte). See template-parts/request.php.
 */

defined( 'ABSPATH' ) || exit;

$s = $args['s'];
get_template_part( 'template-parts/request', null, array(
	'title'       => $s['title'],
	'text'        => $s['text'],
	'address'     => (bool) $s['address'],
	'panel_title' => $s['panel_title'],
	'panel_text'  => $s['panel_text'],
) );
