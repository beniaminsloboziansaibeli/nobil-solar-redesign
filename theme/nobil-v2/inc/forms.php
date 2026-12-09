<?php
/**
 * Enquiry forms via Contact Form 7 — our own markup (identical to the prototype), CF7 only as the back end.
 *
 * - The theme defines the three CF7 forms below (nobil_cf7_sync(): created on theme switch when missing; after a change run
 *   `wp eval 'nobil_cf7_sync( true );'`). CF7 validates, sends the mails (editable under Technik → Formulare), CFDB7 stores
 *   the entry („Anfragen") and TelSender (live) forwards it.
 * - Templates print our form + nobil_cf7_hidden() (CF7's hidden fields) and nobil_cf7_attrs() (REST URL, reCAPTCHA key).
 *   With JS (modules form / quiz) the form posts to CF7's REST endpoint; without JS it posts normally and CF7 handles it on
 *   parse_request — both end on /vielen-dank/.
 * - reCAPTCHA v3 (CF7 integration, keys under Technik → Formulare → Integration): Google's script loads only after consent
 *   (consent „spam"); until then the submit is replaced by nobil_cf7_alt() — Telefon / E-Mail / WhatsApp. No keys → plain submit.
 */

defined( 'ABSPATH' ) || exit;

/** Our CF7 forms: post slug => title. */
function nobil_cf7_forms() {
	return array(
		'nobil-kontakt'          => 'Kontakt (kurz)',
		'nobil-kontakt-nachricht' => 'Kontakt (mit Nachricht)',
		'nobil-systemberechnung' => 'Systemberechnung',
	);
}

/** CF7 form ID by our slug (0 = CF7 inactive or form missing). */
function nobil_cf7_id( $slug ) {
	static $ids = array();
	if ( ! isset( $ids[ $slug ] ) ) {
		$post          = function_exists( 'wpcf7_contact_form' ) ? get_page_by_path( $slug, OBJECT, 'wpcf7_contact_form' ) : null;
		$ids[ $slug ] = $post ? (int) $post->ID : 0;
	}
	return $ids[ $slug ];
}

/** reCAPTCHA site key when CF7's reCAPTCHA integration is set up, else ''. */
function nobil_recaptcha_key() {
	if ( ! class_exists( 'WPCF7_RECAPTCHA' ) ) {
		return '';
	}
	$service = WPCF7_RECAPTCHA::get_instance();
	return $service->is_active() ? (string) $service->get_sitekey() : '';
}

/** Extra attributes for the <form>: JS module, CF7 REST endpoint, reCAPTCHA key, conversion kind. */
function nobil_cf7_attrs( $slug, $module = true ) {
	$id = nobil_cf7_id( $slug );
	if ( ! $id ) {
		return '';
	}
	$key = nobil_recaptcha_key();
	return ( $module ? ' data-module="form"' : '' )
		. ' data-cf7="' . esc_url( rest_url( 'contact-form-7/v1/contact-forms/' . $id . '/feedback' ) ) . '"'
		. ( $key ? ' data-recaptcha="' . esc_attr( $key ) . '"' : '' )
		. ' data-lead="' . ( 'nobil-systemberechnung' === $slug ? 'quiz' : 'kontakt' ) . '"'; // Google Ads conversion kind (module analytics)
}

/** CF7's hidden fields (the same CF7 prints in its own forms) — they also make the no-JS post work. */
function nobil_cf7_hidden( $slug ) {
	$id = nobil_cf7_id( $slug );
	if ( ! $id ) {
		return '';
	}
	$fields = array(
		'_wpcf7'                => $id,
		'_wpcf7_version'        => defined( 'WPCF7_VERSION' ) ? WPCF7_VERSION : '',
		'_wpcf7_locale'         => 'de_DE',
		'_wpcf7_unit_tag'       => 'wpcf7-f' . $id . '-o1',
		'_wpcf7_container_post' => (int) get_queried_object_id(),
	);
	$html = '';
	foreach ( $fields as $name => $value ) {
		$html .= '<input type="hidden" name="' . esc_attr( $name ) . '" value="' . esc_attr( $value ) . '">';
	}
	return $html;
}

