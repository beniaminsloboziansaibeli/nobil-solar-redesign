<?php
/**
 * Details mit Fotos (Notstrom, 2026-11-13): three photo-led items — photo 3:2, title, one paragraph.
 * Source: tools/proto/service.mjs features().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$items = $s['items'] ? $s['items'] : array();
if ( ! $items ) {
	return;
}
?>
<section class="section" id="details" aria-labelledby="details-title">
	<div class="container">
		<div class="section-head"><h2 id="details-title"><?php echo nobil_inline( $s['title'] ); ?></h2></div>
		<ul class="feature-row">
<?php foreach ( $items as $it ) : ?>
			<li class="feature-row__item">
				<figure class="feature-row__img"><?php echo nobil_image( $it['image'], 'large' ); ?></figure>
				<h3 class="prod-name"><?php echo nobil_inline( $it['title'] ); ?></h3>
				<p class="prod-text"><?php echo nobil_inline( $it['text'] ); ?></p>
			</li>
<?php endforeach; ?>
		</ul>
	</div>
</section>
