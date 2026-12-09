<?php
/**
 * Single project /project/<slug>/ — A „Video" (✓ user 2026-10-12): head + customer video, spec sheet with mini map and
 * photos, more projects, closing request. Source: tools/proto/projects.mjs singleVideo(), more(), singleClosing().
 */

defined( 'ABSPATH' ) || exit;

get_header();
the_post();

$list = nobil_customer_projects();
$p    = null;
foreach ( $list as $item ) {
	if ( get_the_ID() === $item['id'] ) {
		$p = $item;
	}
}
if ( ! $p ) {
	$p = nobil_customer_projects( array( get_the_ID() ) )[0];
}
$map    = nobil_map();
list( $hx, $hy ) = nobil_map_hq();
$f      = function ( $v ) {
	return number_format( $v, 1, '.', '' );
};
$others = array_slice( array_values( array_filter( $list, function ( $o ) use ( $p ) {
	return $o['id'] !== $p['id'];
} ) ), 0, 3 );
$photos = array(
	array( 'P' . $p['n'] . '-1', 'Dach mit Solaranlage in ' . $p['place'] ),
	array( 'P' . $p['n'] . '-2', 'Detail der Anlage in ' . $p['place'] ),
	array( 'P' . $p['n'] . '-3', 'Wechselrichter und Speicher in ' . $p['place'] ),
);
?>
<section class="proj-head" aria-labelledby="hero-title" data-module="ytfacade">
	<div class="container proj-head__grid">
		<div class="proj-head__text">
			<nav class="breadcrumb" aria-label="Brotkrümelnavigation">
				<ol><li><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Startseite</a></li><li><a href="<?php echo esc_url( home_url( '/projects/' ) ); ?>">Projekte</a></li><li><a href="<?php echo esc_url( $p['url'] ); ?>" aria-current="page"><?php echo esc_html( $p['place'] ); ?></a></li></ol>
			</nav>
			<p class="eyebrow">Projekt · <?php echo esc_html( $p['place'] ); ?></p>
			<h1 class="proj-head__title" id="hero-title">Kundenprojekt in <?php echo esc_html( $p['place'] ); ?></h1>
			<p class="proj-head__lead"><?php echo esc_html( false !== strpos( $p['who'], $p['place'] ) ? $p['who'] : $p['who'] . ' aus ' . $p['place'] ); ?> erzählt im Video, wie die Zusammenarbeit mit Nobil Solar verlaufen ist.</p>
			<blockquote class="story__quote story__quote--long proj-quote"><p>„<?php echo esc_html( $p['quote'] ); ?>“</p><footer><strong><?php echo esc_html( $p['who'] ); ?></strong><span><?php echo esc_html( $p['place'] ); ?></span></footer></blockquote>
			<div class="proj-head__actions"><a class="btn" href="#anfrage">Kostenlose Beratung</a><span class="proj-head__call">oder anrufen: <?php echo nobil_tel_link(); ?></span></div>
		</div>
		<div class="proj-head__media">
			<?php echo nobil_video_box( $p, $p['wide'] ); ?>
			<?php echo nobil_yt_note(); ?>
		</div>
	</div>
</section>

<?php
$summary = nobil_filled( $p['summary'] ? $p['summary'] : '[[TODO: Projektbeschreibung – Ausgangslage, Lösung, Ergebnis (2–4 Sätze, Q15)]]' );
$gallery = nobil_show_drafts() || array_filter( $p['gallery'] ); // live: no placeholder gallery
$solo    = ! $summary && ! $gallery; // live, nothing written yet: only the spec sheet (its title becomes the h2)
?>
<section class="section" aria-labelledby="steckbrief-title">
	<div class="container <?php echo $solo ? 'proj-sheet proj-sheet--solo' : 'split split--list-aside proj-sheet'; ?>">
<?php if ( ! $solo ) : ?>
		<div class="proj-sheet__main">
			<h2 id="steckbrief-title">Das Projekt</h2>