/** Submit-button attribute: hidden until consent when reCAPTCHA is on (the module shows it). */
function nobil_cf7_submit_attr() {
	return nobil_recaptcha_key() ? ' hidden' : '';
}

/**
 * Instead of the submit while there is no consent for reCAPTCHA: agree + send in one click, or contact us directly.
 * NEU – bitte prüfen. Only printed when reCAPTCHA is on; without JS it simply stays (no token possible).
 */
function nobil_cf7_alt() {
	if ( ! nobil_recaptcha_key() ) {
		return '';
	}
	$phone    = nobil_option( 'phone' );
	$whatsapp = nobil_option( 'whatsapp' );
	$email    = nobil_option( 'email' );
	return '<div class="form-alt" data-form-alt>
				<p class="form-alt__text">Zum Absenden nutzen wir den Spamschutz Google reCAPTCHA – dafür brauchen wir Ihre Zustimmung. Oder erreichen Sie uns direkt:</p>
				<button class="btn" type="button" data-form-allow hidden>Zustimmen und senden</button>
				<ul class="form-alt__ways">
					<li><a class="link" href="' . esc_url( nobil_tel_href( $phone ) ) . '">' . nobil_icon( 'phone', 'icon--s' ) . esc_html( $phone ) . '</a></li>
					<li><a class="link" href="mailto:' . esc_attr( $email ) . '">' . nobil_icon( 'mail', 'icon--s' ) . esc_html( $email ) . '</a></li>
					<li><a class="link" href="' . esc_url( nobil_whatsapp_href( $whatsapp ) ) . '" rel="noopener">' . nobil_icon( 'whatsapp', 'icon--s' ) . 'WhatsApp</a></li>
				</ul>
			</div>';
}

/** Step 1 of the Systemberechnung: value => name (tiles in template-parts/quiz-steps.php). */
function nobil_quiz_interests() {
	return array(
		'pv'         => 'Photovoltaik',
		'battery'    => 'Stromspeicher',
		'wallbox'    => 'Wallbox',
		'heatpump'   => 'Wärmepumpe',
		'ac'         => 'Klimaanlage',
		'management' => 'Energiemanagement',
		'unsure'     => 'Ich bin mir nicht sicher',
	);
}

/** Step 4: per service the questions [ name, legend, options ] (template-parts/quiz-steps-more.php + the mail). */
function nobil_quiz_details() {
	return array(
		array( 'battery', 'Stromspeicher', array( array( 'kapazitaet', 'Gewünschte Kapazität', array( '5–10 kWh', '10–15 kWh', '15–20 kWh', '20+ kWh', 'Ich bin mir nicht sicher' ) ), array( 'notstrom', 'Notstromversorgung', array( 'Kritische Verbraucher', 'Gesamtes Haus', 'Nicht benötigt' ) ) ) ),
		array( 'wallbox', 'Wallbox', array( array( 'eauto', 'E-Auto', array( 'Vorhanden', 'Geplant', 'Nein' ) ), array( 'ladeleistung', 'Ladeleistung', array( '7,4 kW', '11 kW', '22 kW', 'Ich bin mir nicht sicher' ) ) ) ),
		array( 'heatpump', 'Wärmepumpe', array( array( 'heizung', 'Aktuelles Heizsystem', array( 'Gas', 'Öl', 'Elektro', 'Wärmepumpe', 'Sonstiges' ) ) ) ),
		array( 'ac', 'Klimaanlage', array( array( 'raeume', 'Wie viele Räume möchten Sie kühlen?', array( '1 Raum', '2 Räume', '3 oder mehr' ) ) ) ),
		array( 'management', 'Energiemanagement', array( array( 'prioritaet', 'Priorität', array( 'Kosteneinsparung', 'Autarkie', 'Komfort' ) ), array( 'dyntarif', 'Dynamische Stromtarife verfügbar?', array( 'Ja', 'Nein', 'Ich bin mir nicht sicher' ) ) ) ),
	);
}

