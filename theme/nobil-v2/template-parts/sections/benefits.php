<?php
/**
 * Vorteile — four groups, numbered, folding on phones (module fold). Default content: the shared company block
 * „Darauf können Sie sich verlassen" (options, variant B 2026-10-26). Source: tools/proto/service.mjs benefits().
 */

defined( 'ABSPATH' ) || exit;

$s = $args['s'];
if ( 'own' === $s['source'] ) {
	$title  = $s['title'];
	$groups = $s['groups'];
} else {
	$shared = function_exists( 'get_field' ) ? get_field( 'benefits', 'nobil' ) : array();
	$title  = ! empty( $shared['title'] ) ? $shared['title'] : 'Darauf können Sie sich verlassen';
	$groups = ! empty( $shared['groups'] ) ? $shared['groups'] : array();
}
if ( ! $groups ) {
	return;
}
?>
<section class="section" id="vorteile" aria-labelledby="vorteile-title">
	<div class="container">
		<div class="section-head"><h2 id="vorteile-title"><?php echo nobil_inline( $title ); ?></h2></div>
		<ol class="benefits benefits--boxed" data-module="fold">
<?php foreach ( $groups as $i => $group ) : ?>
			<li class="benefits__group"><details class="benefits__fold" open>
				<summary class="benefits__head"><span class="benefits__n" aria-hidden="true"><?php echo nobil_pad( $i + 1 ); ?></span><h3><?php echo nobil_inline( $group['title'] ); ?></h3><span class="accordion__icon benefits__icon" aria-hidden="true"><?php echo nobil_icon( 'plus' ) . nobil_icon( 'minus' ); ?></span></summary>
				<ul class="benefits__list"><?php foreach ( nobil_lines( $group['items'] ) as $item ) : ?><li><?php echo nobil_icon( 'check' ) . nobil_inline( $item ); ?></li><?php endforeach; ?></ul>
			</details></li>
<?php endforeach; ?>
		</ol>
	</div>
</section>
