<?php
/**
 * Fallback for every URL until the real templates exist (task 4.4): title + editor content in the reading layout
 * of the legal pages (prototype/datenschutzerklarung.html, without the table of contents).
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
		<article class="article legal">
			<div class="container">
<?php if ( have_posts() ) : ?>
	<?php while ( have_posts() ) : the_post(); ?>
				<header class="article-head">
					<h1 class="article-head__title"><?php the_title(); ?></h1>
				</header>
				<div class="prose article-body legal__body">
					<?php the_content(); ?>
				</div>
	<?php endwhile; ?>
<?php else : ?>
				<header class="article-head">
					<h1 class="article-head__title">Seite nicht gefunden</h1>
				</header>
				<div class="prose article-body legal__body">
					<p><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Zur Startseite</a></p>
				</div>
<?php endif; ?>
			</div>
		</article>
<?php
get_footer();
