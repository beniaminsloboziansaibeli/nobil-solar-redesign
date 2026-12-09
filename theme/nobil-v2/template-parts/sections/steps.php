<?php
/**
 * So arbeiten wir — step 1 starts the quiz (button or the service picks), then the next steps.
 * Source: tools/proto/home.mjs ablaufSection().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$first = $s['first'];
$next  = $s['next'] ? $s['next'] : array();
$note  = $s['note'] ? $s['note'] : nobil_option( 'step_note' );
$quiz  = nobil_quiz_href();
$picks = array(
	'pv'       => 'Photovoltaik',
	'battery'  => 'Stromspeicher',
	'wallbox'  => 'Wallbox',
	'heatpump' => 'Wärmepumpe',
	'ac'       => 'Klimaanlage',
);
?>
<section class="section" id="ablauf" aria-labelledby="ablauf-title">
	<div class="container">
		<div class="section-head">
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<h2 id="ablauf-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
		</div>
		<div class="steps">
			<div class="steps__first">
				<span class="steps__num" aria-hidden="true">01</span>
				<h3><?php echo nobil_inline( $first['title'] ); ?></h3>
				<p><?php echo nobil_inline( $first['text'] ); ?><?php if ( $first['tag'] ) : ?> <strong><?php echo nobil_inline( $first['tag'] ); ?>.</strong><?php endif; ?></p>
<?php if ( $first['action'] ) : ?>
				<a class="btn" href="<?php echo esc_url( $quiz ); ?>"><?php echo esc_html( $first['action'] ); ?></a>
<?php else : ?>
				<ul class="steps__picks" aria-label="Systemberechnung starten mit">
					<?php foreach ( $picks as $value => $name ) : ?><li><a href="<?php echo esc_url( $quiz ); ?>" data-quiz-pick="<?php echo $value; ?>"><?php echo $name . nobil_icon( 'arrow-right' ); ?></a></li><?php endforeach; ?>
				</ul>
<?php endif; ?>
			</div>
			<ol class="steps__next" start="2">
<?php foreach ( $next as $i => $step ) : ?>
				<li><span class="steps__n" aria-hidden="true"><?php echo nobil_pad( $i + 2 ); ?></span><div><?php if ( $step['tag'] ) : ?><span class="steps__tag"><?php echo nobil_inline( $step['tag'] ); ?></span><?php endif; ?><h3><?php echo nobil_inline( $step['title'] ); ?></h3><p><?php echo nobil_inline( $step['text'] ); ?></p></div></li>
<?php endforeach; ?>
			</ol>
		</div>
<?php if ( $note ) : ?>
		<p class="steps__note"><?php echo nobil_inline( $note ); ?></p>
<?php endif; ?>
	</div>
</section>
