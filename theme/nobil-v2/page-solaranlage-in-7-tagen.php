<?php
/**
 * Year-end offer page „In 7 Tagen zur fertigen Solaranlage" (/solaranlage-in-7-tagen/, branch offer-7-tage).
 * Picked by WordPress for the page with this slug (template hierarchy page-{slug}.php). Fixed markup instead of the section
 * builder: a short-lived campaign page whose every sentence is checked against the flyer — nothing to edit in wp-admin.
 * Source: tools/proto/offer.mjs (keep both in step). Claims only from the flyer (SEO/assets/flyer-7-tage.pdf) or confirmed
 * by the user in chat (2026-11-27); every „7 Tage" carries the footnote, the footnote sits right under the lead. All copy NEU – bitte prüfen.
 * Expiry 2027-01-01: SEO BACKLOG B-01 (page stays, content changes; no noindex).
 */

defined( 'ABSPATH' ) || exit;

$nobil_note     = 'Richtwert ab Vertragsabschluss – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort.';
$nobil_star     = '<sup class="offer-mark"><a href="#hinweis-7-tage" aria-label="Hinweis zu 7 Tagen">*</a></sup>';
$nobil_phone    = nobil_option( 'phone' );
$nobil_whatsapp = nobil_option( 'whatsapp' );
$nobil_quiz     = home_url( '/quiz/?utm_source=website&utm_campaign=7-tage' );

// The 7 days: [day, title, text]. User 2026-11-27: no day-by-day plan; 7 = calendar days until the equipment is completely installed.
$nobil_days = array(
	array( 'Tag 1', 'Vertrag', 'Sie unterschreiben – ab hier zählen die 7 Tage.' ),
	array( 'Tag 7', 'Fertig installiert', 'Ihre Anlage ist komplett installiert – 7 Kalendertage nach Vertragsabschluss.' ),
);

// Package = exactly the flyer's products, each with the flyer's claim: [image, w, h, alt, name, claim, proof].
$nobil_pack = array(
	array( 'products/aiko-neostar-3s54', 330, 450, 'Solarmodul AIKO Neostar 3S+54', 'AIKO Neostar 3S+54', 'Viel Solarstrom auf wenig Dachfläche – auch bei Teilverschattung', 'AIKO Solarmodule · bis 24,5 % Wirkungsgrad' ),
	array( 'products/fronius-reserva-tight', 590, 1035, 'Fronius Reserva Batteriespeicher', 'Fronius Reserva', 'Solarstrom auch abends nutzen – Speicher inklusive', 'Fronius Reserva · 10 Jahre Garantie' ),
	array( 'products/fronius-gen24-tight', 600, 622, 'Fronius Hybrid-Wechselrichter GEN24 Plus', 'Fronius GEN24 Plus', 'Ihr Haus bleibt bei einem Stromausfall versorgt', 'Fronius GEN24 Plus · Backup Controller &amp; Switch' ),
	array( 'products/fronius-backup-controller', 1200, 1200, 'Fronius Backup Controller und Switch', 'Fronius Backup Controller &amp; Switch', 'Ihr Haus bleibt bei einem Stromausfall versorgt', 'Fronius GEN24 Plus · Backup Controller &amp; Switch' ),
);

// Who it fits (NEU – derived from the package scope, ✓ user 2026-11-27). No „passt nicht“ list: no answer → left out.
$nobil_fit_yes = array(
	'Ihre Solaranlage noch vor Jahresende fertig haben möchten',
	'Solarstrom auch abends nutzen wollen – mit Speicher',
	'bei einem Stromausfall weiter versorgt sein möchten',
	'wenig Dachfläche oder Teilverschattung haben',
	'in Bayern oder Baden-Württemberg wohnen',
);

