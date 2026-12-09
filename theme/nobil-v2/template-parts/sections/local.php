<?php
/**
 * Vor Ort (city pages) — the dot map with the city pin + the customer from that city. Source: tools/proto/service.mjs local().
 */

defined( 'ABSPATH' ) || exit;

$s        = $args['s'];
$projects = $s['project'] ? nobil_customer_projects( array( $s['project'] ) ) : array();
$p        = $projects ? $projects[0] : null;
$map      = nobil_map();
list( $hx, $hy ) = nobil_map_hq();
list( $x, $y )   = nobil_map_point( (float) $s['lon'], (float) $s['lat'] );
$f        = function ( $v ) {
	return number_format( $v, 1, '.', '' );
};
$extra    = '<path class="lead" d="M' . $f( $hx ) . ' ' . $f( $hy ) . 'L' . $f( $x ) . ' ' . $f( $y ) . '"/><circle class="spot" cx="' . $f( $x ) . '" cy="' . $f( $y ) . '" r="12"/>';
?>
<section class="section section--dark" id="vor-ort" aria-labelledby="vor-ort-title">
	<div class="container split split--text-media local">
		<div class="local__text">
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<h2 id="vor-ort-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
			<p><?php echo nobil_inline( $s['text'] ); ?></p>
<?php if ( $p ) : ?>
			<figure class="local__voice">
				<?php echo wp_get_attachment_image( $p['poster'], 'medium_large', false, array( 'alt' => nobil_poster_alt( $p ), 'loading' => 'lazy', 'decoding' => 'async' ) ); ?>
				<figcaption><blockquote><p>„<?php echo esc_html( $p['quote'] ); ?>“</p></blockquote><span><?php echo esc_html( $p['name'] . ', ' . $p['place'] ); ?></span><a class="link-arrow" href="#kunden">Video ansehen <?php echo nobil_icon( 'arrow-right' ); ?></a></figcaption>
			</figure>
<?php endif; ?>
		</div>
		<div class="region-map">
			<div class="region-map__stage" style="--mw:<?php echo $map['W']; ?>;--mh:<?php echo $map['H']; ?>;--hqx:<?php echo nobil_map_pct( $hx, $map['W'] ); ?>;--hqy:<?php echo nobil_map_pct( $hy, $map['H'] ); ?>">
				<?php echo str_replace( 'class="rg-map__dots"', 'class="region-map__dots"', nobil_art( 'map-dots.html', array( 'extra' => $extra ) ) ); ?>
				<span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
				<span class="region-map__hq" style="left:<?php echo nobil_map_pct( $hx, $map['W'] ); ?>;top:<?php echo nobil_map_pct( $hy, $map['H'] ); ?>" role="img" aria-label="Unser Standort: Augsburg"><span class="region-map__label" aria-hidden="true">Augsburg</span></span>
				<span class="local__city" style="left:<?php echo nobil_map_pct( $x, $map['W'] ); ?>;top:<?php echo nobil_map_pct( $y, $map['H'] ); ?>"><?php echo esc_html( $s['city'] ); ?></span>
			</div>
		</div>
	</div>
</section>
