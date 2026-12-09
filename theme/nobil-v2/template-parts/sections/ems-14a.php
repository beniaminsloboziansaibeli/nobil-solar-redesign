<?php
/**
 * Energiemanagement · § 14a erklärt (✓ user 2026-11-19): one bar (full power → the guaranteed minimum), the modules the
 * customer gets, local grid operators and sources. Source: tools/proto/ems.mjs p14a().
 */

defined( 'ABSPATH' ) || exit;

$s       = $args['s'];
$bar     = is_array( $s['bar'] ) ? $s['bar'] : array();
$full    = isset( $bar['full'] ) ? (float) $bar['full'] : 0;
$min     = isset( $bar['min'] ) ? (float) $bar['min'] : 0;
$modules = $s['modules'] ? $s['modules'] : array();
$kw      = function ( $v ) {
	return str_replace( '.', ',', rtrim( rtrim( number_format( $v, 1, '.', '' ), '0' ), '.' ) );
};
?>
<section class="section section--tint" id="paragraf-14a" aria-labelledby="p14a-title">
	<div class="container ems-14a">
		<div class="ems-14a__what">
			<div class="section-head"><?php echo $s['eyebrow'] ? '<p class="eyebrow">' . nobil_inline( $s['eyebrow'] ) . '</p>' : ''; ?><h2 id="p14a-title"><?php echo nobil_inline( $s['title'] ); ?></h2><?php echo $s['intro'] ? '<p>' . nobil_inline( nobil_open( $s['intro'] ) ) . '</p>' : ''; ?></div>
<?php if ( $full > 0 ) : ?>
			<figure class="ems-bar" data-reveal="fade" style="--min: <?php echo esc_attr( number_format( $min / $full, 3, '.', '' ) ); ?>">
				<div class="ems-bar__row"><span class="ems-bar__label"><?php echo esc_html( $bar['full_label'] ); ?></span><span class="ems-bar__track"><span class="ems-bar__fill"></span></span><span class="ems-bar__kw"><?php echo esc_html( $kw( $full ) ); ?> kW</span></div>
				<div class="ems-bar__row ems-bar__row--min"><span class="ems-bar__label"><?php echo esc_html( $bar['min_label'] ); ?></span><span class="ems-bar__track"><span class="ems-bar__fill"></span></span><span class="ems-bar__kw">≥ <?php echo esc_html( $kw( $min ) ); ?> kW</span></div>
				<?php echo $bar['note'] ? '<figcaption>' . nobil_inline( $bar['note'] ) . '</figcaption>' : ''; ?>
			</figure>
<?php endif; ?>
		</div>
		<div class="ems-14a__get">
			<p class="ems-14a__sub">Was Sie dafür bekommen</p>
			<ul class="ems-modules">
<?php foreach ( $modules as $m ) : ?>
				<li class="ems-module"><p class="ems-module__tag"><?php echo esc_html( $m['tag'] ); ?></p><h3><?php echo nobil_inline( $m['title'] ); ?></h3><p><?php echo nobil_inline( nobil_open( $m['text'] ) ); ?></p></li>
<?php endforeach; ?>
			</ul>
			<div class="ems-14a__foot">
				<?php echo $s['more'] ? '<p>' . nobil_inline( nobil_open( $s['more'] ) ) . '</p>' : ''; ?>
				<?php echo $s['local'] ? '<p>' . nobil_inline( nobil_open( $s['local'] ) ) . '</p>' : ''; ?>
				<?php echo $s['source'] ? '<p class="ems-source">' . nobil_inline( $s['source'] ) . '</p>' : ''; ?>
			</div>
		</div>
	</div>
</section>
