<?php
/**
 * Text block of the page hero (included by hero-page.php: $s, $tag, $button).
 */

defined( 'ABSPATH' ) || exit;
?>
<?php echo nobil_breadcrumb( $s['crumb'] ); ?>
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<<?php echo $tag; ?> class="svc-hero__title<?php echo $photo ? '' : ' about-hero__title'; ?>" id="hero-title"><?php echo nobil_inline( $s['title'] ? $s['title'] : get_the_title() ); ?></<?php echo $tag; ?>>
<?php if ( $s['lead'] ) : ?>
			<p class="svc-hero__lead"><?php echo nobil_inline( $s['lead'] ); ?></p>
<?php endif; ?>
			<div class="svc-hero__actions"><a class="btn" href="<?php echo esc_url( $button['url'] ); ?>"><?php echo esc_html( $button['title'] ); ?></a><?php if ( $s['phone'] ) : ?><span class="svc-hero__call">oder anrufen: <?php echo nobil_tel_link(); ?></span><?php endif; ?></div>
