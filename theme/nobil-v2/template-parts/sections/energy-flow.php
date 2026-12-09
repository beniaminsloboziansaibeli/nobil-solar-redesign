<?php
/**
 * Energiefluss — the page's wow: one stage per scene + the day's stops (module energyflow switches the stage per stop).
 * Source: tools/proto/service.mjs flowSection() variant A „Scroll"; the PV house is generated art (art/ef-house.html).
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$stops = $s['stops'] ? $s['stops'] : array();
if ( ! $stops ) {
	return;
}
$theme = $s['theme'];
$dark  = in_array( $theme, array( 'battery', 'heat', 'charge', 'hub', 'street' ), true ); // the contrasting band (user 2026-10-13)
$first = $stops[0];
$ids   = array();
foreach ( $stops as $i => $stop ) {
	$ids[ $i ] = $stop['id'] ? sanitize_title( $stop['id'] ) : 'stop-' . ( $i + 1 );
}
$classes = 'section ef ef--scroll' . ( 'pv' !== $theme ? ' ef--' . $theme : '' ) . ( $dark ? ' ef--dark on-dark' : '' );

$flow_line = function ( $id, $class = '' ) {
	return '<span class="bat-line ' . esc_attr( $class ) . ' ef-flow" data-flow="' . esc_attr( $id ) . '"><i></i></span>';
};
$mast = '<svg class="bat-stage__mast" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2 6.5 22M12 2l5.5 20M8.6 14.5h6.8M10 9h4M5 6h14"/></svg>';
$level = '<p class="bat-stage__level"><span data-level-out>' . esc_html( (string) $first['level'] ) . '</span><small>%</small></p>';
$state = '<p class="bat-stage__state" data-state-out>' . esc_html( $first['state'] ) . '</p>';
$clock = '<p class="ef-clock" aria-hidden="true">';
foreach ( $stops as $i => $stop ) {
	$clock .= '<span data-ef-time="' . esc_attr( $ids[ $i ] ) . '"' . ( $i ? '' : ' class="is-active"' ) . '>' . esc_html( $stop['time'] ) . '</span>';
}
$clock .= '</p>';
?>
<section class="<?php echo esc_attr( $classes ); ?>" id="energiefluss" aria-labelledby="ef-title" data-module="energyflow" data-sun="<?php echo esc_attr( $first['sun'] ); ?>">
	<div class="container">
		<div class="section-head">
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<h2 id="ef-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
<?php if ( $s['intro'] ) : ?>
			<p><?php echo nobil_inline( $s['intro'] ); ?></p>
<?php endif; ?>
		</div>
		<div class="ef__body">
			<div class="ef__stage<?php echo 'climate' !== $theme ? ' ef__stage--v2' : ''; ?>">
<?php if ( 'climate' === $theme ) : ?>
				<div class="ef-climate" aria-hidden="true">
					<?php foreach ( array( 'cool', 'warm', 'fresh', 'dry', 'solar' ) as $mood ) : ?><span class="ef-climate__air ef-climate__air--<?php echo $mood; ?>"></span><?php endforeach; ?>
					<figure class="ef-climate__unit"><?php echo nobil_image( $s['image'], 'large', array( 'alt' => '' ) ); ?></figure>
					<svg class="ef-climate__streams" viewBox="0 0 400 120"><path d="M60 10c20 30 60 30 80 60s60 30 80 50"/><path d="M150 10c20 30 60 30 80 60s60 30 80 50"/><path d="M240 10c20 30 60 30 80 60s40 25 60 40"/></svg>
					<?php foreach ( $stops as $stop ) : ?><span class="ef-climate__mode" data-mode="<?php echo esc_attr( $stop['sun'] ); ?>"><?php echo nobil_inline( $stop['title'] ); ?></span><?php endforeach; ?>
				</div>
				<?php echo $clock; ?>
<?php elseif ( 'battery' === $theme ) : ?>
				<div class="bat-stage">
					<div class="bat-stage__row">
						<div class="bat-stage__node bat-stage__node--sun"><span class="bat-stage__sun"></span><span class="bat-stage__label">Solarmodule</span></div>
						<?php echo $flow_line( 'pv-batt' ); ?>
						<div class="bat-stage__cell"><span class="bat-stage__fill"></span><span class="bat-stage__ticks"></span></div>
						<?php echo $flow_line( 'batt-home' ); ?>
						<div class="bat-stage__node bat-stage__node--home"><?php echo nobil_icon( 'house' ); ?><span class="bat-stage__label">Ihr Haus</span></div>
					</div>
					<?php echo $level . $state; ?>
					<div class="bat-stage__grid"><?php echo $mast; ?><span class="bat-stage__label">Stromnetz</span><span class="bat-stage__cut"></span></div>
				</div>
<?php elseif ( 'heat' === $theme ) : ?>
				<?php
				$blocks = function ( $n, $class, $dashed = 0 ) {
					$html = '';
					for ( $b = 0; $b < $n + $dashed; $b++ ) {
						$html .= '<span class="heat-block ' . $class . ( $b >= $n ? ' heat-block--maybe' : '' ) . '" style="--i:' . $b . '"></span>';
					}
					return $html;
				};
				?>
				<div class="heat-stage">
					<div class="heat-row heat-row--air"><span class="heat-row__label">Umweltwärme<small>kostenlos aus der Luft</small></span><span class="heat-row__blocks"><?php echo $blocks( 2, 'heat-block--air', 2 ); ?></span></div>
					<div class="heat-row heat-row--power"><span class="heat-row__label">Strom<small>1 kWh</small></span><span class="heat-row__blocks"><?php echo $blocks( 1, 'heat-block--power' ); ?><span class="heat-row__sun" aria-hidden="true"></span></span></div>
					<div class="heat-row heat-row--heat"><span class="heat-row__label">Heizwärme<small>3 bis 5 kWh</small></span><span class="heat-row__blocks"><?php echo $blocks( 3, 'heat-block--heat', 2 ); ?></span></div>
					<p class="heat-stage__sum"><span>1 kWh</span><?php echo nobil_icon( 'arrow-right' ); ?><span><b>3–5</b> kWh</span></p>
				</div>
<?php elseif ( 'charge' === $theme ) : ?>
				<div class="bat-stage chg-stage">
					<div class="bat-stage__row">
						<div class="bat-stage__node bat-stage__node--sun"><span class="bat-stage__sun"></span><span class="bat-stage__label">Solarmodule</span></div>
						<?php echo $flow_line( 'pv-car' ); ?>
						<div class="bat-stage__node chg-stage__box"><span class="chg-stage__wb"><i></i></span><span class="bat-stage__label">Wallbox</span></div>
						<?php echo $flow_line( 'wb-car' ); ?>
						<div class="bat-stage__node chg-stage__car">
							<svg class="chg-stage__svg" viewBox="0 0 120 52" aria-hidden="true"><path d="M6 38V28l10-3 14-13h44l18 13 18 4v9"/><circle cx="30" cy="40" r="7"/><circle cx="92" cy="40" r="7"/><path d="M37 40h48"/></svg>
							<span class="chg-stage__bar"><i></i></span>
							<span class="bat-stage__label">Ihr E-Auto</span>
						</div>
					</div>
					<?php echo $level . $state; ?>
					<div class="chg-compare">
						<p class="chg-compare__title">Ladezeit im Vergleich</p>
						<div class="chg-compare__row"><span>Haushaltssteckdose</span><span class="chg-compare__bar chg-compare__bar--socket"></span></div>
						<div class="chg-compare__row"><span>Wallbox</span><span class="chg-compare__bar chg-compare__bar--wb"></span><b>bis zu 50 % kürzer</b></div>
					</div>
					<div class="bat-stage__grid"><?php echo $mast; ?><span class="bat-stage__label">Stromnetz – günstiger Tarif</span><?php echo $flow_line( 'grid-car', 'bat-line--short' ); ?></div>
				</div>
<?php elseif ( 'hub' === $theme ) : ?>
				<?php
				$hub = array(
					array( 'pv', 'Solarmodule', 200, 48 ),
					array( 'batt', 'Stromspeicher', 64, 150 ),
					array( 'hp', 'Wärmepumpe', 336, 150 ),
					array( 'car', 'Wallbox &amp; E-Auto', 92, 312 ),
					array( 'grid', 'Stromnetz', 308, 312 ),
				);
				?>
				<div class="hub-stage">
					<svg class="hub-stage__lines" viewBox="0 0 400 380" aria-hidden="true">
					<?php foreach ( $hub as $n ) : ?>
						<path class="hub-line" d="M<?php echo $n[2] . ' ' . $n[3]; ?>L200 190"/><path class="hub-flow ef-flow" data-flow="<?php echo $n[0]; ?>-in" d="M<?php echo $n[2] . ' ' . $n[3]; ?>L200 190"/><path class="hub-flow ef-flow" data-flow="<?php echo $n[0]; ?>-out" d="M200 190L<?php echo $n[2] . ' ' . $n[3]; ?>"/>
					<?php endforeach; ?>
					</svg>
					<span class="hub-stage__core"><b>SMARTFOX</b><small>Energiemanager</small></span>
					<?php foreach ( $hub as $n ) : ?>
					<span class="hub-stage__node hub-stage__node--<?php echo $n[0]; ?>" style="left:<?php echo number_format( $n[2] / 4, 1, '.', '' ); ?>%;top:<?php echo number_format( $n[3] / 380 * 100, 1, '.', '' ); ?>%"><i></i><?php echo $n[1]; ?></span>
					<?php endforeach; ?>
					<p class="bat-stage__state hub-stage__state" data-state-out><?php echo esc_html( $first['state'] ); ?></p>
				</div>
<?php elseif ( 'street' === $theme ) : ?>
				<?php echo nobil_art( 'ef-street.html' ); ?>
				<p class="bat-stage__state st-state" data-state-out><?php echo esc_html( $first['state'] ); ?></p>
<?php else : ?>
				<?php echo nobil_art( 'ef-house.html' ); ?>
				<?php echo $clock; ?>
<?php endif; ?>
			</div>
			<div class="ef__side">
				<ol class="ef__stops">
<?php foreach ( $stops as $i => $stop ) : ?>
					<li class="ef-stop" data-ef-step="<?php echo esc_attr( $ids[ $i ] ); ?>" data-flows="<?php echo esc_attr( trim( preg_replace( '/\s+/', ' ', (string) $stop['flows'] ) ) ); ?>" data-sun="<?php echo esc_attr( $stop['sun'] ); ?>"<?php echo '' !== (string) $stop['level'] ? ' data-level="' . esc_attr( $stop['level'] ) . '"' : ''; ?><?php echo $stop['state'] ? ' data-state="' . esc_attr( $stop['state'] ) . '"' : ''; ?><?php echo $stop['grid_off'] ? ' data-grid-off' : ''; ?>>
						<span class="ef-stop__meta"><span class="ef-stop__n"><?php echo nobil_pad( $i + 1 ) . ' / ' . nobil_pad( count( $stops ) ); ?></span> <?php echo esc_html( $stop['time'] ); ?></span>
						<h3><?php echo nobil_inline( $stop['title'] ); ?></h3>
						<p><?php echo nobil_inline( $stop['text'] ); ?></p>
	<?php if ( nobil_lines( $stop['list'] ) ) : ?>
						<ul class="ef-stop__list"><?php foreach ( nobil_lines( $stop['list'] ) as $li ) : ?><li><?php echo nobil_inline( $li ); ?></li><?php endforeach; ?></ul>
	<?php endif; ?>
	<?php if ( ! empty( $stop['link']['url'] ) ) : ?>
						<a class="link-arrow" href="<?php echo esc_url( $stop['link']['url'] ); ?>"><?php echo esc_html( $stop['link']['title'] ); ?> <?php echo nobil_icon( 'arrow-right' ); ?></a>
	<?php endif; ?>
					</li>
<?php endforeach; ?>
				</ol>
			</div>
		</div>
	</div>
</section>
