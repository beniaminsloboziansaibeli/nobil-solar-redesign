<?php
/**
 * Hero · Startseite — silent film (V1) with the message, then the five tiles „Warum Nobil Solar".
 * Source: tools/proto/home.mjs hero. The film is decorative (aria-hidden); the poster stays for reduced motion.
 */

defined( 'ABSPATH' ) || exit;

$s      = $args['s'];
$tag    = nobil_heading_tag();
$button = ! empty( $s['button']['url'] ) ? $s['button'] : array( 'url' => '#quiz', 'title' => 'Kostenlose Beratung' );
$poster = $s['poster'] ? wp_get_attachment_image_url( $s['poster'], 'full' ) : '';
$brands = $s['tile_brands'];
$saving = $s['tile_savings'];
$app    = $s['tile_app'];
$hand   = $s['tile_hand'];
$badges = array_slice( nobil_badges(), 0, 2 );
?>
<section class="hero" aria-labelledby="hero-title">
	<div class="hero__film on-dark">
		<!-- V1 (docs/MEDIA.md): real customer + drone footage, silent loop. Decorative: the text carries the message. -->
		<video class="hero__media" autoplay muted loop playsinline preload="auto"<?php echo $poster ? ' poster="' . esc_url( $poster ) . '"' : ''; ?> aria-hidden="true" data-module="herovideo">
<?php if ( $s['video_mobile'] ) : ?>
			<source src="<?php echo esc_url( wp_get_attachment_url( $s['video_mobile'] ) ); ?>" type="video/mp4" media="(max-width: 47.99rem)">
<?php endif; ?>
<?php if ( $s['video'] ) : ?>
			<source src="<?php echo esc_url( wp_get_attachment_url( $s['video'] ) ); ?>" type="video/mp4">
<?php endif; ?>
		</video>
		<div class="container hero__content">
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<<?php echo $tag; ?> class="hero__title" id="hero-title"><?php echo nobil_inline( $s['title'] ); ?></<?php echo $tag; ?>>
<?php if ( $s['lead'] ) : ?>
			<p class="hero__lead"><?php echo nobil_inline( $s['lead'] ); ?></p>
<?php endif; ?>
			<div class="hero__actions">
				<a class="btn" href="<?php echo esc_url( $button['url'] ); ?>"><?php echo esc_html( $button['title'] ); ?></a>
			</div>
		</div>
	</div>
	<div class="container">
		<ul class="hero-panel" aria-label="Warum Nobil Solar">
			<li class="hero-tile hero-tile--komp">
				<p class="hero-tile__title"><?php echo nobil_inline( $brands['title'] ); ?></p>
				<p><?php echo nobil_inline( $brands['text'] ); ?></p>
				<?php echo nobil_image( $brands['image'], 'medium_large' ); ?>
			</li>
			<li class="hero-tile hero-tile--kost">
				<span class="hero-tile__num"><?php echo $saving['pre'] ? '<small>' . esc_html( $saving['pre'] ) . ' </small>' : ''; ?><?php echo esc_html( $saving['num'] ); ?><small><?php echo esc_html( $saving['unit'] ); ?></small></span>
				<p class="hero-tile__title"><?php echo nobil_inline( $saving['title'] ); ?></p>
				<p><?php echo nobil_inline( $saving['text'] ); ?></p>
			</li>
			<li class="hero-tile hero-tile--app">
				<p class="hero-tile__title"><?php echo nobil_inline( $app['title'] ); ?></p>
				<p><?php echo nobil_inline( $app['text'] ); ?></p>
				<div class="hero-phone"><?php echo nobil_art( 'hero-phone.html' ); ?></div>
			</li>
			<li class="hero-tile hero-tile--trust">
				<p class="hero-tile__rating"><span class="hero-tile__big"><?php echo esc_html( nobil_option( 'rating' ) ); ?></span> <?php echo nobil_stars(); ?><span>Bewertung bei Google</span></p>
				<div class="hero-tile__badges"><?php foreach ( $badges as $badge ) { echo $badge['html']; } ?></div>
			</li>
			<li class="hero-tile hero-tile--hand">
				<p class="hero-tile__big"><?php echo nobil_inline( $hand['title'] ); ?></p>
				<p><?php echo nobil_inline( $hand['text'] ); ?></p>
<?php if ( ! empty( $hand['link']['url'] ) ) : ?>
				<a class="link-arrow" href="<?php echo esc_url( $hand['link']['url'] ); ?>"><?php echo esc_html( $hand['link']['title'] ); ?> <?php echo nobil_icon( 'arrow-right' ); ?></a>
<?php endif; ?>
			</li>
		</ul>
	</div>
</section>