/** Answers of the Systemberechnung as plain text for the mails (mail tag [_nobil_quiz]); only what was answered. */
function nobil_quiz_summary( $data, $files = array() ) {
	$value = function ( $key ) use ( $data ) {
		$v = isset( $data[ $key ] ) ? $data[ $key ] : '';
		return trim( is_array( $v ) ? implode( ', ', array_filter( $v ) ) : (string) $v );
	};
	$names    = nobil_quiz_interests();
	$chosen   = isset( $data['interest'] ) ? array_filter( (array) $data['interest'] ) : array();
	$interest = array();
	foreach ( $chosen as $c ) {
		$interest[] = isset( $names[ $c ] ) ? $names[ $c ] : $c;
	}
	$kwh   = $value( 'kwh' );
	$lines = array(
		'Interesse'      => implode( ', ', $interest ),
		'PLZ / Ort'      => $value( 'plz' ),
		'Objekttyp'      => $value( 'objekt' ),
		'Eigentümer'     => $value( 'owner' ),
		'Dachform'       => $value( 'dach' ),
		'Ausrichtung'    => $value( 'ausrichtung' ),
		'Verschattung'   => $value( 'schatten' ),
		'Stromverbrauch' => '' !== $kwh ? $kwh . ' kWh/Jahr' : ( $value( 'kwh_unsure' ) ? 'Ich bin mir nicht sicher' : '' ),
		'Stromtarif'     => $value( 'tarif' ),
		'Dachfoto'       => ! empty( $files['dachfoto'] ) ? 'mitgesendet' : '',
	);
	$out = array();
	foreach ( $lines as $label => $v ) {
		if ( '' !== $v ) {
			$out[] = $label . ': ' . $v;
		}
	}
	foreach ( nobil_quiz_details() as $d ) {
		if ( ! in_array( $d[0], $chosen, true ) ) {
			continue;
		}
		$block = array();
		foreach ( $d[2] as $field ) {
			if ( '' !== $value( $field[0] ) ) {
				$block[] = '  ' . $field[1] . ': ' . $value( $field[0] );
			}
		}
		if ( $block ) {
			$out[] = '';
			$out[] = $d[1];
			$out   = array_merge( $out, $block );
		}
	}
	return implode( "\n", $out );
}

/**
 * Campaign parameters of the page the form was sent from (the module adds them from the URL; nothing is stored).
 * gclid / gbraid / wbraid = Google Ads click IDs: lets the owners report qualified leads back to Google Ads (user 2026-12-04, docs/ADS.md).
 */
function nobil_utm_fields() {
	return array(
		'utm_source'   => 'Quelle',
		'utm_medium'   => 'Medium',
		'utm_campaign' => 'Kampagne',
		'utm_term'     => 'Suchbegriff',
		'utm_content'  => 'Inhalt',
		'gclid'        => 'Google-Klick-ID (gclid)',
		'gbraid'       => 'Google-Klick-ID (gbraid)',
		'wbraid'       => 'Google-Klick-ID (wbraid)',
	);
}

/** Footer of our mails: campaign (UTM) and where / when it was sent (mail tag [_nobil_meta]). */
function nobil_mail_meta( $data, $submission ) {
	$lines = array();
	foreach ( nobil_utm_fields() as $key => $label ) {
		if ( ! empty( $data[ $key ] ) ) {
			$lines[] = $label . ': ' . $data[ $key ];
		}
	}
	$out  = $lines ? "Kampagne (aus dem Link)\n" . implode( "\n", $lines ) . "\n\n" : '';
	$post = (int) $submission->get_meta( 'container_post_id' );
	$out .= "--\nGesendet am " . wp_date( 'd.m.Y, H:i' ) . ' Uhr' . ( $post ? ' von: ' . get_the_title( $post ) . ' – ' . get_permalink( $post ) : '' );
	return $out;
}

