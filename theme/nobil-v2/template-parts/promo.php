<?php
/**
 * Year-end promo window „In 7 Tagen zur fertigen Solaranlage" (tools/proto/promo.mjs → promoUI, user 2026-11-26/27).
 * Card, style „Bühne", product set Fronius. Module „promo" (src/js/modules/promo.js) decides when it opens; without JS it stays closed.
 * Only on PV-related pages (Home, Photovoltaik (+ München), Stromspeicher, Notstrom, Energiemanagement) and only until NOBIL_PROMO_UNTIL.
 * All copy NEU – bitte prüfen; the 7-day promise + footnote wait for the owners (docs/OPEN-QUESTIONS.md Q51).
 */

defined( 'ABSPATH' ) || exit;

// NOBIL_PROMO_UNTIL + nobil_promo_active(): functions.php (shared with the Home strip). The module checks the visitor's clock, PHP the server's.

/** The promo belongs to this page? Front page + the PV-related service pages (by slug). */
if ( ! function_exists( 'nobil_promo_here' ) ) :
function nobil_promo_here() {
	if ( ! nobil_promo_active() ) {
		return false;
	}
	if ( is_front_page() ) {
		return true;
	}
	$slugs = array( 'photovoltaik', 'photovoltaik-munchen', 'stromspeicher', 'notstrom', 'energiemanagement' );
	return is_singular() && in_array( get_post_field( 'post_name', get_queried_object_id() ), $slugs, true );
}
endif;

if ( ! nobil_promo_here() ) {
	return;
}

$nobil_phone = nobil_option( 'phone' );
$nobil_items = array(
	array( 'Viel Solarstrom auf wenig Dachfläche – auch bei Teilverschattung', 'AIKO Solarmodule' ),
	array( 'Solarstrom auch abends nutzen – Speicher inklusive', 'Fronius Reserva · 10 Jahre Garantie' ),
	array( 'Ihr Haus bleibt bei einem Stromausfall versorgt', 'Fronius GEN24 Plus · Backup Controller' ),
	array( 'Planung, Montage und Anmeldung beim Netzbetreiber aus einer Hand', 'Nobil Solar' ),
);
?>
	<dialog class="promo promo--card promo--stage" id="promo" aria-labelledby="promo-title" data-module="promo" data-look="card" data-style="stage" data-until="<?php echo esc_attr( NOBIL_PROMO_UNTIL ); ?>">
		<div class="promo__media"><?php
			echo nobil_picture( 'products/aiko-neostar-3s54', 330, 450, 'Solarmodul AIKO Neostar 3S+54' );
			echo nobil_picture( 'products/fronius-reserva-tight', 590, 1035, 'Fronius Reserva Batteriespeicher' );
			echo nobil_picture( 'products/fronius-gen24-tight', 600, 622, 'Fronius Hybrid-Wechselrichter GEN24 Plus' );
		?></div>
		<div class="promo__body">
			<p class="eyebrow">Noch vor Jahresende</p>
			<div class="promo__head">
				<p class="promo__num" aria-hidden="true">7<span class="promo__unit">Tage</span></p>
				<h2 class="promo__title" id="promo-title">In 7 Tagen zur fertigen Solaranlage<span aria-hidden="true">*</span></h2>
			</div>
			<div class="promo__days">
				<ol class="promo__bar" aria-label="7 Tage vom Vertrag bis zur fertigen Anlage"><?php for ( $nobil_d = 1; $nobil_d <= 7; $nobil_d++ ) : ?><li style="--i: <?php echo (int) $nobil_d; ?>"><span class="visually-hidden">Tag <?php echo (int) $nobil_d; ?></span></li><?php endfor; ?></ol>
				<p class="promo__ends" aria-hidden="true"><span>Tag 1 · Vertrag</span><span>Tag 7 · Fertig installiert</span></p>
			</div>
			<p class="promo__text">Solaranlage, Speicher und Notstrom als Komplettpaket – wir kümmern uns um alles, Sie genießen Ihren eigenen Strom.</p>
			<ul class="promo__list"><?php foreach ( $nobil_items as $nobil_item ) : ?><li><?php echo nobil_icon( 'check' ); ?><span><?php echo esc_html( $nobil_item[0] ); ?><small><?php echo esc_html( $nobil_item[1] ); ?></small></span></li><?php endforeach; ?></ul>
			<div class="promo__actions">
				<a class="btn" href="<?php echo esc_url( home_url( '/solaranlage-in-7-tagen/' ) ); ?>" data-promo-go>Zum Angebot<?php echo nobil_icon( 'arrow-right' ); ?></a>
				<p class="promo__call">oder direkt anrufen: <a href="<?php echo esc_url( nobil_tel_href( $nobil_phone ) ); ?>" data-promo-go><?php echo nobil_icon( 'phone' ); ?><?php echo esc_html( $nobil_phone ); ?></a></p>
			</div>
			<ul class="promo__trust" aria-label="Darauf können Sie sich verlassen">
				<li><?php echo nobil_icon( 'star' ); ?><strong><?php echo esc_html( nobil_option( 'rating' ) ); ?></strong> bei Google</li>
				<li><strong>Meisterbetrieb</strong></li>
				<li><strong>10–25 J.</strong> Garantie</li>
			</ul>
			<p class="promo__note">* Richtwert ab Vertragsabschluss – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort.</p>
		</div>
		<button class="icon-btn icon-btn--s promo__close" type="button" aria-label="Schließen" data-promo-close><?php echo nobil_icon( 'close' ); ?></button>
	</dialog>
