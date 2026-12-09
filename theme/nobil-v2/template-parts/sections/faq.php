<?php
/**
 * FAQ & Kontakt — questions left, „not found? talk to us" right (EKD). Source: tools/proto/home.mjs faqSection().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$items = $s['items'] ? $s['items'] : array();
$more  = nobil_faq_pages();
?>
<section class="section section--end" id="faq" aria-labelledby="faq-title">
	<div class="container split split--list-aside">
		<div>
			<h2 class="faq__title" id="faq-title"><?php echo nobil_inline( $s['title'] ? $s['title'] : 'Häufig gestellte Fragen' ); ?></h2>
			<div class="accordion">
<?php foreach ( $items as $item ) : ?>
				<details class="accordion__item" name="faq">
					<summary><?php echo nobil_inline( $item['question'] ); ?><span class="accordion__icon"><?php echo nobil_icon( 'plus' ) . nobil_icon( 'minus' ); ?></span></summary>
					<div class="accordion__body"><?php echo wp_kses_post( $item['answer'] ); ?></div>
				</details>
<?php endforeach; ?>
			</div>
<?php if ( $more ) : ?>
			<p class="faq__more">Weitere Fragen und Antworten: <?php echo implode( ' · ', array_map( function ( $p ) {
				return '<a class="link" href="' . esc_url( home_url( $p['path'] ) ) . '">' . esc_html( $p['title'] ) . '</a>';
			}, $more ) ); ?></p>
<?php endif; ?>
		</div>

<?php if ( $s['contact'] ) : ?>
		<?php get_template_part( 'template-parts/contact-panel', null, array( 'title' => $s['panel_title'], 'text' => $s['panel_text'] ) ); ?>
<?php endif; ?>
	</div>
</section>
