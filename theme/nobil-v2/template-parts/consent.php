<?php
/**
 * Own consent banner + settings dialog (tools/proto/home.mjs → consentUI, task 5.3; NEU – bitte prüfen, lawyer check open).
 * 2026-11-28: + „Statistik – Google Analytics" (module analytics), consent v 2 → every visitor is asked again.
 * Module „consent" sets window.nobilConsent; the forms show their submit only with consent „spam" when reCAPTCHA is on (inc/forms.php).
 * 2026-12-04: + „Marketing – Google Ads" — only when an Ads ID is set under Nobil → Tracking (inc/options.php nobil_ads()); the ID +
 * conversion labels go to module analytics as data attributes, and a stored choice without „ads" is asked again (docs/ADS.md).
 */

defined( 'ABSPATH' ) || exit;

$nobil_privacy = esc_url( home_url( '/datenschutzerklarung/' ) );
$nobil_ads     = nobil_ads();
?>
	<section class="consent" id="consent" aria-labelledby="consent-title" data-module="consent"<?php echo nobil_ads_attrs( $nobil_ads ); ?> hidden>
		<h2 class="consent__title" id="consent-title">Ihre Privatsphäre</h2>
		<p class="consent__text"><?php if ( $nobil_ads['id'] ) : ?>Mit Ihrer Zustimmung nutzen wir Google Analytics, um zu verstehen, wie unsere Website genutzt wird, Google Ads, um den Erfolg unserer Anzeigen zu messen, und Google reCAPTCHA als Spamschutz für unsere Formulare.<?php else : ?>Mit Ihrer Zustimmung nutzen wir Google Analytics, um zu verstehen, wie unsere Website genutzt wird, und Google reCAPTCHA als Spamschutz für unsere Formulare. Werbe-Cookies setzen wir nicht ein.<?php endif; ?> Ihre Auswahl können Sie jederzeit unter „Cookie-Einstellungen“ ändern. Mehr in der <a href="<?php echo $nobil_privacy; ?>">Datenschutzerklärung</a>.</p>
		<div class="consent__actions">
			<button class="btn" type="button" data-consent="all">Alle akzeptieren</button>
			<button class="btn btn--secondary" type="button" data-consent="necessary">Nur notwendige</button>
			<button class="consent__more" type="button" data-consent-open>Einstellungen</button>
		</div>
	</section>
	<script>/* show the banner with the first paint (else it waits for the consent module and becomes a late LCP on phones); same check as readConsent() */(function(){try{var c=JSON.parse(localStorage.getItem('nobil-consent')),a=document.getElementById('consent').hasAttribute('data-ads');if(c&&c.v===2&&Date.now()-Date.parse(c.at)<31536e6&&(!a||'ads' in c))return}catch(e){}if(!document.body.classList.contains('kb'))document.getElementById('consent').hidden=false})()</script>
	<dialog class="consent-dialog" id="consent-dialog" aria-labelledby="consent-dialog-title">
		<form method="dialog" class="consent-dialog__form">
			<h2 class="consent-dialog__title" id="consent-dialog-title">Datenschutz-Einstellungen</h2>
			<p class="consent-dialog__lead">Wählen Sie, welche Dienste wir nutzen dürfen. Ihre Auswahl gilt 12 Monate und lässt sich jederzeit ändern.</p>
			<ul class="consent-dialog__list">
				<li>
					<label class="check"><input type="checkbox" checked disabled><span class="check__box"><?php echo nobil_icon( 'check' ); ?></span><span><strong>Notwendig</strong> (immer aktiv)<br>Speichert Ihre Auswahl in diesem Fenster und – solange der Tab geöffnet ist – Ihre Antworten in der Systemberechnung. Nur in Ihrem Browser.</span></label>
				</li>
				<li>
					<label class="check"><input type="checkbox" name="stats" data-consent-stats><span class="check__box"><?php echo nobil_icon( 'check' ); ?></span><span><strong>Statistik – Google Analytics</strong><br>Zeigt uns zusammengefasst, welche Seiten besucht werden und wie Anfragen entstehen (Seitenaufrufe, Klicks auf Telefon, WhatsApp und E-Mail, gesendete Formulare). Anbieter: Google Ireland Limited; Daten können in die USA übertragen werden. Cookies: _ga, _ga_… (bis zu 2 Jahre).</span></label>
				</li>
<?php if ( $nobil_ads['id'] ) : ?>
				<li>
					<label class="check"><input type="checkbox" name="ads" data-consent-ads><span class="check__box"><?php echo nobil_icon( 'check' ); ?></span><span><strong>Marketing – Google Ads</strong><br><?php echo esc_html( NOBIL_CONSENT_ADS ); ?></span></label>
				</li>
<?php endif; ?>
				<li>
					<label class="check"><input type="checkbox" name="spam" data-consent-spam><span class="check__box"><?php echo nobil_icon( 'check' ); ?></span><span><strong>Spamschutz – Google reCAPTCHA</strong><br>Schützt unsere Formulare vor automatisierten Anfragen. Anbieter: Google Ireland Limited; Daten können in die USA übertragen werden. Ohne Zustimmung erreichen Sie uns per Telefon, E-Mail oder WhatsApp.</span></label>
				</li>
			</ul>
			<p class="consent-dialog__note">YouTube-Videos laden wir nur, wenn Sie ein Video anklicken. Details in der <a href="<?php echo $nobil_privacy; ?>">Datenschutzerklärung</a>.</p>
			<div class="consent__actions">
				<button class="btn" type="submit" value="all" data-consent="all">Alle akzeptieren</button>
				<button class="btn btn--secondary" type="submit" value="save" data-consent="save">Auswahl speichern</button>
			</div>
		</form>
	</dialog>
