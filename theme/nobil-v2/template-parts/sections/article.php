<?php
/**
 * Textseite mit H1 — legal pages in the Ratgeber reading layout: Datenschutz with sticky table of contents + reading progress
 * (module article), Impressum as label → value blocks. Source: tools/proto/legal.mjs.
 */

defined( 'ABSPATH' ) || exit;

$s       = $args['s'];
$tag     = nobil_heading_tag();
$imprint = 'imprint' === $s['style'];
preg_match_all( '/<h2 id="([^"]+)"[^>]*>(.*?)<\/h2>/s', (string) $s['content'], $h2, PREG_SET_ORDER );
$toc     = $s['toc'] && ! $imprint ? array_map( function ( $h ) {
	return array( 'id' => $h[1], 'text' => preg_replace( '/^\d+\.\s*/', '', wp_strip_all_tags( $h[2] ) ) ); // the TOC numbers itself
}, $h2 ) : array();
$head    = '<header class="article-head">
			' . nobil_breadcrumb( $s['crumb'] ) . '
			' . ( $s['eyebrow'] ? '<p class="eyebrow">' . nobil_inline( $s['eyebrow'] ) . '</p>' : '' ) . '
			<' . $tag . ' class="article-head__title" id="hero-title">' . nobil_inline( $s['title'] ? $s['title'] : get_the_title() ) . '</' . $tag . '>
		</header>';
?>
<?php if ( $imprint ) : ?>
<article class="article legal legal--imprint" aria-labelledby="hero-title">
	<div class="container">
		<?php echo $head; ?>
		<div class="legal__grid">
			<?php echo wp_kses_post( $s['content'] ); ?>
		</div>
		<p class="legal__more"><a class="link-arrow" href="<?php echo esc_url( home_url( '/datenschutzerklarung/' ) ); ?>">Datenschutzerklärung <?php echo nobil_icon( 'arrow-right' ); ?></a></p>
	</div>
</article>
<?php else : ?>
<article class="article article--side legal" aria-labelledby="hero-title" data-module="article">
	<div class="read-progress" aria-hidden="true"><span></span></div>
	<div class="container">
		<?php echo $head; ?>
		<div class="article__grid">
			<aside class="article__aside">
			<?php echo $toc ? nobil_toc( $toc ) : ''; ?>
			</aside>
			<div class="article__main">
				<div class="prose article-body legal__body">
				<?php echo wp_kses_post( $s['content'] ); ?>
				</div>
			</div>
		</div>
	</div>
</article>
<?php endif; ?>