add_filter( 'wpcf7_special_mail_tags', function ( $output, $name, $html ) {
	if ( '_nobil_quiz' !== $name && '_nobil_meta' !== $name ) {
		return $output;
	}
	$submission = WPCF7_Submission::get_instance();
	if ( ! $submission ) {
		return '';
	}
	$data = $submission->get_posted_data();
	$text = '_nobil_quiz' === $name ? nobil_quiz_summary( $data, $submission->uploaded_files() ) : nobil_mail_meta( $data, $submission );
	return $html ? nl2br( esc_html( $text ) ) : $text;
}, 10, 3 );

/** Without JS: after CF7 handled the post, go to the thank-you page (or back to the form). */
add_action( 'wpcf7_submit', function ( $form, $result ) {
	if ( WPCF7_Submission::is_restful() || ! in_array( $form->name(), array_keys( nobil_cf7_forms() ), true ) ) {
		return;
	}
	$back = wp_get_referer();
	wp_safe_redirect( 'mail_sent' === $result['status'] ? home_url( '/vielen-dank/' ) : ( $back ? $back : home_url( '/kontakt/' ) ) );
	exit;
}, 99, 2 );

/** Our forms bring their own front end: no CF7 / reCAPTCHA scripts and styles (reCAPTCHA is loaded by module form after consent). */
add_filter( 'wpcf7_load_js', '__return_false' );
add_filter( 'wpcf7_load_css', '__return_false' );
add_action( 'init', function () {
	remove_action( 'wp_enqueue_scripts', 'wpcf7_recaptcha_enqueue_scripts', 20 );
} );

/**
 * Creates our three CF7 forms (or, with $update, rewrites form tags, mails and messages from this file).
 * Field names = the names in our markup; the CF7 form body is never shown, it only declares the fields.
 */
