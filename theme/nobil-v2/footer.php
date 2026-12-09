<?php
/**
 * Closes <main>, prints footer + consent banner (every page), then wp_footer().
 */

defined( 'ABSPATH' ) || exit;
?>
	</main>

<?php
get_template_part( 'template-parts/site-footer' );
get_template_part( 'template-parts/consent' );
get_template_part( 'template-parts/promo' ); // year-end promo window (PV-related pages only, until 31.12.)
wp_footer();
?>
</body>
</html>
