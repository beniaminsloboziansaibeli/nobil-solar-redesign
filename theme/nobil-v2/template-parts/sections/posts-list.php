<?php
/**
 * Ratgeber list — C „Zahlen" (✓ user 2026-10-12): a dark stage of giant numbers, the one in the middle of the screen lights
 * up and fills the sticky panel (module numstage). No JS: a plain list. Source: tools/proto/blog.mjs listStage().
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$tag   = nobil_heading_tag();
$posts = nobil_posts( true );
$n     = count( $posts );
$lead  = $s['lead'] ? str_replace( '{n}', (string) $n, $s['lead'] ) : '';
?>
<section class="blog-stage on-dark" aria-labelledby="hero-title" data-module="numstage">
	<div class="container">
		<div class="blog-head blog-stage__head">
			<?php echo nobil_breadcrumb( $s['crumb'] ); ?>
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<<?php echo $tag; ?> class="blog-head__title" id="hero-title"><?php echo nobil_inline( $s['title'] ? $s['title'] : get_the_title() ); ?></<?php echo $tag; ?>>
<?php if ( $lead ) : ?>
			<p class="blog-head__lead"><?php echo nobil_inline( $lead ); ?></p>
<?php endif; ?>
		</div>
		<div class="numstage">
			<ol class="numstage__list">
<?php foreach ( $posts as $i => $p ) : ?>
				<li class="numstage__item"<?php echo 0 === $i ? ' data-active' : ''; ?>>
					<a class="numstage__link" href="<?php echo esc_url( $p['url'] ); ?>">
						<?php echo nobil_key_number( $p['key'], 'numstage__num' ); ?>
						<span class="numstage__label"><?php echo esc_html( $p['key']['label'] ); ?></span>
						<span class="numstage__title"><?php echo esc_html( $p['title'] ); ?></span>
					</a>
					<p class="numstage__teaser"><?php echo esc_html( $p['teaser'] ); ?></p>
					<p class="numstage__meta"><span class="blog-meta__cat"><?php echo esc_html( $p['category'] ); ?></span><?php echo $p['minutes']; ?> Min. Lesezeit</p>
				</li>
<?php endforeach; ?>
			</ol>
<?php if ( $posts ) : ?>
			<div class="numstage__panel" aria-hidden="true">
				<span class="numstage__sun"></span>
				<p class="numstage__meta" data-panel-meta><span class="blog-meta__cat"><?php echo esc_html( $posts[0]['category'] ); ?></span><?php echo $posts[0]['minutes']; ?> Min. Lesezeit</p>
				<p class="numstage__panel-title" data-panel-title><?php echo esc_html( $posts[0]['title'] ); ?></p>
				<p class="numstage__panel-text" data-panel-text><?php echo esc_html( $posts[0]['teaser'] ); ?></p>
				<span class="blog-lead__more">Artikel lesen <span class="icon-btn icon-btn--accent icon-btn--s"><?php echo nobil_icon( 'arrow-right' ); ?></span></span>
			</div>
<?php endif; ?>
		</div>
	</div>
</section>