<?php if ( $summary ) : ?>
			<p class="proj-sheet__text"><?php echo nobil_inline( $summary ); ?></p>
<?php endif; ?>
<?php if ( $gallery ) : ?>
			<ul class="proj-gallery" aria-label="Fotos vom Projekt">
<?php foreach ( $photos as $i => $ph ) : ?>
	<?php if ( ! empty( $p['gallery'][ $i ] ) || nobil_show_drafts() ) : ?>
				<li><?php echo ! empty( $p['gallery'][ $i ] ) ? nobil_image( $p['gallery'][ $i ], 'large', array( 'alt' => $ph[1] ) ) : nobil_media_ph( $ph[0], $ph[1], '3 / 2' ); ?></li>
	<?php endif; ?>
<?php endforeach; ?>
			</ul>
<?php endif; ?>
		</div>
<?php endif; ?>
		<aside class="proj-sheet__aside" aria-labelledby="<?php echo $solo ? 'steckbrief-title' : 'daten-title'; ?>">
			<<?php echo $solo ? 'h2' : 'h3'; ?> class="eyebrow" id="<?php echo $solo ? 'steckbrief-title' : 'daten-title'; ?>">Steckbrief</<?php echo $solo ? 'h2' : 'h3'; ?>>
			<?php echo nobil_project_specs( $p ); ?>
<?php if ( $p['lat'] && $p['lon'] ) : ?>
			<?php list( $x, $y ) = nobil_map_point( $p['lon'], $p['lat'] ); ?>
			<figure class="proj-mini">
				<div class="region-map__stage" style="--mw:<?php echo $map['W']; ?>;--mh:<?php echo $map['H']; ?>">
					<?php echo str_replace( 'class="rg-map__dots"', 'class="region-map__dots"', nobil_art( 'map-dots.html', array( 'extra' => '<path class="lead" d="M' . $f( $hx ) . ' ' . $f( $hy ) . 'L' . $f( $x ) . ' ' . $f( $y ) . '"/><circle class="spot" cx="' . $f( $x ) . '" cy="' . $f( $y ) . '" r="9"/>' ) ) ); ?>
					<span class="region-map__hq" style="left:<?php echo nobil_map_pct( $hx, $map['W'] ); ?>;top:<?php echo nobil_map_pct( $hy, $map['H'] ); ?>" aria-hidden="true"></span>
				</div>
				<figcaption><?php echo 'Augsburg' === $p['place'] ? 'Augsburg – direkt bei uns vor Ort' : esc_html( $p['place'] ) . ' – betreut von Augsburg aus'; ?></figcaption>
			</figure>
<?php endif; ?>
		</aside>
	</div>
</section>

<?php if ( $others ) : ?>
<section class="section" aria-labelledby="mehr-title">
	<div class="container">
		<div class="section-head section-head--split">
			<h2 id="mehr-title">Weitere Projekte</h2>
			<a class="link-arrow" href="<?php echo esc_url( home_url( '/projects/' ) ); ?>">Alle Projekte <?php echo nobil_icon( 'arrow-right' ); ?></a>
		</div>
		<ul class="cards">
	<?php foreach ( $others as $o ) : ?>
		<?php echo nobil_project_card( $o ); ?>
	<?php endforeach; ?>
		</ul>
	</div>
</section>
<?php endif; ?>

<?php
get_template_part( 'template-parts/request', null, array(
	'title'       => 'Sie planen ein ähnliches Projekt?',
	'text'        => 'Hinterlassen Sie Ihre Telefonnummer für eine kostenlose Beratung – wir werden uns in Kürze mit Ihnen in Verbindung setzen.',
	'panel_title' => 'Rückruf anfordern', // NEU – bitte prüfen (= prototype projects.mjs closing)
	'panel_text'  => 'Wir melden uns schnell bei Ihnen.',
) );
get_footer();
