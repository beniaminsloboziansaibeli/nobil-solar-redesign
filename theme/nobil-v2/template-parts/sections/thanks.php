<?php
/**
 * Vielen Dank — B „Dunkel" (✓ user 2026-10-12): the sun on a dark band, what happens next, a personal line, more to read.
 * Source: tools/proto/contact.mjs dankeMain({ dark: true }).
 */

defined( 'ABSPATH' ) || exit;

$s        = $args['s'];
$tag      = nobil_heading_tag();
$whatsapp = nobil_option( 'whatsapp' );
?>
<section class="section section--end thanks thanks--dark" aria-labelledby="hero-title">
	<div class="thanks__band on-dark"><div class="container">
		<div class="thanks__head">
			<span class="thanks__sun" aria-hidden="true"><?php echo nobil_icon( 'check' ); ?></span>
			<<?php echo $tag; ?> class="thanks__title" id="hero-title"><?php echo nobil_inline( $s['title'] ); ?></<?php echo $tag; ?>>
<?php if ( $s['lead'] ) : ?>
			<p class="thanks__lead"><?php echo nobil_inline( $s['lead'] ); ?></p>
<?php endif; ?>
		</div>
	</div></div><div class="container">

		<div class="thanks__body">
			<section aria-labelledby="next-title">
				<h2 class="thanks__h2" id="next-title"><?php echo nobil_inline( $s['steps_title'] ); ?></h2>
				<ol class="benefits thanks__steps">
<?php foreach ( (array) $s['steps'] as $i => $step ) : ?>
					<li class="benefits__group">
						<span class="benefits__n" aria-hidden="true"><?php echo nobil_pad( $i + 1 ); ?></span>
						<h3><?php echo nobil_inline( $step['title'] ); ?></h3>
						<p><?php echo nobil_inline( $step['text'] ); ?></p>
	<?php if ( $step['tag'] ) : ?>
						<span class="steps__tag"><?php echo nobil_inline( $step['tag'] ); ?></span>
	<?php endif; ?>
					</li>
<?php endforeach; ?>
				</ol>
			</section>
			<aside class="thanks__call" aria-labelledby="call-title">
				<h2 class="thanks__h2" id="call-title"><?php echo nobil_inline( $s['call_title'] ); ?></h2>
				<p>Rufen Sie uns an: <?php echo nobil_tel_link(); ?><br><?php echo esc_html( nobil_hours_text() ); ?></p>
				<a class="btn btn--secondary" href="<?php echo esc_url( nobil_whatsapp_href( $whatsapp ) ); ?>" rel="noopener"><?php echo nobil_icon( 'whatsapp' ); ?> WhatsApp schreiben</a>
			</aside>
		</div>
<?php if ( $s['links'] ) : ?>
		<nav class="thanks__more" aria-labelledby="more-title">
			<h2 class="eyebrow" id="more-title">In der Zwischenzeit</h2>
			<ul class="link-rows">
	<?php foreach ( $s['links'] as $row ) : ?>
		<?php if ( ! empty( $row['link']['url'] ) ) : ?>
				<li><a class="link-row" href="<?php echo esc_url( $row['link']['url'] ); ?>"><span class="link-row__title"><?php echo esc_html( $row['link']['title'] ); ?></span><?php echo nobil_icon( 'arrow-right' ); ?></a></li>
		<?php endif; ?>
	<?php endforeach; ?>
			</ul>
		</nav>
<?php endif; ?>
	</div>
</section>
