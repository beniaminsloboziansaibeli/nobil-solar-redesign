<?php
/**
 * Leistungen · Haus-Explorer (✓ „Neues Haus · 3D" + photo card + callout lines, user 2026-10-14): the house is the menu.
 * Scene = generated art (art/explorer-scene.html: 3D + SVG twin + six pins); the panels come from the services list.
 * Source: tools/proto/home.mjs leistungenVariant('card', '', true, '3d', true).
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$list  = nobil_services_by_part(); // the pins' order in the scene
$count = count( $list );
?>
<section class="section" id="leistungen" aria-labelledby="leistungen-title">
	<div class="container">
		<div class="section-head">
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<h2 id="leistungen-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
<?php if ( $s['intro'] ) : ?>
			<p><?php echo nobil_inline( $s['intro'] ); ?></p>
<?php endif; ?>
		</div>
		<div class="explorer explorer--card explorer--photo explorer--lines" data-module="switcher">
			<figure class="explorer__scene explorer__scene--h2">
				<?php echo nobil_art( 'explorer-scene.html' ); ?>
			</figure>
			<div class="explorer__side" data-swipe>
<?php foreach ( $list as $i => $service ) : ?>
				<div class="explorer__detail" data-panel="<?php echo esc_attr( $service['part'] ); ?>">
					<?php
					if ( ! empty( $service['photo_id'] ) ) {
						echo nobil_image( $service['photo_id'], 'large', array( 'picture' => 'explorer__photo', 'alt' => '', 'style' => $service['photo_pos'] ? '--pos: ' . $service['photo_pos'] : '' ) );
					} elseif ( ! empty( $service['photo'] ) ) {
						echo str_replace( array( '<picture>', '" alt=' ), array( '<picture class="explorer__photo">', '" style="--pos: ' . esc_attr( $service['photo_pos'] ) . '" alt=' ), nobil_picture( $service['photo'][0], $service['photo'][1], $service['photo'][2] ) );
					}
					?><span class="explorer__meta"><?php echo nobil_pad( $i + 1 ) . ' / ' . nobil_pad( $count ); ?><span class="explorer__dots" aria-hidden="true"><?php for ( $j = 0; $j < $count; $j++ ) { echo $j === $i ? '<i class="is-on"></i>' : '<i></i>'; } ?></span></span>
					<h3><?php echo esc_html( $service['title'] ); ?></h3>
					<?php if ( '' !== (string) $service['num'] ) : ?><span class="explorer__num"><?php echo ( $service['pre'] && '+' !== $service['pre'] ) ? '<small>' . esc_html( $service['pre'] ) . ' </small>' : esc_html( $service['pre'] ); ?><?php echo esc_html( $service['num'] ); ?><small>%</small></span><?php endif; ?><span class="explorer__kpi"><?php echo esc_html( $service['label'] ); ?></span>
					<p><?php echo nobil_inline( $service['desc'] ); ?></p>
					<a class="link-plus" href="<?php echo esc_url( home_url( $service['path'] ) ); ?>">Mehr zu <?php echo esc_html( $service['title'] ); ?><span class="icon-btn icon-btn--accent icon-btn--s"><?php echo nobil_icon( 'plus' ); ?></span></a>
				</div>
<?php endforeach; ?>
				<div class="explorer__stepper">
					<button class="icon-btn" type="button" data-step="-1" aria-label="Vorherige Leistung"><?php echo nobil_icon( 'arrow-left' ); ?></button>
					<button class="icon-btn" type="button" data-step="1" aria-label="Nächste Leistung"><?php echo nobil_icon( 'arrow-right' ); ?></button>
				</div>
			</div>
		</div>
	</div>
</section>
