<?php
/**
 * Closing request block — ✓ user 2026-11-19 B „Kontakt links“: text + the contact ways (large, tappable) + hours or address
 * left, the card right holds only the form (title = panel_title). Used by the contact_closing layout, single projects and
 * Ratgeber articles. Source: tools/proto/home.mjs requestBlock() (projects.mjs closing(), about.mjs kontakt, blog.mjs closing()).
 * $args: title, text, address (bool — the address carries the hours, so the hours line is dropped), link ([url, title]),
 * panel_title, panel_text (no longer shown: the text on the left says it).
 */

defined( 'ABSPATH' ) || exit;

$a        = wp_parse_args( $args, array( 'title' => '', 'text' => '', 'address' => false, 'link' => null, 'panel_title' => '', 'panel_text' => '' ) );
$phone    = nobil_option( 'phone' );
$whatsapp = nobil_option( 'whatsapp' );
$email    = nobil_option( 'email' );
$ways     = array(
	array( 'Telefon', $phone, nobil_tel_href( $phone ), 'phone', false ),
	array( 'WhatsApp', $whatsapp, nobil_whatsapp_href( $whatsapp ), 'whatsapp', true ),
	array( 'E-Mail', $email, 'mailto:' . $email, 'mail', false ),
);
?>
<section class="section section--end closing" id="anfrage" aria-labelledby="anfrage-title">
	<div class="container closing__grid">
		<div class="closing__intro">
			<h2 id="anfrage-title"><?php echo nobil_inline( $a['title'] ); ?></h2>
			<p><?php echo nobil_inline( $a['text'] ); ?></p>
			<ul class="closing__ways">
<?php foreach ( $ways as $w ) : ?>
				<li><a href="<?php echo esc_url( $w[2] ); ?>"<?php echo $w[4] ? ' rel="noopener"' : ''; ?>><?php echo nobil_icon( $w[3] ); ?><span><small><?php echo esc_html( $w[0] ); ?></small><?php echo esc_html( $w[1] ); ?></span></a></li>
<?php endforeach; ?>
			</ul>
<?php if ( $a['address'] ) : ?>
			<address class="about-contact__address">
				<span class="about-contact__meta">Unser Standort</span>
				<strong>Nobil Solar · Augsburg</strong>
				<?php echo esc_html( nobil_option( 'street' ) . ', ' . nobil_option( 'city' ) ); ?><br><?php echo esc_html( nobil_option( 'hours' ) ); ?>
				<a class="link-arrow" href="<?php echo esc_url( nobil_option( 'maps_url' ) ); ?>" rel="noopener">Route planen <?php echo nobil_icon( 'arrow-right' ); ?></a>
			</address>
<?php else : ?>
			<p class="closing__hours"><?php echo esc_html( nobil_hours_text() ); ?></p>
<?php endif; ?>
<?php if ( $a['link'] ) : ?>
			<a class="link-arrow" href="<?php echo esc_url( $a['link'][0] ); ?>"><?php echo esc_html( $a['link'][1] ); ?> <?php echo nobil_icon( 'arrow-right' ); ?></a>
<?php endif; ?>
		</div>
		<div class="closing__card contact-panel" id="kontakt" aria-labelledby="kontakt-title">
			<h3 id="kontakt-title" class="closing__card-title"><?php echo nobil_inline( $a['panel_title'] ? $a['panel_title'] : 'Kostenlose Beratung' ); ?></h3>
			<?php get_template_part( 'template-parts/contact-form' ); ?>
		</div>
	</div>
</section>
