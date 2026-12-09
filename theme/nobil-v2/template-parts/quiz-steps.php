<?php
/**
 * Steps 1–3 of the Systemberechnung — inline on Home / service pages (step 3 hands over to /quiz/) and on /quiz/
 * ($args['page']: + Dachfoto). Source: tools/proto/home.mjs quizSteps(); step-1 tiles = real product photos („Studio").
 * $args: pick (service pre-ticked), page (bool).
 */

defined( 'ABSPATH' ) || exit;

$pick  = isset( $args['pick'] ) ? $args['pick'] : '';
$page  = ! empty( $args['page'] );
$box   = '<span class="check__box">' . nobil_icon( 'check' ) . '</span>';
$tiles = array(
	array( 'pv', 'Photovoltaik', 'products/pv-module-full-black', 1288, 1800, 'Full-Black-Modul', '8% 28% 20%' ),
	array( 'battery', 'Stromspeicher', 'products/fronius-reserva', 1200, 1200, 'Fronius Reserva', '4% 14% 18%' ),
	array( 'wallbox', 'Wallbox', 'products/fronius-wattpilot-flex', 1200, 1200, 'Fronius Wattpilot Flex', '12% 21% 22%' ),
	array( 'heatpump', 'Wärmepumpe', 'products/bosch-compress-5800i', 1200, 874, 'Bosch Compress', '24% 14% 23%' ),
	array( 'ac', 'Klimaanlage', 'products/bosch-climate-7000i-innen', 1160, 400, 'Bosch Climate 7000i', '20% 6% 30%' ),
	array( 'management', 'Energiemanagement', 'products/fronius-gen24', 1200, 1200, 'Fronius GEN24', '12% 18% 21%' ),
);
$choices = function ( $name, $options ) {
	$html = '<div class="choices">';
	foreach ( $options as $o ) {
		$html .= '<label class="choice"><input type="radio" name="' . $name . '" value="' . esc_attr( $o ) . '"><span>' . esc_html( $o ) . '</span></label>';
	}
	return $html . '</div>';
};
$group = function ( $legend, $inner ) {
	return '<fieldset class="field"><legend>' . $legend . '</legend>' . $inner . '</fieldset>';
};
$check = function ( $name, $value, $text ) use ( $box ) {
	return '<label class="check"><input type="checkbox" name="' . $name . '" value="' . $value . '">' . $box . '<span>' . $text . '</span></label>';
};
$actions = function ( $step, $last = false ) {
	return '<div class="quiz__actions">
				' . ( $step > 1 ? '<button class="quiz__back" type="button" data-quiz-back>← Zurück</button>' : '<span></span>' ) . '
				<button class="btn" type="' . ( $last ? 'submit' : 'button' ) . '" data-quiz-next>' . ( $last ? 'Weiter zu Schritt 4' : 'Weiter' ) . '</button>
			</div>';
};
$error = function ( $text ) {
	return '<p class="field__error" data-quiz-error="' . esc_attr( $text ) . '" aria-live="polite"></p>';
};
?>
<fieldset class="quiz__step" data-quiz-step="1">
			<legend class="quiz__q" tabindex="-1">Was interessiert Sie?</legend>
			<p class="field__hint">Sie können mehrere Punkte auswählen.</p>
			<div class="tiles tiles--studio">
<?php foreach ( $tiles as $t ) : ?>
				<label class="tile tile--product"><input type="checkbox" name="interest" value="<?php echo $t[0]; ?>"<?php echo $t[0] === $pick ? ' checked' : ''; ?>><span class="tile__stage" style="--fit: <?php echo $t[6]; ?>" aria-hidden="true"><span class="tile__floor"></span><?php echo nobil_picture( $t[2], $t[3], $t[4] ); ?></span><span class="tile__name"><?php echo str_replace( 'management', '&shy;management', $t[1] ); ?></span><?php echo $box; ?></label><?php /* no model name under the photo (user 2026-11-19): step 1 picks a service, not a model — $t[5] kept in the data */ ?>
<?php endforeach; ?>
			</div>
			<?php echo $check( 'interest', 'unsure', 'Ich bin mir nicht sicher' ); ?>
			<?php echo $error( 'Bitte wählen Sie mindestens einen Punkt.' ); ?>
			<?php echo $actions( 1 ); ?>
		</fieldset>

		<fieldset class="quiz__step" data-quiz-step="2">
			<legend class="quiz__q" tabindex="-1">Ihr Objekt</legend>
			<div class="field"><label class="field__label" for="qz-plz">PLZ / Ort *</label><input class="input quiz__short" id="qz-plz" type="text" name="plz" placeholder="z. B. 86150 Augsburg" autocomplete="postal-code" required></div>
			<?php echo $group( 'Objekttyp', $choices( 'objekt', array( 'Einfamilienhaus', 'Doppelhaus', 'Reihenhaus', 'Wohnung', 'Gewerbeobjekt' ) ) ); ?>
			<?php echo $group( 'Sind Sie Eigentümer?', $choices( 'owner', array( 'Ja', 'Nein' ) ) ); ?>
			<?php echo $error( 'Bitte geben Sie Ihre PLZ oder Ihren Ort an.' ); ?>
			<?php echo $actions( 2 ); ?>
		</fieldset>

		<fieldset class="quiz__step" data-quiz-step="3">
			<legend class="quiz__q" tabindex="-1">Dach &amp; Energie</legend>
			<?php echo $group( 'Dachform', $choices( 'dach', array( 'Schrägdach', 'Flachdach', 'Sonstiges' ) ) ); ?>
			<?php echo $group( 'Ausrichtung', $choices( 'ausrichtung', array( 'Süd', 'Ost', 'West', 'kombiniert', 'Ich bin mir nicht sicher' ) ) ); ?>
			<?php echo $group( 'Verschattung', $choices( 'schatten', array( 'keine', 'gering', 'stark' ) ) ); ?>
			<div class="quiz__row">
				<div class="field"><label class="field__label" for="qz-kwh">Jährlicher Stromverbrauch, kWh *</label><input class="input quiz__short" id="qz-kwh" type="number" name="kwh" placeholder="z. B. 4500" inputmode="numeric" min="0"></div>
				<?php echo $check( 'kwh_unsure', '1', 'Ich bin mir nicht sicher' ); ?>
			</div>
			<?php echo $group( 'Stromtarif', $choices( 'tarif', array( 'Standard', 'Tag-Nacht', 'dynamisch', 'Ich bin mir nicht sicher' ) ) ); ?>
			<?php echo $error( 'Bitte geben Sie Ihren Stromverbrauch an – oder wählen Sie „Ich bin mir nicht sicher“.' ); ?>
<?php if ( $page ) : ?>
			<div class="field"><label class="field__label" for="qz-foto">Dachfoto <span class="field__optional">(optional)</span></label><input class="input input--file" id="qz-foto" type="file" name="dachfoto" accept="image/*"></div>
			<p class="field__hint quiz__tip">Fotos und eine aktuelle Stromrechnung verbessern die Genauigkeit der Berechnung.</p>
<?php endif; ?>
			<?php echo $actions( 3, ! $page ); ?>
		</fieldset>
