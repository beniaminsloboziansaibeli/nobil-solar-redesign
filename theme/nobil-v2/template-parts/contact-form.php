<?php
/**
 * The short enquiry form (Name, Telefon, E-Mail, optional message, consent). Source: tools/proto/home.mjs contactForm().
 * $args['message']: with the message field (Kontakt page). Sent via Contact Form 7 (inc/forms.php): forms nobil-kontakt /
 * nobil-kontakt-nachricht; the CF7 hidden fields + reCAPTCHA fallback are the only additions to the prototype markup.
 */

defined( 'ABSPATH' ) || exit;

$privacy = esc_url( home_url( '/datenschutzerklarung/' ) );
$cf7     = empty( $args['message'] ) ? 'nobil-kontakt' : 'nobil-kontakt-nachricht';
?>
			<form class="form" action="<?php echo esc_url( home_url( '/vielen-dank/' ) ); ?>" method="post"<?php echo nobil_cf7_attrs( $cf7 ); ?>>
				<?php echo nobil_cf7_hidden( $cf7 ); ?>
				<div class="field"><label class="field__label" for="kf-name">Vollständiger Name *</label><input class="input" id="kf-name" type="text" name="name" autocomplete="name" required></div>
				<div class="field"><label class="field__label" for="kf-tel">Telefonnummer *</label><input class="input" id="kf-tel" type="tel" name="tel" autocomplete="tel" placeholder="+49…" required></div>
				<div class="field"><label class="field__label" for="kf-mail">E-Mail <span class="field__optional">(optional)</span></label><input class="input" id="kf-mail" type="email" name="email" autocomplete="email"></div>
<?php if ( ! empty( $args['message'] ) ) : ?>
				<div class="field"><label class="field__label" for="kf-msg">Ihre Nachricht <span class="field__optional">(optional)</span></label><textarea class="textarea" id="kf-msg" name="nachricht" rows="4"></textarea><p class="field__hint">Z. B. Dachfläche, Verbrauch oder Wunschtermin.</p></div>
<?php endif; ?>
				<label class="check"><input type="checkbox" name="consent" required><span class="check__box"><?php echo nobil_icon( 'check' ); ?></span><span>Ich stimme der Verarbeitung meiner Daten gemäß <a href="<?php echo $privacy; ?>">Datenschutzerklärung</a> zu. *</span></label>
				<button class="btn contact-panel__submit" type="submit"<?php echo nobil_cf7_submit_attr(); ?>>Anfrage senden</button>
				<?php echo nobil_cf7_alt(); ?>
				<p class="field__hint">Wir werden uns in Kürze mit Ihnen in Verbindung setzen.</p>
			</form>
