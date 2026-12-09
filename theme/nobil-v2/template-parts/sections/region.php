<?php
/**
 * Region (the one dark band): dot map, Augsburg = the sun, a „+" per customer opens a card (module switcher).
 * Source: tools/proto/home.mjs region. Pins = projects with map position (dx/dy move the pin off the spot, a hairline leads back).
 */

defined( 'ABSPATH' ) || exit;

$s        = $args['s'];
$map      = nobil_map();
list( $hx, $hy ) = nobil_map_hq();
$projects = array_values( array_filter( nobil_customer_projects( $s['projects'] ? $s['projects'] : array() ), function ( $p ) use ( $s ) {
	return $p['lat'] && $p['lon'] && ( $s['projects'] || $p['on_map'] );
} ) );
$f        = function ( $v ) {
	return number_format( $v, 1, '.', '' );
};
$extra    = '';
foreach ( $projects as $k => $p ) {
	list( $x, $y )            = nobil_map_point( $p['lon'], $p['lat'] );
	$projects[ $k ]['x']      = $x;
	$projects[ $k ]['y']      = $y;
	if ( $p['dx'] || $p['dy'] ) {
		$extra .= "\n\t\t\t\t" . '<path class="lead" d="M' . $f( $x ) . ' ' . $f( $y ) . 'L' . $f( $x + $p['dx'] ) . ' ' . $f( $y + $p['dy'] ) . '"/><circle class="spot" cx="' . $f( $x ) . '" cy="' . $f( $y ) . '" r="5"/>';
	}
}
$pct = function ( $v, $total ) {
	return nobil_map_pct( $v, $total );
};
?>
<section class="section section--dark" id="region" aria-labelledby="region-title">
	<div class="container split split--text-media region" data-module="switcher">
		<div class="region__text">
			<h2 id="region-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
			<p><?php echo nobil_inline( $s['text'] ); ?></p>
<?php if ( $s['links'] ) : ?>
			<ul class="link-rows region__links" aria-label="Regionale Seiten">
	<?php foreach ( $s['links'] as $row ) : ?>
		<?php if ( ! empty( $row['link']['url'] ) ) : ?>
				<li><a class="link-row" href="<?php echo esc_url( $row['link']['url'] ); ?>"><span class="link-row__title"><?php echo esc_html( $row['link']['title'] ); ?></span><?php echo nobil_icon( 'arrow-right' ); ?></a></li>
		<?php endif; ?>
	<?php endforeach; ?>
			</ul>
<?php endif; ?>
			<div class="region__cta"><a class="btn" href="<?php echo esc_url( home_url( '/kontakt/' ) ); ?>">Kontakt aufnehmen</a><?php echo nobil_tel_link(); ?></div>
		</div>

		<div class="region-map">
			<div class="region-map__stage" style="--mw:<?php echo $map['W']; ?>;--mh:<?php echo $map['H']; ?>;--hqx:<?php echo $pct( $hx, $map['W'] ); ?>;--hqy:<?php echo $pct( $hy, $map['H'] ); ?>">
				<?php echo str_replace( 'class="rg-map__dots"', 'class="region-map__dots"', nobil_art( 'map-dots.html', array( 'extra' => $extra ) ) ); ?>
				<span class="region-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>
				<span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
				<button class="region-map__hq" type="button" data-switch="hq" style="left:<?php echo $pct( $hx, $map['W'] ); ?>;top:<?php echo $pct( $hy, $map['H'] ); ?>"><span class="region-map__label">Augsburg</span><span class="visually-hidden"> – unser Standort</span></button>
<?php foreach ( $projects as $p ) : ?>
				<button class="region-map__pin icon-btn icon-btn--accent icon-btn--s" type="button" data-switch="<?php echo esc_attr( $p['slug'] ); ?>" style="left:<?php echo $pct( $p['x'] + $p['dx'], $map['W'] ); ?>;top:<?php echo $pct( $p['y'] + $p['dy'], $map['H'] ); ?>" aria-label="Kunde in <?php echo esc_attr( $p['place'] ); ?>"><?php echo nobil_icon( 'plus' ); ?></button>
<?php endforeach; ?>
			</div>

			<div class="region-card" data-panel="hq">
				<span class="region-card__meta">Unser Standort</span>
				<h3>Nobil Solar&nbsp;· Augsburg</h3>
				<p><?php echo esc_html( nobil_option( 'street' ) . ', ' . nobil_option( 'city' ) ); ?><br><?php echo esc_html( nobil_option( 'hours' ) ); ?></p>
				<a class="link-arrow" href="<?php echo esc_url( nobil_option( 'maps_url' ) ); ?>" rel="noopener">Route planen <?php echo nobil_icon( 'arrow-right' ); ?></a>
			</div>
<?php foreach ( $projects as $p ) : ?>
			<div class="region-card" data-panel="<?php echo esc_attr( $p['slug'] ); ?>">
				<?php echo wp_get_attachment_image( $p['poster'], 'medium_large', false, array( 'alt' => nobil_poster_alt( $p ), 'loading' => 'lazy', 'decoding' => 'async' ) ); ?>
				<span class="region-card__meta">Kunde in <?php echo esc_html( $p['place'] ); ?></span>
				<p class="region-card__quote">„<?php echo esc_html( nobil_first_sentence( $p['quote'] ) ); ?>“</p>
				<p class="region-card__name"><?php echo esc_html( $p['name'] ); ?></p>
				<a class="link-arrow" href="#kunden">Kundenstimme ansehen <?php echo nobil_icon( 'arrow-right' ); ?></a>
			</div>
<?php endforeach; ?>
		</div>
	</div>
</section>
