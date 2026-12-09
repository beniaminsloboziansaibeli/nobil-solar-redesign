<?php
/**
 * Ratgeber article — C „Bühne" (✓ user 2026-10-12): dark head with the article's key figure, sticky chapter bar (current
 * section, the sun riding along the progress, „Inhalt" opens the TOC), one reading column; then more articles + request.
 * Source: tools/proto/blog.mjs articleStage(), related(), closing().
 */

defined( 'ABSPATH' ) || exit;

get_header();
the_post();

$p     = nobil_post_data( get_the_ID() );
$share = rawurlencode( $p['url'] );
$all   = nobil_posts( true );
$more  = array_slice( array_merge(
	array_filter( $all, function ( $o ) use ( $p ) {
		return $o['id'] !== $p['id'] && $o['category'] === $p['category'];
	} ),
	array_filter( $all, function ( $o ) use ( $p ) {
		return $o['category'] !== $p['category'];
	} )
), 0, 3 );
$meta = '<time datetime="' . esc_attr( $p['date'] ) . '">' . esc_html( $p['datetext'] ) . '</time> · ' . $p['minutes'] . ' Min. Lesezeit';
?>
<article class="article article--stage" aria-labelledby="hero-title" data-module="article">
	<header class="stage-head on-dark">
		<div class="container stage-head__grid">
			<div class="stage-head__text">
				<nav class="breadcrumb" aria-label="Brotkrümelnavigation">
					<ol><li><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Startseite</a></li><li><a href="<?php echo esc_url( home_url( '/blog/' ) ); ?>">Ratgeber</a></li><li><a href="<?php echo esc_url( $p['url'] ); ?>" aria-current="page"><?php echo esc_html( $p['category'] ); ?></a></li></ol>
				</nav>
				<p class="eyebrow"><a class="link" href="<?php echo esc_url( $p['cat_url'] ); ?>"><?php echo esc_html( $p['category'] ); ?></a></p>
				<h1 class="stage-head__title" id="hero-title"><?php echo esc_html( $p['title'] ); ?></h1>
				<p class="blog-meta"><span>Nobil Solar</span><?php echo $meta; ?></p>
			</div>
<?php if ( ! empty( $p['key']['num'] ) || '0' === (string) ( isset( $p['key']['num'] ) ? $p['key']['num'] : '' ) ) : ?>
			<p class="stage-head__key" data-key><?php echo nobil_key_number( $p['key'], 'stage-head__num' ); ?><span class="stage-head__label"><?php echo esc_html( $p['key']['label'] ); ?></span></p>
<?php endif; ?>
		</div>
	</header>
	<div class="chapter-bar">
		<div class="container chapter-bar__inner">
			<p class="chapter-bar__now" aria-hidden="true"><span class="chapter-bar__n" data-chapter-n>01 / <?php echo nobil_pad( count( $p['toc'] ) ); ?></span><span class="chapter-bar__title" data-chapter-title><?php echo esc_html( $p['toc'] ? $p['toc'][0]['text'] : '' ); ?></span></p>
			<?php echo nobil_toc( $p['toc'], 'toc toc--bar' ); ?>
		</div>
		<div class="chapter-bar__track" aria-hidden="true"><span class="chapter-bar__fill"></span><span class="chapter-bar__sun-rail"><span class="chapter-bar__sun"></span></span></div>
	</div>
	<div class="container article__col">
		<div class="prose article-body">
<?php if ( $p['lead'] ) : ?>
			<p class="article-lead"><?php echo esc_html( $p['lead'] ); ?></p>
<?php endif; ?>
			<?php the_content(); ?>
		</div>
		<p class="article-share">Teilen:
			<a class="link" href="https://wa.me/?text=<?php echo rawurlencode( $p['title'] ) . '%20' . $share; ?>" rel="noopener">WhatsApp</a>
			<a class="link" href="https://www.facebook.com/sharer/sharer.php?u=<?php echo $share; ?>" rel="noopener">Facebook</a>
			<a class="link" href="https://www.linkedin.com/sharing/share-offsite/?url=<?php echo $share; ?>" rel="noopener">LinkedIn</a>
		</p>
	</div>
</article>

<?php if ( $more ) : ?>
<section class="section" aria-labelledby="mehr-title">
	<div class="container">
		<div class="section-head section-head--split">
			<h2 id="mehr-title">Weitere Artikel</h2>
			<a class="link-arrow" href="<?php echo esc_url( home_url( '/blog/' ) ); ?>">Alle Artikel <?php echo nobil_icon( 'arrow-right' ); ?></a>
		</div>
		<ol class="blog-rows blog-rows--compact">
	<?php foreach ( $more as $o ) : ?>
			<li class="blog-row">
				<p class="blog-row__meta"><span class="blog-meta__cat"><?php echo esc_html( $o['category'] ); ?></span><time datetime="<?php echo esc_attr( $o['date'] ); ?>"><?php echo esc_html( $o['datetext'] ); ?></time></p>
				<h3 class="blog-row__title"><a class="card__link" href="<?php echo esc_url( $o['url'] ); ?>"><?php echo esc_html( $o['title'] ); ?></a></h3>
				<span class="blog-row__time"><?php echo $o['minutes']; ?> Min. <?php echo nobil_icon( 'arrow-right' ); ?></span>
			</li>
	<?php endforeach; ?>
		</ol>
	</div>
</section>
<?php endif; ?>

<?php
get_template_part( 'template-parts/request', null, array(
	'title'       => 'Persönliche Beratung statt Faustregel',
	'text'        => 'Jedes Haus ist anders. Wir rechnen Ihr Projekt mit Ihren echten Zahlen durch – kostenlos und unverbindlich.',
	'link'        => array( $p['cat_url'], 'Mehr zu ' . $p['category'] ),
	'panel_title' => 'Kostenlose Beratung',
	'panel_text'  => 'Wir melden uns schnell bei Ihnen.',
) );
get_footer();
