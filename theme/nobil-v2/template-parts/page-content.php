<?php
/**
 * Main content of a page / service page: the section builder, or — for a page without sections — title + editor
 * content in the reading layout (same as index.php).
 */

defined( 'ABSPATH' ) || exit;

while ( have_posts() ) :
	the_post();
	if ( nobil_render_sections() ) {
		continue;
	}
	?>
		<article class="article legal">
			<div class="container">
				<header class="article-head">
					<h1 class="article-head__title"><?php the_title(); ?></h1>
				</header>
				<div class="prose article-body legal__body">
					<?php the_content(); ?>
				</div>
			</div>
		</article>
	<?php
endwhile;