function nobil_cf7_sync( $update = false ) {
	if ( ! function_exists( 'wpcf7_save_contact_form' ) ) {
		return;
	}
	$office  = nobil_option( 'email' );
	// the main domain, also on staging: IONOS refuses mail from wordpress@staging.… (CF7 „mail_sent_ng", found 2026-11-15)
	$sender  = 'Nobil Solar <wordpress@' . preg_replace( '/^(www|staging)\./', '', (string) wp_parse_url( home_url(), PHP_URL_HOST ) ) . '>';
	$sign    = "Mit freundlichen Grüßen\nIhr Team von Nobil Solar\n\n" . nobil_option( 'company' ) . ' · ' . nobil_option( 'street' ) . ' · ' . nobil_option( 'city' ) . "\nTelefon " . nobil_option( 'phone' ) . ' · ' . $office;
	$utm     = '';
	foreach ( array_keys( nobil_utm_fields() ) as $key ) {
		$utm .= "[hidden {$key}]\n";
	}
	$foot     = "\n\n[_nobil_meta]";
	$messages = array(
		'mail_sent_ok'     => 'Vielen Dank! Ihre Anfrage wurde gesendet.',
		'mail_sent_ng'     => 'Ihre Anfrage konnte leider nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie uns eine E-Mail.',
		'validation_error' => 'Bitte prüfen Sie die markierten Felder.',
		'spam'             => 'Ihre Anfrage konnte leider nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie uns eine E-Mail.',
		'accept_terms'     => 'Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.',
		'invalid_required' => 'Bitte füllen Sie dieses Feld aus.',
		'invalid_email'    => 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
		'invalid_tel'      => 'Bitte geben Sie eine gültige Telefonnummer an.',
		'invalid_number'   => 'Bitte geben Sie eine Zahl an.',
		'upload_failed'    => 'Das Foto konnte nicht hochgeladen werden.',
		'upload_file_type_invalid' => 'Bitte laden Sie ein Foto hoch (JPG, PNG, WebP oder HEIC).',
		'upload_file_too_large'    => 'Das Foto ist zu groß (max. 10 MB).',
	);
	$contact = "[text* name]\n[tel* tel]\n[email email]\n%s[acceptance consent]\n" . $utm;
	$body    = "Neue Anfrage über die Website\n\nName: [name]\nTelefon: [tel]\nE-Mail: [email]%s" . $foot;
	$mail    = function ( $subject, $body ) use ( $sender, $office ) {
		return array(
			'subject'            => $subject,
			'sender'             => $sender,
			'recipient'          => $office,
			'body'               => $body,
			'additional_headers' => 'Reply-To: [email]',
			'attachments'        => '',
			'use_html'           => false,
			'exclude_blank'      => true,
		);
	};

	$quiz_tags = '[checkbox interest "' . implode( '" "', array_keys( nobil_quiz_interests() ) ) . "\"]\n[text* plz]\n[text objekt]\n[text owner]\n[text dach]\n[text ausrichtung]\n[text schatten]\n[number kwh min:0]\n[checkbox kwh_unsure \"1\"]\n[text tarif]\n[file dachfoto limit:10mb filetypes:jpg|jpeg|png|webp|heic|heif]\n";
	foreach ( nobil_quiz_details() as $d ) {
		foreach ( $d[2] as $field ) {
			$quiz_tags .= "[text {$field[0]}]\n";
		}
	}
	$quiz_tags .= "[text* name]\n[tel* tel]\n[email email]\n[textarea kommentar]\n[acceptance consent]\n" . $utm;
	$quiz_mail = $mail( 'Systemberechnung: [name], [plz]', "Neue Anfrage aus der Systemberechnung\n\nName: [name]\nTelefon / WhatsApp: [tel]\nE-Mail: [email]\nKommentar: [kommentar]\n\n[_nobil_quiz]" . $foot );
	$quiz_mail['attachments'] = '[dachfoto]';

	$forms = array(
		'nobil-kontakt'           => array(
			'form' => sprintf( $contact, '' ),
			'mail' => $mail( 'Anfrage: [name]', sprintf( $body, '' ) ),
		),
		'nobil-kontakt-nachricht' => array(
			'form' => sprintf( $contact, "[textarea nachricht]\n" ),
			'mail' => $mail( 'Anfrage: [name]', sprintf( $body, "\nNachricht:\n[nachricht]" ) ),
		),
		'nobil-systemberechnung'  => array(
			'form'   => $quiz_tags,
			'mail'   => $quiz_mail,
			// confirmation for the customer, as the old quiz sent one (NEU – bitte prüfen)
			'mail_2' => array(
				'active'             => true,
				'subject'            => 'Ihre Anfrage bei Nobil Solar',
				'sender'             => $sender,
				'recipient'          => '[email]',
				'body'               => "Guten Tag [name],\n\nvielen Dank für Ihre Anfrage. Wir haben Ihre Angaben erhalten und melden uns in Kürze mit Ihrer individuellen Berechnung bei Ihnen.\n\nIhre Angaben im Überblick:\n\n[_nobil_quiz]\n\nFragen? Antworten Sie einfach auf diese E-Mail oder rufen Sie uns an.\n\n" . $sign,
				'additional_headers' => 'Reply-To: ' . $office,
				'attachments'        => '',
				'use_html'           => false,
				'exclude_blank'      => true,
			),
		),
	);

	foreach ( nobil_cf7_forms() as $slug => $title ) {
		$id = nobil_cf7_id( $slug );
		if ( $id && ! $update ) {
			continue;
		}
		$form = wpcf7_save_contact_form( array_merge( $forms[ $slug ], array(
			'id'                  => $id ? $id : -1,
			'title'               => $title,
			'locale'              => 'de_DE',
			'messages'            => $messages,
			'additional_settings' => '',
		) ) );
		if ( $form ) {
			wp_update_post( array( 'ID' => $form->id(), 'post_name' => $slug ) );
		}
	}
}

add_action( 'after_switch_theme', function () {
	nobil_cf7_sync();
} );
