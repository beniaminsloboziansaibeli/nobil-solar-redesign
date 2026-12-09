<?php
/**
 * Gründe — the page's own „why" items, numbered like Vorteile. Source: tools/proto/service.mjs reasons().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$items = $s['items'] ? $s['items'] : array();
if ( ! $items ) {
	return;
}
?>
<section class="section" id="gruende" aria-labelledby="gruende-title">
	<div class="container">
		<div class="section-head section-head--wide"><?php if ( $s['eyebrow'] ) : ?><p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p><?php endif; ?><h2 id="gruende-title"><?php echo nobil_inline( $s['title'] ); ?></h2><?php if ( $s['intro'] ) : ?><p><?php echo nobil_inline( $s['intro'] ); ?></p><?php endif; ?></div>
		<ol class="benefits benefits--text<?php echo 3 === count( $items ) ? ' benefits--3' : ''; ?>">
<?php foreach ( $items as $i => $item ) : ?>
			<li class="benefits__group">
				<span class="benefits__n" aria-hidden="true"><?php echo nobil_pad( $i + 1 ); ?></span>
				<h3><?php echo nobil_inline( $item['title'] ); ?></h3>
				<p><?php echo nobil_inline( $item['text'] ); ?></p>
			</li>
<?php endforeach; ?>
		</ol>
	</div>
</section>
