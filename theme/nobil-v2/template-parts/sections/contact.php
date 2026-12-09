<?php
/**
 * Kontakt — C „Dunkel + Panel" (✓ user 2026-10-12): ways + hours on a dark band, the form panel beside it; below the
 * location with our own dot map (no Google embed — DSGVO; „Route planen" opens Google Maps on click).
 * Source: tools/proto/contact.mjs (KONTAKT_VARIANTS.c + standorte).
 */

defined( 'ABSPATH' ) || exit;

$s        = $args['s'];
$tag      = nobil_heading_tag();
$phone    = nobil_option( 'phone' );
$whatsapp = nobil_option( 'whatsapp' );
$email    = nobil_option( 'email' );
$ways     = array(
	array( nobil_tel_href( $phone ), 'phone', 'Telefon', $phone, '' ),
	array( nobil_whatsapp_href( $whatsapp ), 'whatsapp', 'WhatsApp', $whatsapp, ' rel="noopener"' ),
	array( 'mailto:' . $email, 'mail', 'E-Mail', $email, '' ),
);
$hours    = nobil_option( 'hours_long' ) ? nobil_option( 'hours_long' ) : nobil_option( 'hours' );
$map      = nobil_map();
list( $hx, $hy ) = nobil_map_hq();
$hq       = 'left:' . nobil_map_pct( $hx, $map['W'] ) . ';top:' . nobil_map_pct( $hy, $map['H'] );
?>
<section class="contact-top contact-top--c" aria-labelledby="hero-title">
	<div class="container contact-c__grid">
		<div class="contact-top__text contact-c__band on-dark">
			<?php echo nobil_breadcrumb( $s['crumb'] ); ?>
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<<?php echo $tag; ?> class="contact-top__title" id="hero-title"><?php echo nobil_inline( $s['title'] ? $s['title'] : get_the_title() ); ?></<?php echo $tag; ?>>
<?php if ( $s['lead'] ) : ?>
			<p class="contact-top__lead"><?php echo nobil_inline( $s['lead'] ); ?></p>
<?php endif; ?>
			<ul class="contact-ways" aria-label="So erreichen Sie uns">
<?php foreach ( $ways as $way ) : ?>
				<li><a class="contact-ways__row" href="<?php echo esc_url( $way[0] ); ?>"<?php echo $way[4]; ?>><span class="contact-ways__label"><?php echo nobil_icon( $way[1] ) . $way[2]; ?></span><span class="contact-ways__value"><?php echo esc_html( $way[3] ); ?></span></a></li>
<?php endforeach; ?>
			</ul>
			<p class="contact-top__hours"><?php echo nobil_icon( 'clock' ) . esc_html( $hours ); ?></p>
		</div>
		<div class="contact-top__form contact-panel contact-c__panel" id="kontakt">
			<h2 id="form-title"><?php echo nobil_inline( $s['panel_title'] ? $s['panel_title'] : 'Wir freuen uns auf Ihre Nachricht' ); ?></h2>
<?php if ( $s['panel_text'] ) : ?>
			<p><?php echo nobil_inline( $s['panel_text'] ); ?></p>
<?php endif; ?>
			<?php get_template_part( 'template-parts/contact-form', null, array( 'message' => true ) ); ?>
		</div>
	</div>
</section>
<?php if ( $s['map'] ) : ?>
<section class="section section--end" id="standorte" aria-labelledby="standorte-title">
	<div class="container split split--text-media standorte">
		<div class="standorte__text">
			<h2 id="standorte-title"><?php echo nobil_inline( $s['map_title'] ); ?></h2>
	<?php if ( $s['map_text'] ) : ?>
			<p><?php echo nobil_inline( $s['map_text'] ); ?></p>
	<?php endif; ?>
			<address class="standorte__address">
				<strong><?php echo esc_html( nobil_option( 'company' ) ); ?> – Augsburg</strong>
				<?php echo esc_html( nobil_option( 'street' ) ); ?><br><?php echo esc_html( nobil_option( 'city' ) ); ?>
				<a class="link-arrow" href="<?php echo esc_url( nobil_option( 'maps_url' ) ); ?>" rel="noopener">Route planen <?php echo nobil_icon( 'arrow-right' ); ?></a>
			</address>
			<p class="standorte__note">„Route planen“ öffnet Google Maps.</p>
		</div>
		<div class="region-map">
			<div class="region-map__stage" style="--mw:<?php echo $map['W']; ?>;--mh:<?php echo $map['H']; ?>;--hqx:<?php echo nobil_map_pct( $hx, $map['W'] ); ?>;--hqy:<?php echo nobil_map_pct( $hy, $map['H'] ); ?>">
				<?php echo str_replace( 'class="rg-map__dots"', 'class="region-map__dots"', nobil_art( 'map-dots.html', array( 'extra' => '' ) ) ); ?>
				<span class="region-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>
				<span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
				<span class="region-map__hq" style="<?php echo $hq; ?>" role="img" aria-label="Unser Standort: Augsburg"><span class="region-map__label" aria-hidden="true">Augsburg</span></span>
			</div>
		</div>
	</div>
</section>
<?php endif; ?>
