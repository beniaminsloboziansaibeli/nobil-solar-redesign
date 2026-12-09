<?php
// PHP 8.2 test (tools/qa/php82, task 5.x): the live plugin set (active_plugins of the live DB dump, 2026-10-27). CleanTalk and TelSender talk to third parties on their own
// (Telegram, cleantalk.org) — they are left out of web requests and load-tested via WP-CLI with the network cut (QA_ALL=1).
$GLOBALS['wp_filter']['option_active_plugins'][10][] = array(
	'function'      => function () {
		$live = array( 'advanced-custom-fields-pro/acf.php', 'advanced-google-recaptcha/advanced-google-recaptcha.php', 'classic-editor/classic-editor.php', 'click-to-chat-for-whatsapp/click-to-chat.php', 'contact-form-7-simple-recaptcha/contact-form-7-simple-recaptcha.php', 'contact-form-7/wp-contact-form-7.php', 'contact-form-cfdb7/contact-form-cfdb-7.php', 'cookieadmin/cookieadmin.php', 'google-site-kit/google-site-kit.php', 'headers-security-advanced-hsts-wp/headers-security-advanced-hsts-wp.php', 'permalink-manager/permalink-manager.php', 'redirection/redirection.php', 'updraftplus/updraftplus.php', 'webp-express/webp-express.php', 'widget-google-reviews/grw.php', 'wordpress-seo/wp-seo.php', 'wp-contact-form-7-spam-blocker/spam-protect-for-contact-form7.php', 'wpvivid-backuprestore/wpvivid-backuprestore.php' );
		if ( getenv( 'QA_ALL' ) ) {
			$live[] = 'cleantalk-spam-protect/cleantalk.php';
			$live[] = 'telsender/index.php';
		}
		return $live;
	},
	'accepted_args' => 1,
);
// Test process only: no „upgrade-insecure-requests" (local is http), and the corrected Permissions-Policy on request.
$GLOBALS['wp_filter']['pre_option_hsts_csp'][10][] = array( 'function' => function () { return "frame-ancestors 'self';"; }, 'accepted_args' => 1 );
if ( ! empty( $_SERVER['HTTP_X_QA_PP'] ) ) {
	$GLOBALS['wp_filter']['pre_option_hsts_pp'][10][] = array( 'function' => function () { return 'accelerometer=(), autoplay=(self "https://www.youtube-nocookie.com"), camera=(), cross-origin-isolated=(), display-capture=(self), encrypted-media=(self "https://www.youtube-nocookie.com"), fullscreen=*, geolocation=(self), gyroscope=(), keyboard-map=(), magnetometer=(), microphone=(), midi=(), payment=*, picture-in-picture=*, publickey-credentials-get=(), screen-wake-lock=(), sync-xhr=*, usb=(), xr-spatial-tracking=(), gamepad=(), serial=()'; }, 'accepted_args' => 1 );
}
