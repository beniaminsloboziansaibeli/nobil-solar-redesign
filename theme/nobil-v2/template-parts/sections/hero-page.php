<?php
/**
 * Hero · Seite — service hero B „Foto" (full-bleed photo, white type) or A „Hell" (text left, picture right — the Über uns hero,
 * hence its about-hero classes).
 * Source: tools/proto/service.mjs heroPhoto() / heroLight(), tools/proto/about.mjs hero.
 */

defined( 'ABSPATH' ) || exit;

$s      = $args['s'];
$photo  = 'light' !== $s['style'];
$tag    = nobil_heading_tag();
$button = ! empty( $s['button']['url'] ) ? $s['button'] : array( 'url' => '#quiz', 'title' => 'Kostenlose Beratung' );
$alt    = $s['image_alt'] ? $s['image_alt'] : get_post_meta( (int) $s['image'], '_wp_attachment_image_alt', true );
$label  = $alt ? $alt : get_the_title();

if ( ! $photo && ! $s['image'] && ! empty( $s['map'] ) ) {
	// Über uns without photos (user 2026-11-12): the region map, Augsburg as the sun. Source: tools/proto/about.mjs heroMap.
	$map = nobil_map();
	list( $hx, $hy ) = nobil_map_hq();
	$hqx   = nobil_map_pct( $hx, $map['W'] );
	$hqy   = nobil_map_pct( $hy, $map['H'] );
	$media = '<div class="region-map about-hero__map"><div class="region-map__stage" style="--mw:' . $map['W'] . ';--mh:' . $map['H'] . ';--hqx:' . $hqx . ';--hqy:' . $hqy . '">'
		. str_replace( 'class="rg-map__dots"', 'class="region-map__dots"', nobil_art( 'map-dots.html', array( 'extra' => '' ) ) )
		. '<span class="region-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>'
		. '<span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>'
		. '<span class="region-map__hq" style="left:' . $hqx . ';top:' . $hqy . '" role="img" aria-label="Unser Standort: Augsburg – tätig in Bayern und Baden-Württemberg"><span class="region-map__label" aria-hidden="true">Augsburg</span></span>'
		. '</div></div>';
} elseif ( $s['image'] ) {
	$media = nobil_image( $s['image'], 'full', array(
		'picture'       => $photo ? 'svc-hero__img' : '',
		'alt'           => $alt,
		'loading'       => 'eager',
		'fetchpriority' => 'high',
		'sizes'         => $photo ? '100vw' : '(min-width: 64rem) 50vw, 100vw',
		'style'         => $s['focus'] ? '--pos: ' . $s['focus'] : '',
	) );
} else {
	$media = nobil_media_ph( $s['media_id'] ? $s['media_id'] : 'S', $label, $photo ? '16 / 9' : '4 / 5', $photo );
}
?>
<section class="svc-hero<?php echo $photo ? ' svc-hero--photo' : ' about-hero'; ?>" aria-labelledby="hero-title">
<?php if ( $photo ) : ?>
	<div class="svc-hero__band on-dark">
		<?php echo $media; ?>
		<div class="container svc-hero__text">
			<?php include __DIR__ . '/hero-page-text.php'; ?>
		</div>
	</div>
	<div class="container">
<?php else : ?>
	<div class="container">
		<div class="svc-hero__grid">
			<div class="svc-hero__text">
				<?php include __DIR__ . '/hero-page-text.php'; ?>
			</div>
			<div class="svc-hero__media"<?php echo false === strpos( $media, 'region-map' ) ? ' data-reveal="photo"' : ''; ?>><?php echo $media; ?></div>
		</div>
<?php endif; ?>
<?php if ( $s['facts'] ) : ?>
		<ul class="svc-facts">
	<?php foreach ( $s['facts'] as $fact ) : ?>
			<li class="svc-facts__item">
				<span class="svc-facts__num"><?php echo nobil_figure( $fact ); ?></span>
				<span class="svc-facts__label"><?php echo nobil_inline( $fact['label'] ); ?></span>
			</li>
	<?php endforeach; ?>
		</ul>
<?php endif; ?>
	</div>
</section>
