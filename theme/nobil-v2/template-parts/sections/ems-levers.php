<?php
/**
 * Energiemanagement · Drei Hebel (✓ user 2026-11-19 A): how the energy manager saves money — numbered levers with the devices
 * each one steers. Source: tools/proto/ems.mjs levers().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$items = $s['items'] ? $s['items'] : array();
?>
<section class="section" id="sparen" aria-labelledby="sparen-title">
	<div class="container">
		<div class="section-head section-head--split section-head--top">
			<div><?php echo $s['eyebrow'] ? '<p class="eyebrow">' . nobil_inline( $s['eyebrow'] ) . '</p>' : ''; ?><h2 id="sparen-title"><?php echo nobil_inline( $s['title'] ); ?></h2></div>
			<?php echo $s['intro'] ? '<p>' . nobil_inline( nobil_open( $s['intro'] ) ) . '</p>' : ''; ?>
		</div>
		<ol class="ems-levers" data-reveal-stagger>
<?php foreach ( $items as $i => $it ) : ?>
			<li class="ems-lever" style="--i: <?php echo (int) $i; ?>">
				<span class="ems-lever__n" aria-hidden="true"><?php echo nobil_pad( $i + 1 ); ?></span>
				<h3 class="ems-lever__title"><?php echo nobil_inline( $it['title'] ); ?></h3>
				<p><?php echo nobil_inline( nobil_open( $it['text'] ) ); ?></p>
	<?php $uses = nobil_lines( $it['uses'] ); ?>
	<?php if ( $uses ) : ?>
				<p class="ems-lever__uses"><span class="visually-hidden">Gesteuert: </span><?php echo implode( '', array_map( function ( $u ) {
					return '<span>' . esc_html( $u ) . '</span>';
				}, $uses ) ); ?></p>
	<?php endif; ?>
			</li>
<?php endforeach; ?>
		</ol>
	</div>
</section>
