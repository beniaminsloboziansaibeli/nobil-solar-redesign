<?php
/**
 * Systemberechnung page /quiz/ — B „Fokus" (✓ user 2026-10-12): graphite stage, one centred column, one big question at a
 * time; all 5 steps (coming from an inline quiz, the answers are restored and it opens at step 4). Source: tools/proto/quiz.mjs pageFocus().
 */

defined( 'ABSPATH' ) || exit;

$s   = $args['s'];
$tag = nobil_heading_tag();
?>
<section class="quiz-page quiz-page--focus on-dark" aria-labelledby="hero-title">
	<div class="container quiz-page__col">
		<div class="quiz-page__intro">
			<?php echo nobil_breadcrumb( $s['crumb'] ? $s['crumb'] : 'Systemberechnung' ); ?>
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<<?php echo $tag; ?> class="quiz-page__title" id="hero-title"><?php echo nobil_inline( $s['title'] ); ?></<?php echo $tag; ?>>
<?php if ( $s['intro'] ) : ?>
			<p class="quiz-page__lead"><?php echo nobil_inline( $s['intro'] ); ?></p>
<?php endif; ?>
			<ul class="quiz__facts"><li>Kostenlose Beratung</li><li>Angebot innerhalb von <?php echo esc_html( nobil_option( 'offer_time' ) ); ?></li></ul>
		</div>
		<form class="quiz__form quiz__form--page" action="<?php echo esc_url( home_url( '/vielen-dank/' ) ); ?>" method="post" enctype="multipart/form-data" data-module="quiz" data-quiz-page<?php echo nobil_cf7_attrs( 'nobil-systemberechnung', false ); ?> novalidate>
			<?php echo nobil_cf7_hidden( 'nobil-systemberechnung' ); ?>
			<div class="quiz__progress" aria-hidden="true"><span>Schritt <b data-quiz-num>1</b> von 5</span><span class="quiz__bar"><i></i></span></div>

			<?php get_template_part( 'template-parts/quiz-steps', null, array( 'page' => true ) ); ?>

			<?php get_template_part( 'template-parts/quiz-steps-more' ); ?>
		</form>
		<p class="quiz__call">Lieber persönlich? <?php echo nobil_tel_link(); ?> · <?php echo esc_html( nobil_hours_text() ); ?></p>
	</div>
</section>
