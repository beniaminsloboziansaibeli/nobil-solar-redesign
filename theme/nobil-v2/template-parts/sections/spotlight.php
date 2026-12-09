<?php
/**
 * Ein Produktfoto + Kriterien (Wallbox, 2026-11-15): one cut-out product photo (captioned as an example) beside numbered
 * general criteria, a short text and the button to the quiz. Source: tools/proto/service.mjs spotlight().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$items = $s['items'] ? $s['items'] : array();
$cta   = $s['cta'] ? $s['cta'] : 'Kostenlose Beratung';
?>
<section class="section" id="auswahl" aria-labelledby="auswahl-title">
	<div class="container spot">
<?php if ( $s['image'] ) : ?>
		<figure class="spot__media">
			<div class="prod-stage spot__stage"><?php echo nobil_image( $s['image'], 'large' ); ?></div>
	<?php if ( ! empty( $s['product_name'] ) ) : ?>
			<figcaption class="spot__product"><p class="spot__product-name"><?php echo nobil_inline( $s['product_name'] ); ?></p><?php echo nobil_list( $s['product_facts'], 'spot__facts' ); ?></figcaption>
	<?php elseif ( $s['caption'] ) : ?>
			<figcaption class="spot__caption"><?php echo nobil_inline( $s['caption'] ); ?></figcaption>
	<?php endif; ?>
		</figure>
<?php endif; ?>
		<div class="spot__body">
			<div class="section-head"><?php if ( $s['eyebrow'] ) : ?><p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p><?php endif; ?><h2 id="auswahl-title"><?php echo nobil_inline( $s['title'] ); ?></h2><?php if ( $s['intro'] ) : ?><p><?php echo nobil_inline( $s['intro'] ); ?></p><?php endif; ?></div>
<?php if ( $items ) : ?>
			<ol class="spot__list">
	<?php foreach ( $items as $i => $it ) : ?>
				<li><span class="spot__n" aria-hidden="true"><?php echo nobil_pad( $i + 1 ); ?></span><h3><?php echo nobil_inline( $it['title'] ); ?></h3><p><?php echo nobil_inline( $it['text'] ); ?></p></li>
	<?php endforeach; ?>
			</ol>
<?php endif; ?>
<?php if ( $s['brands'] ) : ?>
			<p class="spot__brands"><?php echo nobil_inline( $s['brands'] ); ?></p>
<?php endif; ?>
			<a class="btn" href="#quiz"><?php echo esc_html( $cta ); ?></a>
		</div>
	</div>
</section>
