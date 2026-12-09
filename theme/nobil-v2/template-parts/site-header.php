<?php
/**
 * Skip link, header bar with the „Leistungen" mega panel, mobile drawer (prototype/header.html, task 2.3).
 * Overlay header (transparent over a hero film) only where a template asks for it: add_filter( 'nobil_header_overlay', '__return_true' ).
 */

defined( 'ABSPATH' ) || exit;

$nobil_phone   = nobil_option( 'phone' );
$nobil_overlay = apply_filters( 'nobil_header_overlay', false );
$nobil_pages   = nobil_menu_links( 'primary' );
$nobil_home    = home_url( '/' );
?>
<a class="skip-link" href="#main">Zum Inhalt springen</a>

	<header class="site-header<?php echo $nobil_overlay ? ' site-header--overlay' : ''; ?>" data-site-header>
		<div class="site-header__bar">
			<a class="site-header__logo" href="<?php echo esc_url( $nobil_home ); ?>" aria-label="Nobil Solar – zur Startseite">
				<img class="logo-ink" src="<?php echo esc_url( nobil_asset( 'brand/logo.svg' ) ); ?>" width="122" height="36" alt="">
				<img class="logo-on-dark" src="<?php echo esc_url( nobil_asset( 'brand/logo-on-dark.svg' ) ); ?>" width="122" height="36" alt="">
			</a>

			<nav class="site-nav" aria-label="Hauptnavigation">
				<ul class="site-nav__list">
					<li class="site-nav__item site-nav__item--mega">
						<button class="site-nav__link" type="button" aria-expanded="false" aria-controls="mega-leistungen" data-mega-toggle>Leistungen <?php echo nobil_icon( 'chevron-down', 'icon--s' ); ?></button>
						<div class="mega" id="mega-leistungen" data-mega>
							<div class="mega__inner">
								<ul class="mega__list">
<?php foreach ( nobil_services() as $nobil_service ) : ?>
									<li><a class="mega__item" href="<?php echo esc_url( home_url( $nobil_service['path'] ) ); ?>">
										<span class="mega__img"><?php echo nobil_service_image( $nobil_service ); ?></span>
										<span class="mega__text"><span class="mega__title"><?php echo esc_html( $nobil_service['title'] ); ?></span><span class="mega__kpi"><?php echo esc_html( $nobil_service['kpi'] ); ?></span></span>
									</a></li>
<?php endforeach; ?>
								</ul>
								<aside class="mega__aside" aria-label="Weitere Wege">
									<p class="eyebrow">In Ihrer Nähe</p>
									<ul class="mega__links">
										<li><a class="link" href="<?php echo esc_url( home_url( '/photovoltaik-munchen/' ) ); ?>">Photovoltaik München</a></li>
										<li><a class="link" href="<?php echo esc_url( home_url( '/muenchen-waermepumpen/' ) ); ?>">Wärmepumpe München</a></li>
									</ul>
									<p class="mega__note">Unsicher, was zu Ihrem Haus passt?</p>
									<a class="link-arrow" href="<?php echo esc_url( home_url( '/quiz/' ) ); ?>">Systemberechnung <?php echo nobil_icon( 'arrow-right' ); ?></a>
								</aside>
							</div>
						</div>
					</li>
<?php foreach ( $nobil_pages as $nobil_link ) : ?>
					<li class="site-nav__item"><a class="site-nav__link" href="<?php echo esc_url( $nobil_link['url'] ); ?>"<?php echo nobil_current_attr( $nobil_link ); ?>><?php echo esc_html( $nobil_link['title'] ); ?></a></li>
