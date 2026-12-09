<?php
/**
 * Kundenstimmen — „Kundenstory": one customer at a time, plays on by itself (5 s); videos load only on click
 * (module ytfacade, youtube-nocookie). Source: tools/proto/home.mjs kundenSection().
 * $args['first']: project shown first (Vor Ort on city pages).
 */

defined( 'ABSPATH' ) || exit;

$s     = $args['s'];
$first = 0;
foreach ( nobil_sections() as $row ) {
	if ( 'local' === $row['acf_fc_layout'] && $row['project'] ) {
		$first = (int) $row['project']; // city pages: the local customer first (local proof)
	}
}
$list  = nobil_customer_projects( $s['projects'] ? $s['projects'] : array(), $first );
if ( ! $list ) {
	return;
}
$count = count( $list );
?>
<section class="section" id="kunden" aria-labelledby="kunden-title" data-module="ytfacade">
	<div class="container story" data-module="switcher" data-autoplay="5000" data-swipe>
		<div class="section-head section-head--split">
			<h2 id="kunden-title"><?php echo nobil_inline( $s['title'] ? $s['title'] : 'Das sagen unsere Kunden' ); ?></h2>
			<p class="rating story__rating"><?php echo nobil_stars(); ?><b><?php echo esc_html( nobil_option( 'rating' ) ); ?></b> Bewertung bei Google</p>
		</div>
<?php foreach ( $list as $i => $p ) : ?>
		<article class="story__slide" data-panel="<?php echo esc_attr( $p['slug'] ); ?>" aria-label="Kundenstimme <?php echo ( $i + 1 ) . ' von ' . $count; ?>">
			<div class="story__media video" style="--ratio: 4 / 5">
				<a href="<?php echo esc_url( nobil_youtube_url( $p ) ); ?>" data-yt="<?php echo esc_attr( $p['youtube'] ); ?>" data-ratio="<?php echo $p['wide'] ? '16:9' : '9:16'; ?>" data-title="<?php echo esc_attr( 'Kundenvideo: ' . $p['name'] . ', ' . $p['place'] ); ?>">
					<?php echo wp_get_attachment_image( $p['poster'], 'medium_large', false, array( 'alt' => nobil_poster_alt( $p ), 'loading' => 'lazy', 'decoding' => 'async' ) ); ?>
					<span class="video__play"><span class="icon-btn icon-btn--accent"><?php echo nobil_icon( 'play' ); ?></span>Video ansehen<span class="visually-hidden">: <?php echo esc_html( $p['name'] . ', ' . $p['place'] ); ?></span></span>
				</a>
			</div>
			<div class="story__text">
				<span class="story__count" aria-hidden="true"><?php echo nobil_pad( $i + 1 ); ?> <span>/ <?php echo nobil_pad( $count ); ?></span></span>
				<blockquote class="story__quote<?php echo mb_strlen( $p['quote'] ) > 150 ? ' story__quote--long' : ''; ?>"><p>„<?php echo esc_html( $p['quote'] ); ?>“</p>
					<footer><strong><?php echo esc_html( $p['name'] ); ?></strong><span><?php echo esc_html( $p['place'] ); ?></span></footer></blockquote>
			</div>
		</article>
<?php endforeach; ?>
		<div class="story__nav">
			<ul class="story__tabs" aria-label="Kundenstimme wählen">
<?php foreach ( $list as $p ) : ?>
				<li><button type="button" data-switch="<?php echo esc_attr( $p['slug'] ); ?>"><span class="story__name"><?php echo esc_html( $p['name'] ); ?></span><span class="story__ort"><?php echo esc_html( $p['place'] ); ?></span></button></li>
<?php endforeach; ?>
			</ul>
			<div class="story__arrows"><button class="icon-btn" type="button" data-step="-1" aria-label="Vorherige Kundenstimme"><?php echo nobil_icon( 'arrow-left' ); ?></button><button class="icon-btn" type="button" data-step="1" aria-label="Nächste Kundenstimme"><?php echo nobil_icon( 'arrow-right' ); ?></button></div>
		</div>
		<div class="story__foot">
			<a class="link-plus" href="<?php echo esc_url( home_url( '/projects/' ) ); ?>">Mehr Kundenstimmen<span class="icon-btn icon-btn--accent icon-btn--s"><?php echo nobil_icon( 'plus' ); ?></span></a>
			<p class="video__note">Beim Abspielen wird das Video von YouTube geladen. <a class="link" href="<?php echo esc_url( home_url( '/datenschutzerklarung/' ) ); ?>">Datenschutz</a></p>
		</div>
	</div>
</section>
