<?php
/**
 * Systemberechnung im Seitenfluss — steps 1–3 here, step 4 + contact on /quiz/ (module quiz).
 * Source: tools/proto/home.mjs quizSection().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$intro = $s['intro'] ? $s['intro'] : 'Beantworten Sie 5 kurze Fragen – wir erstellen für Sie eine individuelle Ersparnisberechnung und eine passende Systemkonfiguration.';
?>
<section class="section" id="quiz" aria-labelledby="quiz-title">
	<div class="container split split--text-media quiz">
		<div class="quiz__intro">
			<h2 id="quiz-title"><?php echo nobil_inline( $s['title'] ? $s['title'] : 'Wir starten Ihre persönliche Systemberechnung' ); ?></h2>
			<p><?php echo nobil_inline( $intro ); ?></p>
			<ul class="quiz__facts"><li>Kostenlose Beratung</li><li>Angebot innerhalb von <?php echo esc_html( nobil_option( 'offer_time' ) ); ?></li></ul>
			<p class="quiz__call">Lieber persönlich? <?php echo nobil_tel_link(); ?><br><?php echo esc_html( nobil_hours_text() ); ?></p>
		</div>

		<form class="quiz__form" action="<?php echo esc_url( home_url( '/quiz/' ) ); ?>" method="post" data-module="quiz" novalidate>
			<div class="quiz__progress" aria-hidden="true"><span>Schritt <b data-quiz-num>1</b> von 5</span><span class="quiz__bar"><i></i></span></div>

			<?php get_template_part( 'template-parts/quiz-steps', null, array( 'pick' => $s['service'] ) ); ?>
		</form>
	</div>
</section>
