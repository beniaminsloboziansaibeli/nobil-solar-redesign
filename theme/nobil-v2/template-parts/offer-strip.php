<?php
/**
 * Home strip for the year-end offer (tools/proto/offer.mjs offerStrip): in the page flow under the hero — no overlay, nothing to
 * close. Printed by nobil_render_sections() after the hero_home row while nobil_promo_active() (until NOBIL_PROMO_UNTIL).
 * Copy NEU – bitte prüfen. Removed with the offer (SEO BACKLOG B-01).
 */

defined( 'ABSPATH' ) || exit;
?>
		<aside class="offer-strip" aria-label="Aktion">
			<div class="container offer-strip__inner">
				<p class="offer-strip__text"><span class="eyebrow">Noch vor Jahresende</span> <strong>In 7 Tagen zur fertigen Solaranlage*</strong> <span class="offer-strip__sub">Photovoltaik · Speicher · Notstrom</span></p>
				<a class="link-arrow" href="<?php echo esc_url( home_url( '/solaranlage-in-7-tagen/' ) ); ?>">Zum Angebot <?php echo nobil_icon( 'arrow-right' ); ?></a>
				<p class="offer-strip__note">* Richtwert ab Vertragsabschluss – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort.</p>
			</div>
		</aside>