<?php endforeach; ?>
				</ul>
			</nav>

			<div class="site-header__actions">
				<a class="site-header__phone" href="<?php echo esc_url( nobil_tel_href( $nobil_phone ) ); ?>"><?php echo nobil_icon( 'phone' ); ?><span class="site-header__phone-number"><?php echo esc_html( $nobil_phone ); ?></span><span class="visually-hidden"> – anrufen</span></a>
				<a class="btn btn--s site-header__cta" href="<?php echo esc_url( home_url( '/kontakt/' ) ); ?>">Kostenlose Beratung</a>
				<a class="site-header__menu icon-btn" href="#footer" data-drawer-open aria-label="Menü öffnen"><?php echo nobil_icon( 'menu' ); ?></a>
			</div>
		</div>
	</header>

	<?php
	// Mobile menu = variant E (user 2026-11-19): narrow panel, names only, every page; phone + WhatsApp next to „schließen".
	// Pages = primary menu + Systemberechnung (before „Kontakt" when the menu has it, otherwise at the end).
	$nobil_quiz    = array( 'title' => 'Systemberechnung', 'url' => home_url( '/quiz/' ) );
	$nobil_mpages  = array();
	$nobil_quiz_in = false;
	foreach ( $nobil_pages as $nobil_link ) {
		if ( ! $nobil_quiz_in && false !== strpos( $nobil_link['url'], '/kontakt' ) ) {
			$nobil_mpages[] = $nobil_quiz;
			$nobil_quiz_in = true;
		}
		$nobil_mpages[] = $nobil_link;
	}
	if ( ! $nobil_quiz_in ) {
		$nobil_mpages[] = $nobil_quiz;
	}
	?>
	<dialog class="drawer" id="drawer" aria-label="Menü" data-drawer>
		<div class="drawer__head">
			<a class="site-header__logo" href="<?php echo esc_url( $nobil_home ); ?>" aria-label="Nobil Solar – zur Startseite"><img src="<?php echo esc_url( nobil_asset( 'brand/logo.svg' ) ); ?>" width="122" height="36" alt=""></a>
			<div class="mnav-a__quick">
				<a class="icon-btn" href="<?php echo esc_url( nobil_tel_href( $nobil_phone ) ); ?>" aria-label="<?php echo esc_attr( 'Anrufen: ' . $nobil_phone ); ?>"><?php echo nobil_icon( 'phone' ); ?></a>
				<a class="icon-btn mnav-a__wa" href="<?php echo esc_url( nobil_whatsapp_href( nobil_option( 'whatsapp' ) ) ); ?>" aria-label="<?php echo esc_attr( 'WhatsApp: ' . nobil_option( 'whatsapp' ) ); ?>"><?php echo nobil_icon( 'whatsapp' ); ?></a>
			</div>
			<button class="icon-btn" type="button" aria-label="Menü schließen" data-drawer-close autofocus><?php echo nobil_icon( 'close' ); ?></button>
		</div>
		<nav class="drawer__body mnav-a" aria-label="Hauptnavigation mobil" data-lenis-prevent>
			<p class="eyebrow eyebrow--plain">Leistungen</p>
			<ul class="link-rows">
<?php foreach ( nobil_services() as $nobil_service ) : ?>
				<li><a class="link-row" href="<?php echo esc_url( home_url( $nobil_service['path'] ) ); ?>"><span><span class="link-row__title"><?php echo esc_html( $nobil_service['title'] ); ?></span></span><?php echo nobil_icon( 'arrow-right' ); ?></a></li>
<?php endforeach; ?>
			</ul>
			<ul class="mnav-a__near">
				<li><a href="<?php echo esc_url( home_url( '/photovoltaik-munchen/' ) ); ?>"><?php echo nobil_icon( 'map-pin', 'icon--s' ); ?>Photovoltaik München</a></li>
				<li><a href="<?php echo esc_url( home_url( '/muenchen-waermepumpen/' ) ); ?>"><?php echo nobil_icon( 'map-pin', 'icon--s' ); ?>Wärmepumpe München</a></li>
			</ul>
			<ul class="mnav-a__pages">
<?php foreach ( $nobil_mpages as $nobil_link ) : ?>
				<li><a href="<?php echo esc_url( $nobil_link['url'] ); ?>"<?php echo nobil_current_attr( $nobil_link ); ?>><?php echo esc_html( $nobil_link['title'] ); ?></a></li>
<?php endforeach; ?>
			</ul>
		</nav>
		<div class="drawer__foot mnav-a__foot">
			<a class="btn" href="<?php echo esc_url( home_url( '/kontakt/' ) ); ?>">Kostenlose Beratung</a>
			<p class="mnav__legal">
<?php foreach ( nobil_menu_links( 'legal' ) as $nobil_link ) : ?>
				<a href="<?php echo esc_url( $nobil_link['url'] ); ?>"><?php echo esc_html( $nobil_link['title'] ); ?></a>
<?php endforeach; ?>
			</p>
		</div>
	</dialog>
