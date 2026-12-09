<?php
/**
 * Energiemanagement · Produkt (✓ user 2026-11-19): the energy manager (SMARTFOX) — photo with its source beside the head,
 * brand, facts and the button to the quiz. Source: tools/proto/ems.mjs product().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$facts = nobil_lines( $s['facts'] );
$cta   = $s['cta'] ? $s['cta'] : 'Kostenlose Beratung';
$logo  = $s['logo'] ? nobil_partner_logo( $s['logo'] ) : '';
?>
<section class="section" id="smartfox" aria-labelledby="smartfox-title">
	<div class="container ems-prod">
<?php if ( $s['image'] ) : ?>
		<figure class="ems-prod__media">
			<div class="prod-stage prod-stage--fill ems-prod__stage"<?php echo $s['image_pos'] ? ' style="--pos: ' . esc_attr( $s['image_pos'] ) . '"' : ''; ?>><?php echo nobil_image( $s['image'], 'large' ); ?></div>
			<?php echo $s['source'] ? '<figcaption class="ems-source">' . nobil_inline( $s['source'] ) . '</figcaption>' : ''; ?>
		</figure>
<?php endif; ?>
		<div class="ems-prod__body">
			<div class="section-head"><?php echo $s['eyebrow'] ? '<p class="eyebrow">' . nobil_inline( $s['eyebrow'] ) . '</p>' : ''; ?><h2 id="smartfox-title"><?php echo nobil_inline( $s['title'] ); ?></h2><?php echo $s['intro'] ? '<p>' . nobil_inline( nobil_open( $s['intro'] ) ) . '</p>' : ''; ?></div>
<?php if ( $logo || $s['brand'] ) : ?>
			<div class="ems-prod__brand"><?php echo $logo ? '<ul class="prod-logos" aria-label="Hersteller"><li>' . $logo . '</li></ul>' : ''; ?><?php echo $s['brand'] ? '<p class="prod-brand">' . nobil_inline( nobil_open( $s['brand'] ) ) . '</p>' : ''; ?></div>
<?php endif; ?>
<?php if ( $facts ) : ?>
			<ul class="ems-prod__facts"><?php echo implode( '', array_map( function ( $f ) {
				return '<li>' . nobil_icon( 'check' ) . nobil_inline( nobil_open( $f ) ) . '</li>';
			}, $facts ) ); ?></ul>
<?php endif; ?>
			<a class="btn" href="#quiz"><?php echo esc_html( $cta ); ?></a>
		</div>
	</div>
</section>