// FAQ: answers only from the flyer / the user's answers in chat (2026-11-27).
$nobil_faq = array(
	array( 'Gelten die 7 Tage immer?', 'Nein, 7 Tage sind ein Richtwert ab Vertragsabschluss – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort. Vor Vertragsabschluss nennen wir Ihnen einen konkreten Termin.' ),
	array( 'Was bedeutet „fertig“ nach 7 Tagen?', 'Innerhalb von 7 Kalendertagen ab Vertragsabschluss ist Ihre Anlage komplett installiert – Solarmodule, Speicher, Wechselrichter und Notstrom. Die 7 Tage sind ein Richtwert – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort.' ),
	array( 'Was passiert, wenn Material nicht verfügbar ist?', 'Dann verschiebt sich der Termin; die 7 Tage sind ein Richtwert, abhängig von der Materialverfügbarkeit.' ),
	array( 'Für welche Dachtypen eignet sich das Paket?', 'Für alle Dachtypen. Montiert wird mit dem Montagesystem von K2 Systems.' ),
	array( 'Wer meldet die Anlage beim Netzbetreiber an?', 'Wir: Planung, Montage und Anmeldung beim Netzbetreiber kommen aus einer Hand.' ),
	array( 'Welche Garantien bekomme ich?', 'Garantien von 10 bis 25 Jahren, je nach Produkt – zum Beispiel 10 Jahre Garantie auf den Speicher Fronius Reserva. Angaben laut Hersteller, Stand 11/2026.' ),
	array( 'Bleibt mein Haus bei einem Stromausfall wirklich versorgt?', 'Ja, das ganze Haus: Das Paket enthält den Fronius GEN24 Plus mit Backup Controller &amp; Switch – damit bleibt Ihr Haus bei einem Stromausfall versorgt.' ),
	array( 'Was kostet das Paket?', 'Das berechnen wir für Ihr Haus – kostenlos und unverbindlich über die <a class="link" href="' . esc_url( $nobil_quiz ) . '">Systemberechnung</a> oder am Telefon.' ),
);

$nobil_ok = array( 'a' => array( 'class' => true, 'href' => true, 'rel' => true, 'aria-label' => true ), 'sup' => array( 'class' => true ), 'strong' => array() );

