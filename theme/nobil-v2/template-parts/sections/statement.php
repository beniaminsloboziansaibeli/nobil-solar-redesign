<?php
/**
 * Statement + Lösungen (Über uns „Unser Ziel"): the statement big, the text, the services as quiet link rows.
 * Source: tools/proto/about.mjs ziel.
 */

defined( 'ABSPATH' ) || exit;

$s = $args['s'];
?>
<section class="section" id="ziel" aria-labelledby="ziel-title">
	<div class="container split split--list-aside about-ziel">
		<div class="about-ziel__text">
			<h2 id="ziel-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
<?php if ( $s['statement'] ) : ?>
			<p class="about-ziel__statement"><?php echo nobil_inline( $s['statement'] ); ?></p>
<?php endif; ?>
			<?php echo wp_kses_post( $s['text'] ); ?>
		</div>
<?php if ( $s['links'] ) : ?>
		<nav class="about-ziel__links" aria-labelledby="loesungen-title">
			<h3 class="eyebrow" id="loesungen-title"><?php echo nobil_inline( $s['links_title'] ); ?></h3>
			<ul class="link-rows">
	<?php foreach ( nobil_services_by_part() as $service ) : ?>
				<li><a class="link-row" href="<?php echo esc_url( home_url( $service['path'] ) ); ?>"><span><span class="link-row__title"><?php echo esc_html( $service['title'] ); ?></span><span class="link-row__meta"><?php echo esc_html( $service['kpi'] ); ?></span></span><?php echo nobil_icon( 'arrow-right' ); ?></a></li>
	<?php endforeach; ?>
			</ul>
		</nav>
<?php endif; ?>
	</div>
</section>
