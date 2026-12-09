<?php
/**
 * Ausführlich — long explanatory text folded in the accordion: titles visible (H3 in <summary>), text in the HTML.
 * On /photovoltaik/: the long SEO text of the old home page (task 4.6). Source: tools/proto/service.mjs detail().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$items = $s['items'] ? $s['items'] : array();
?>
<section class="section section--tint" id="ausfuehrlich" aria-labelledby="ausfuehrlich-title">
	<div class="container split split--list-aside">
		<div class="detail-text__head">
			<h2 id="ausfuehrlich-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
<?php if ( $s['intro'] ) : ?>
			<p class="detail-text__intro"><?php echo nobil_inline( $s['intro'] ); ?></p>
<?php endif; ?>
		</div>
		<div class="accordion detail-text">
<?php foreach ( $items as $item ) : ?>
			<details class="accordion__item">
				<summary><h3 class="accordion__title"><?php echo nobil_inline( $item['title'] ); ?></h3><span class="accordion__icon" aria-hidden="true"><?php echo nobil_icon( 'plus' ) . nobil_icon( 'minus' ); ?></span></summary>
				<div class="accordion__body"><?php echo wp_kses_post( $item['content'] ); ?></div>
			</details>
<?php endforeach; ?>
		</div>
	</div>
</section>