get_header();
?>
		<section class="svc-hero offer-hero" aria-labelledby="hero-title">
			<div class="container">
				<?php echo nobil_breadcrumb( 'In 7 Tagen zur Solaranlage' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
				<p class="eyebrow">Noch vor Jahresende · Photovoltaik · Speicher · Notstrom</p>
				<h1 class="svc-hero__title" id="hero-title">In 7 Tagen zur fertigen Solaranlage<?php echo wp_kses( $nobil_star, $nobil_ok ); ?></h1>
				<p class="svc-hero__lead">Solaranlage, Speicher und Notstrom als Komplettpaket – wir kümmern uns um alles, Sie genießen Ihren eigenen Strom.</p>
				<p class="offer-note" id="hinweis-7-tage">* <?php echo esc_html( $nobil_note ); ?></p>
				<div class="svc-hero__actions">
					<a class="btn" href="<?php echo esc_url( $nobil_quiz ); ?>">Systemberechnung starten<?php echo nobil_icon( 'arrow-right' ); ?></a>
					<span class="svc-hero__call">oder anrufen: <a class="link" href="<?php echo esc_url( nobil_tel_href( $nobil_phone ) ); ?>"><?php echo esc_html( $nobil_phone ); ?></a> · <a class="link" href="<?php echo esc_url( nobil_whatsapp_href( $nobil_whatsapp ) ); ?>" rel="noopener">WhatsApp <?php echo esc_html( $nobil_whatsapp ); ?></a></span>
				</div>
				<ul class="offer-trust" aria-label="Darauf können Sie sich verlassen">
					<li><?php echo nobil_icon( 'star' ); ?><strong><?php echo esc_html( nobil_option( 'rating' ) ); ?></strong> bei Google</li>
					<li><strong>Meisterbetrieb</strong> aus Augsburg</li>
					<li><strong>Garantien 10–25 J.</strong> je nach Produkt</li>
					<li>Bayern und Baden-Württemberg</li>
				</ul>
			</div>
		</section>

		<section class="section" id="ablauf" aria-labelledby="ablauf-title">
			<div class="container">
				<div class="section-head">
					<p class="eyebrow">Ablauf</p>
					<h2 id="ablauf-title">Vom Vertrag zur fertigen Anlage<?php echo wp_kses( $nobil_star, $nobil_ok ); ?></h2>
				</div>
				<ol class="offer-days offer-days--<?php echo count( $nobil_days ); ?>">
<?php foreach ( $nobil_days as $nobil_i => $nobil_day ) : ?>
					<li class="offer-days__item<?php echo count( $nobil_days ) - 1 === $nobil_i ? ' is-last' : ''; ?>" style="--i: <?php echo (int) $nobil_i + 1; ?>"><span class="offer-days__day"><?php echo esc_html( $nobil_day[0] ); ?></span><h3><?php echo esc_html( $nobil_day[1] ); ?></h3><?php echo $nobil_day[2] ? '<p>' . esc_html( $nobil_day[2] ) . '</p>' : ''; ?></li>
<?php endforeach; ?>
				</ol>
				<p class="offer-note">* <?php echo esc_html( $nobil_note ); ?></p>
			</div>
		</section>

		<section class="section section--tint" id="paket" aria-labelledby="paket-title">
			<div class="container">
				<div class="section-head">
					<p class="eyebrow">Im Paket enthalten</p>
					<h2 id="paket-title">Photovoltaik, Speicher und Notstrom – aus einer Hand</h2>
				</div>
				<ul class="offer-pack">
<?php foreach ( $nobil_pack as $nobil_p ) : ?>
					<li class="offer-pack__item">
						<div class="offer-pack__img"><?php echo nobil_picture( $nobil_p[0], $nobil_p[1], $nobil_p[2], $nobil_p[3] ); ?></div>
						<h3><?php echo wp_kses( $nobil_p[4], array() ); ?></h3>
						<p><?php echo nobil_icon( 'check' ) . esc_html( $nobil_p[5] ); ?></p>
						<p class="offer-pack__proof"><?php echo wp_kses( $nobil_p[6], array() ); ?></p>
					</li>
<?php endforeach; ?>
					<li class="offer-pack__item offer-pack__item--service">
						<h3>Planung, Montage und Anmeldung</h3>
						<p><?php echo nobil_icon( 'check' ); ?>Planung, Montage und Anmeldung beim Netzbetreiber aus einer Hand</p>
						<p class="offer-pack__proof">Ihr Meisterbetrieb aus Augsburg · Montagesystem K2 Systems</p>
					</li>
				</ul>
				<p class="offer-note">Angaben laut Hersteller, Stand 11/2026. Anlagengröße (kWp) und Speicherkapazität (kWh) planen wir für Ihr Haus.</p>
			</div>
		</section>

		<section class="section" id="fuer-wen" aria-labelledby="fuer-wen-title">
			<div class="container">
				<div class="section-head"><h2 id="fuer-wen-title">Für wen das Paket passt</h2></div>
				<div class="offer-fit">
					<div class="offer-fit__col">
						<h3>Passt, wenn Sie …</h3>
						<ul>
<?php foreach ( $nobil_fit_yes as $nobil_li ) : ?>
							<li><?php echo nobil_icon( 'check' ) . esc_html( $nobil_li ); ?></li>
<?php endforeach; ?>
						</ul>
					</div>
				</div>
			</div>
		</section>

		<section class="section" id="faq" aria-labelledby="faq-title">
			<div class="container">
				<div class="offer-faq">
					<h2 class="faq__title" id="faq-title">Häufig gestellte Fragen</h2>
					<div class="accordion">
<?php foreach ( $nobil_faq as $nobil_f ) : ?>
						<details class="accordion__item" name="faq">
							<summary><?php echo esc_html( $nobil_f[0] ); ?><span class="accordion__icon"><?php echo nobil_icon( 'plus' ) . nobil_icon( 'minus' ); ?></span></summary>
							<div class="accordion__body"><p><?php echo wp_kses( $nobil_f[1], $nobil_ok ); ?></p></div>
						</details>
<?php endforeach; ?>
					</div>
					<p class="faq__more">Weitere Fragen und Antworten: <a class="link" href="<?php echo esc_url( home_url( '/photovoltaik/' ) ); ?>">Photovoltaik</a> · <a class="link" href="<?php echo esc_url( home_url( '/stromspeicher/' ) ); ?>">Stromspeicher</a> · <a class="link" href="<?php echo esc_url( home_url( '/notstrom/' ) ); ?>">Notstrom</a></p>
				</div>
			</div>
		</section>

<?php
get_template_part(
	'template-parts/request',
	null,
	array(
		'title' => 'Jetzt Termin sichern – noch vor Jahresende',
		'text'  => 'Rufen Sie uns an, schreiben Sie per WhatsApp oder starten Sie die <a class="link" href="' . esc_url( $nobil_quiz ) . '">Systemberechnung</a> – kostenlos und unverbindlich.',
	)
);
get_footer();
