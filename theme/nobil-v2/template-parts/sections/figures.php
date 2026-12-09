<?php
/**
 * Zahlen — B „Sichtbar" (✓ user 2026-10-25): every figure with a small drawing (span 0–25 years, bar 0–100 %, one dot each);
 * A „Sockel": figures standing on plinths. Source: tools/proto/home.mjs zahlen / zahlenSockel.
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$items = $s['items'] ? $s['items'] : array();
if ( ! $items ) {
	return;
}
$unit = function ( $it ) {
	return $it['unit'] ? '<span>' . esc_html( $it['unit'] ) . '</span>' : '';
};
?>
<?php if ( 'plinths' === $s['style'] ) : ?>
<section class="section" id="zahlen-sockel">
	<div class="container">
		<dl class="plinths">
	<?php foreach ( $items as $i => $it ) : ?>
			<div><dt><?php echo nobil_inline( $it['label'] ); ?></dt><dd><?php echo esc_html( $it['num'] ) . $unit( $it ); ?></dd><div class="plinths__slab" style="--h:<?php echo array( '4rem', '6.5rem', '9rem', '11rem' )[ min( $i, 3 ) ]; ?>" aria-hidden="true"></div></div>
	<?php endforeach; ?>
		</dl>
	</div>
</section>
<?php else : ?>
<section class="section" id="zahlen">
	<div class="container">
		<dl class="figures">
	<?php foreach ( $items as $it ) : ?>
			<div class="figure">
				<dt><?php echo nobil_inline( $it['label'] ); ?></dt>
				<dd class="figure__num"><?php echo $it['pre'] ? '<small>' . esc_html( $it['pre'] ) . ' </small>' : ''; ?><?php echo esc_html( $it['num'] ) . $unit( $it ); ?></dd>
		<?php if ( 'span' === $it['viz'] ) : ?>
				<dd class="figure__viz figure__viz--span" aria-hidden="true"><span class="figure__track"><b style="--from: <?php echo esc_attr( $it['from'] ); ?>"></b></span><span class="figure__ticks"><span style="--at: 0">0</span><span style="--at: <?php echo esc_attr( $it['from'] ); ?>"><?php echo esc_html( round( (float) $it['from'] * 25 ) ); ?></span><span style="--at: 1">25 J.</span></span></dd>
		<?php elseif ( 'bar' === $it['viz'] ) : ?>
				<dd class="figure__viz figure__viz--bar" aria-hidden="true"><span class="figure__track"><b style="--to: <?php echo esc_attr( $it['to'] ); ?>"></b></span><span class="figure__ticks"><span style="--at: 0">0 %</span><span style="--at: 1">100 %</span></span></dd>
		<?php elseif ( 'dots' === $it['viz'] ) : ?>
				<dd class="figure__viz figure__viz--dots" aria-hidden="true"><?php for ( $d = 0; $d < min( 40, (int) $it['num'] ); $d++ ) : ?><i style="--i:<?php echo $d; ?>"></i><?php endfor; ?></dd>
		<?php endif; ?>
			</div>
	<?php endforeach; ?>
		</dl>
	</div>
</section>
<?php endif; ?>
