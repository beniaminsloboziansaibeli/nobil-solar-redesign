<?php
/**
 * Qualität & Partner — text, memberships, logo wall. Source: tools/proto/about.mjs qualitaet.
 */

defined( 'ABSPATH' ) || exit;

$s = $args['s'];
?>
<section class="section" id="qualitaet" aria-labelledby="qualitaet-title">
	<div class="container">
		<div class="section-head section-head--split section-head--top">
			<h2 id="qualitaet-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
			<?php echo wp_kses_post( $s['text'] ); ?>
		</div>
<?php if ( $s['badges'] ) : ?>
		<ul class="badges-row" aria-label="Mitgliedschaften und Auszeichnungen">
	<?php foreach ( nobil_badges() as $badge ) : ?>
			<li><?php echo $badge['html']; ?></li>
	<?php endforeach; ?>
		</ul>
<?php endif; ?>
<?php if ( $s['partners'] ) : ?>
		<div class="partners">
			<h3 class="partners__title">Komponenten führender Hersteller</h3>
			<ul class="logos" aria-label="Unsere Partner">
				<?php echo implode( "\n\t\t\t\t", nobil_partner_logos() ); ?>
			</ul>
		</div>
<?php endif; ?>
	</div>
</section>
