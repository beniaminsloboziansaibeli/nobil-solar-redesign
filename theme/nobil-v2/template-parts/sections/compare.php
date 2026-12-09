<?php
/**
 * Vergleich (Wallbox, 2026-11-15): one row per option — name + note, a bar whose length is the kW relative to the
 * largest value, the kW figure and one value on the right. Source: tools/proto/service.mjs compare().
 */

defined( 'ABSPATH' ) || exit;

$s    = $args['s'];
$rows = $s['rows'] ? $s['rows'] : array();
if ( ! $rows ) {
	return;
}
$max = max( array_map( function ( $r ) {
	return (float) $r['kw'];
}, $rows ) );
$max = $max > 0 ? $max : 1;
?>
<section class="section" id="vergleich" aria-labelledby="vergleich-title">
	<div class="container">
		<div class="section-head section-head--split section-head--top">
			<div class="cmp__title"><?php if ( $s['eyebrow'] ) : ?><p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p><?php endif; ?><h2 id="vergleich-title"><?php echo nobil_inline( $s['title'] ); ?></h2></div>
<?php if ( $s['intro'] ) : ?>
			<p><?php echo nobil_inline( $s['intro'] ); ?></p>
<?php endif; ?>
		</div>
		<div class="cmp-wrap">
		<div class="cmp__legend" aria-hidden="true"><span>Ladeleistung</span><span><?php echo esc_html( $s['unit'] ); ?></span></div>
		<ol class="cmp" data-reveal-stagger>
<?php foreach ( $rows as $r ) : ?>
			<li class="cmp__row<?php echo $r['best'] ? ' cmp__row--best' : ''; ?>" style="--w:<?php echo esc_attr( number_format( (float) $r['kw'] / $max, 3, '.', '' ) ); ?>">
				<div class="cmp__head"><h3 class="cmp__name"><?php echo nobil_inline( $r['name'] ); ?></h3><?php if ( $r['note'] ) : ?><p class="cmp__note"><?php echo nobil_inline( $r['note'] ); ?></p><?php endif; ?></div>
				<div class="cmp__bar" aria-hidden="true"><span></span></div>
				<p class="cmp__kw"><?php echo esc_html( $r['kw_label'] ); ?></p>
				<p class="cmp__time"><span class="cmp__time-label"><?php echo esc_html( $s['unit'] ); ?>:</span> <strong><?php echo esc_html( $r['time'] ); ?></strong></p>
			</li>
<?php endforeach; ?>
		</ol>
		</div>
<?php if ( $s['footnote'] ) : ?>
		<p class="products__note"><?php echo nobil_inline( $s['footnote'] ); ?></p>
<?php endif; ?>
	</div>
</section>
