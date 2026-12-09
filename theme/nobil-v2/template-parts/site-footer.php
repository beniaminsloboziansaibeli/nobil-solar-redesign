<?php
/**
 * Dark footer (chosen 2026-10-07): CTA, brand + rating, two link columns, contact, memberships, legal + social.
 */

defined( 'ABSPATH' ) || exit;

$nobil_phone    = nobil_option( 'phone' );
$nobil_whatsapp = nobil_option( 'whatsapp' );
$nobil_email    = nobil_option( 'email' );
$nobil_home     = home_url( '/' );
$nobil_columns  = array(
	'footer_services' => array( 'f-leistungen', 'Leistungen' ),
	'footer_company'  => array( 'f-unternehmen', 'Unternehmen' ),
);
$nobil_social   = array(
	'Facebook'  => nobil_option( 'facebook' ),
	'Instagram' => nobil_option( 'instagram' ),
	'YouTube'   => nobil_option( 'youtube' ),
);
?>
	<footer class="site-footer on-dark" id="footer">
		<div class="container">
			<div class="site-footer__cta">
				<h2 class="text-h2">Lassen Sie sich kostenlos beraten.</h2>
				<div class="site-footer__cta-actions">
					<a class="btn" href="<?php echo esc_url( home_url( '/kontakt/' ) ); ?>">Kostenlose Beratung</a>
					<a class="link-arrow" href="<?php echo esc_url( nobil_tel_href( $nobil_phone ) ); ?>"><?php echo nobil_icon( 'phone' ); ?><?php echo esc_html( $nobil_phone ); ?></a>
				</div>
			</div>
			<div class="site-footer__grid">
				<div class="site-footer__brand">
					<a class="site-footer__logo" href="<?php echo esc_url( $nobil_home ); ?>" aria-label="Nobil Solar – zur Startseite">
						<img class="logo-ink" src="<?php echo esc_url( nobil_asset( 'brand/logo.svg' ) ); ?>" width="122" height="36" alt="">
						<img class="logo-on-dark" src="<?php echo esc_url( nobil_asset( 'brand/logo-on-dark.svg' ) ); ?>" width="122" height="36" alt="">
					</a>
					<p>Ganzheitliche Energielösungen aus einer Hand – aus Augsburg für Bayern und Baden-Württemberg.</p>
					<span class="rating"><span class="rating__stars" aria-hidden="true"><?php echo str_repeat( nobil_icon( 'star' ), 5 ); ?></span><b><?php echo esc_html( nobil_option( 'rating' ) ); ?></b> von 5 · Google</span>
				</div>
<?php foreach ( $nobil_columns as $nobil_location => $nobil_column ) : ?>
				<nav class="site-footer__col" aria-labelledby="<?php echo esc_attr( $nobil_column[0] ); ?>">
					<h3 id="<?php echo esc_attr( $nobil_column[0] ); ?>"><?php echo esc_html( $nobil_column[1] ); ?></h3>
					<ul>
	<?php foreach ( nobil_menu_links( $nobil_location ) as $nobil_link ) : ?>
						<li><a href="<?php echo esc_url( $nobil_link['url'] ); ?>"<?php echo nobil_current_attr( $nobil_link ); ?>><?php echo esc_html( $nobil_link['title'] ); ?></a></li>
	<?php endforeach; ?>
					</ul>
				</nav>
<?php endforeach; ?>
				<div class="site-footer__col">
					<h3>Kontakt</h3>
					<address>
						<p><?php echo esc_html( nobil_option( 'company' ) ); ?><br><?php echo esc_html( nobil_option( 'street' ) ); ?><br><?php echo esc_html( nobil_option( 'city' ) ); ?></p>
						<ul class="site-footer__contact">
							<li><a href="<?php echo esc_url( nobil_tel_href( $nobil_phone ) ); ?>"><?php echo nobil_icon( 'phone', 'icon--s' ); ?><?php echo esc_html( $nobil_phone ); ?></a></li>
							<li><a href="<?php echo esc_url( nobil_whatsapp_href( $nobil_whatsapp ) ); ?>"><?php echo nobil_icon( 'whatsapp', 'icon--s' ); ?><?php echo esc_html( $nobil_whatsapp ); ?></a></li>
							<li><a href="mailto:<?php echo esc_attr( $nobil_email ); ?>"><?php echo nobil_icon( 'mail', 'icon--s' ); ?><?php echo esc_html( $nobil_email ); ?></a></li>
							<li><?php echo nobil_icon( 'clock', 'icon--s' ); ?><?php echo esc_html( nobil_option( 'hours' ) ); ?></li>
						</ul>
					</address>
				</div>
			</div>
			<ul class="site-footer__trust" aria-label="Mitgliedschaften und Partner">
<?php foreach ( nobil_badges() as $nobil_badge ) : ?>
				<li><?php echo $nobil_badge['html']; ?></li>
<?php endforeach; ?>
			</ul>
			<div class="site-footer__bottom">
				<p>© <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( nobil_option( 'company' ) ); ?></p>
				<ul>
<?php foreach ( nobil_menu_links( 'legal' ) as $nobil_link ) : ?>
					<li><a href="<?php echo esc_url( $nobil_link['url'] ); ?>"<?php echo nobil_current_attr( $nobil_link ); ?>><?php echo esc_html( $nobil_link['title'] ); ?></a></li>
<?php endforeach; ?>
					<li><button type="button" class="site-footer__consent">Cookie-Einstellungen</button></li>
				</ul>
				<ul aria-label="Social Media">
<?php foreach ( array_filter( $nobil_social ) as $nobil_name => $nobil_url ) : ?>
					<li><a href="<?php echo esc_url( $nobil_url ); ?>" rel="noopener"><?php echo esc_html( $nobil_name ); ?></a></li>
<?php endforeach; ?>
				</ul>
			</div>
		</div>
	</footer>
