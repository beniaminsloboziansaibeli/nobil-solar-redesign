<?php
/**
 * Steps 4 (product-specific, only the blocks of the chosen services; no JS: all visible) and 5 (contact) of the
 * Systemberechnung page. Source: tools/proto/quiz.mjs step4 / step5. Questions: nobil_quiz_details() (also used by the mail).
 */

defined( 'ABSPATH' ) || exit;

$box    = '<span class="check__box">' . nobil_icon( 'check' ) . '</span>';
$select = function ( $name, $legend, $options ) {
	$html = '<fieldset class="field"><legend>' . $legend . '</legend><div class="choices">';
	foreach ( $options as $o ) {
		$html .= '<label class="choice"><input type="radio" name="' . $name . '" value="' . esc_attr( $o ) . '"><span>' . esc_html( $o ) . '</span></label>';
	}
	return $html . '</div></fieldset>';
};
$details = nobil_quiz_details();
?>
<fieldset class="quiz__step" data-quiz-step="4">
			<legend class="quiz__q" tabindex="-1">Produktspezifische Angaben</legend>
<?php foreach ( $details as $d ) : ?>
			<div class="quiz__block" data-quiz-for="<?php echo $d[0]; ?>">
				<h3 class="quiz__block-title"><?php echo $d[1]; ?></h3>
	<?php foreach ( $d[2] as $field ) : ?>
				<?php echo $select( $field[0], $field[1], $field[2] ); ?>
	<?php endforeach; ?>
			</div>
<?php endforeach; ?>
			<p class="field__hint quiz__block" data-quiz-for="pv-only">Wir berechnen die optimale PV-Konfiguration basierend auf Ihren Dachangaben.</p>
			<p class="field__hint quiz__block" data-quiz-for="unsure">Wir erstellen die optimale Konfiguration basierend auf Ihren Angaben.</p>
			<div class="quiz__actions">
				<button class="quiz__back" type="button" data-quiz-back>← Zurück</button>
				<button class="btn" type="button" data-quiz-next>Weiter</button>
			</div>
		</fieldset>

		<fieldset class="quiz__step" data-quiz-step="5">
			<legend class="quiz__q" tabindex="-1">Kontakt</legend>
			<div class="quiz__row quiz__row--2">
				<div class="field"><label class="field__label" for="qz-name">Name *</label><input class="input" id="qz-name" type="text" name="name" autocomplete="name" required></div>
				<div class="field"><label class="field__label" for="qz-tel">Telefon / WhatsApp *</label><input class="input" id="qz-tel" type="tel" name="tel" autocomplete="tel" placeholder="+49…" required></div>
			</div>
			<div class="field"><label class="field__label" for="qz-mail">E-Mail <span class="field__optional">(optional)</span></label><input class="input" id="qz-mail" type="email" name="email" autocomplete="email"></div>
			<div class="field"><label class="field__label" for="qz-msg">Kommentar <span class="field__optional">(optional)</span></label><textarea class="textarea" id="qz-msg" name="kommentar" rows="3" placeholder="Zusätzliche Informationen …"></textarea></div>
			<label class="check"><input type="checkbox" name="consent" value="1"><?php echo $box; ?><span>Ich stimme der Verarbeitung meiner Daten gemäß <a href="<?php echo esc_url( home_url( '/datenschutzerklarung/' ) ); ?>">Datenschutzerklärung</a> zu. *</span></label>
			<p class="field__error" data-quiz-error="Bitte geben Sie Name und Telefonnummer an und stimmen Sie der Datenverarbeitung zu." aria-live="polite"></p>
			<div class="quiz__actions">
				<button class="quiz__back" type="button" data-quiz-back>← Zurück</button>
				<button class="btn" type="submit"<?php echo nobil_cf7_submit_attr(); ?>>Berechnung anfordern</button>
			</div>
			<?php echo nobil_cf7_alt(); ?>
			<p class="field__hint">Kostenlos und unverbindlich. Wir melden uns in Kürze mit Ihrer individuellen Berechnung.</p>
		</fieldset>
