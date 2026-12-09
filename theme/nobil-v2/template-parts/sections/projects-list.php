<?php
/**
 * Projekte — top (breadcrumb, H1, rating, the map with one pin per project = the page's wow; B „Dunkel" ✓) + all projects
 * (B „Reihen" ✓: video, quote, data, link; A „Raster": cards). Source: tools/proto/projects.mjs topDark()/listRows()/listGrid().
 */

defined( 'ABSPATH' ) || exit;

$s        = $args['s'];
$tag      = nobil_heading_tag();
$projects = nobil_customer_projects();
$count    = count( $projects );
$map      = nobil_map();
list( $hx, $hy ) = nobil_map_hq();
$on_map   = array();
$extra    = '';
$f        = function ( $v ) {
	return number_format( $v, 1, '.', '' );
};
foreach ( $projects as $p ) {
	if ( $p['on_map'] && $p['lat'] && $p['lon'] ) {
		list( $p['x'], $p['y'] ) = nobil_map_point( $p['lon'], $p['lat'] );
		$on_map[] = $p;
		if ( $p['dx'] || $p['dy'] ) {
			$extra .= "\n\t\t\t\t" . '<path class="lead" d="M' . $f( $p['x'] ) . ' ' . $f( $p['y'] ) . 'L' . $f( $p['x'] + $p['dx'] ) . ' ' . $f( $p['y'] + $p['dy'] ) . '"/><circle class="spot" cx="' . $f( $p['x'] ) . '" cy="' . $f( $p['y'] ) . '" r="5"/>';
		}
	}
}
$dark = 'light' !== $s['top'];
?>
<section class="proj-top<?php echo $dark ? ' proj-top--dark section--dark' : ''; ?>" aria-labelledby="hero-title">
	<div class="container split split--text-media region" data-module="switcher">
		<div class="region__text proj-top__text">
			<?php echo nobil_breadcrumb( $s['crumb'] ); ?>
<?php if ( $s['eyebrow'] ) : ?>
			<p class="eyebrow"><?php echo nobil_inline( $s['eyebrow'] ); ?></p>
<?php endif; ?>
			<<?php echo $tag; ?> class="proj-top__title" id="hero-title"><?php echo nobil_inline( $s['title'] ? $s['title'] : get_the_title() ); ?></<?php echo $tag; ?>>
<?php if ( $s['lead'] ) : ?>
			<p class="proj-top__lead"><?php echo nobil_inline( $s['lead'] ); ?></p>
<?php endif; ?>
			<ul class="proj-top__facts">
				<li><span class="rating"><?php echo nobil_stars(); ?><b><?php echo esc_html( nobil_option( 'rating' ) ); ?></b></span> Bewertung bei Google</li>
			</ul>
			<p class="proj-top__hint"><?php echo nobil_icon( 'plus' ); ?><span>Wählen Sie einen Ort auf der Karte.</span></p>
		</div>
		<div class="region-map proj-map">
			<div class="region-map__stage" style="--mw:<?php echo $map['W']; ?>;--mh:<?php echo $map['H']; ?>;--hqx:<?php echo nobil_map_pct( $hx, $map['W'] ); ?>;--hqy:<?php echo nobil_map_pct( $hy, $map['H'] ); ?>">
				<?php echo str_replace( 'class="rg-map__dots"', 'class="region-map__dots"', nobil_art( 'map-dots.html', array( 'extra' => $extra ) ) ); ?>
				<span class="region-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>
				<span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
				<span class="region-map__hq" style="left:<?php echo nobil_map_pct( $hx, $map['W'] ); ?>;top:<?php echo nobil_map_pct( $hy, $map['H'] ); ?>" role="img" aria-label="Unser Standort: Augsburg"><span class="region-map__label" aria-hidden="true">Augsburg</span></span>
<?php foreach ( $on_map as $p ) : ?>
				<button class="region-map__pin icon-btn icon-btn--accent icon-btn--s" type="button" data-switch="<?php echo esc_attr( $p['slug'] ); ?>" style="left:<?php echo nobil_map_pct( $p['x'] + $p['dx'], $map['W'] ); ?>;top:<?php echo nobil_map_pct( $p['y'] + $p['dy'], $map['H'] ); ?>" aria-label="Projekt in <?php echo esc_attr( $p['place'] ); ?>"><?php echo nobil_icon( 'plus' ); ?></button>
<?php endforeach; ?>
			</div>
<?php foreach ( $on_map as $p ) : ?>
			<div class="region-card" data-panel="<?php echo esc_attr( $p['slug'] ); ?>">
				<?php echo wp_get_attachment_image( $p['poster'], 'medium_large', false, array( 'alt' => nobil_poster_alt( $p ), 'loading' => 'lazy', 'decoding' => 'async' ) ); ?>
				<span class="region-card__meta">Projekt in <?php echo esc_html( $p['place'] ); ?></span>
				<p class="region-card__quote">„<?php echo esc_html( nobil_first_sentence( $p['quote'] ) ); ?>“</p>
				<p class="region-card__name"><?php echo esc_html( $p['who'] ); ?></p>
				<a class="link-arrow" href="<?php echo esc_url( $p['url'] ); ?>">Projekt ansehen<span class="visually-hidden">: <?php echo esc_html( $p['place'] ); ?></span> <?php echo nobil_icon( 'arrow-right' ); ?></a>
			</div>
<?php endforeach; ?>
		</div>
	</div>
</section>

<?php if ( 'grid' === $s['style'] ) : ?>
<section class="section" id="alle-projekte" aria-labelledby="alle-title">
	<div class="container">
		<div class="section-head section-head--split">
			<h2 id="alle-title">Alle Projekte</h2>
			<p><?php echo $count; ?> Kundenprojekte mit Video – jedes mit Steckbrief und Kundenstimme.</p>
		</div>
		<ul class="cards proj-grid">
	<?php foreach ( $projects as $p ) : ?>
		<?php echo nobil_project_card( $p ); ?>
	<?php endforeach; ?>
		</ul>
	</div>
</section>
<?php else : ?>
<section class="section" id="alle-projekte" aria-labelledby="alle-title" data-module="ytfacade">
	<div class="container">
		<div class="section-head section-head--split">
			<h2 id="alle-title">Alle Projekte</h2>
			<?php echo nobil_yt_note(); ?>
		</div>
		<ol class="proj-rows">
	<?php foreach ( $projects as $i => $p ) : ?>
			<li class="proj-row">
				<?php echo nobil_video_box( $p ); ?>
				<div class="proj-row__body">
					<span class="story__count" aria-hidden="true"><?php echo nobil_pad( $i + 1 ); ?> <span>/ <?php echo nobil_pad( $count ); ?></span></span>
					<h3 class="proj-row__title"><a class="link" href="<?php echo esc_url( $p['url'] ); ?>">Projekt in <?php echo esc_html( $p['place'] ); ?></a></h3>
					<blockquote class="story__quote story__quote--long proj-quote"><p>„<?php echo esc_html( $p['quote'] ); ?>“</p><footer><strong><?php echo esc_html( $p['who'] ); ?></strong></footer></blockquote>
					<?php echo nobil_project_specs( $p ); ?>
					<a class="link-arrow" href="<?php echo esc_url( $p['url'] ); ?>">Projekt ansehen<span class="visually-hidden">: <?php echo esc_html( $p['place'] ); ?></span> <?php echo nobil_icon( 'arrow-right' ); ?></a>
				</div>
			</li>
	<?php endforeach; ?>
		</ol>
	</div>
</section>
<?php endif; ?>
