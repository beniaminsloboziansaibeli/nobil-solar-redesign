<?php
/**
 * Kontakt panel (FAQ & Kontakt, Über uns closing): direct ways + the short form. Source: tools/proto/home.mjs contactPanel().
 * $args: title, text. The form: template-parts/contact-form.php (Contact Form 7).
 */

defined( 'ABSPATH' ) || exit;

$title    = ! empty( $args['title'] ) ? $args['title'] : 'Ihre Frage ist nicht dabei?';
$text     = ! empty( $args['text'] ) ? $args['text'] : 'Schreiben Sie uns – wir melden uns schnell bei Ihnen. Gemeinsam finden wir die passende Lösung.';
$phone    = nobil_option( 'phone' );
$whatsapp = nobil_option( 'whatsapp' );
$email    = nobil_option( 'email' );
?>
<aside class="contact-panel" id="kontakt" aria-labelledby="kontakt-title">
			<h3 id="kontakt-title"><?php echo nobil_inline( $title ); ?></h3>
			<p><?php echo nobil_inline( $text ); ?></p>
			<ul class="contact-panel__ways">
				<li><a href="<?php echo esc_url( nobil_tel_href( $phone ) ); ?>"><span>Telefon</span><?php echo esc_html( $phone ); ?></a></li>
				<li><a href="<?php echo esc_url( nobil_whatsapp_href( $whatsapp ) ); ?>" rel="noopener"><span>WhatsApp</span><?php echo esc_html( $whatsapp ); ?></a></li>
				<li><a href="mailto:<?php echo esc_attr( $email ); ?>"><span>E-Mail</span><?php echo esc_html( $email ); ?></a></li>
			</ul>
			<p class="contact-panel__hours"><?php echo esc_html( nobil_hours_text() ); ?></p>
			<?php get_template_part( 'template-parts/contact-form' ); ?>
		</aside>
