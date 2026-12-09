<?php
/**
 * 404 — „4●4", the sun is the zero; ways back (B „Dunkel" ✓ user 2026-10-12). Source: tools/proto/legal.mjs notFound(true).
 */

defined( 'ABSPATH' ) || exit;

get_header();
$ways = array();
foreach ( nobil_services_by_part() as $service ) {
	$ways[] = array( $service['title'], home_url( $service['path'] ) );
}
$ways[] = array( 'Projekte', home_url( '/projects/' ) );
$ways[] = array( 'Ratgeber', home_url( '/blog/' ) );
$ways[] = array( 'Kontakt', home_url( '/kontakt/' ) );
?>
<section class="nf nf--dark on-dark" aria-labelledby="hero-title">
	<div class="container nf__grid">
		<div class="nf__text">
			<p class="nf__code" aria-hidden="true">4<span class="nf__sun"></span>4</p>
			<h1 class="nf__title" id="hero-title">Seite nicht gefunden</h1>
			<p class="nf__lead">Vielleicht wurde sie verschoben oder die Adresse enthält einen Tippfehler. Hier geht es weiter:</p>
			<div class="nf__actions"><a class="btn" href="<?php echo esc_url( home_url( '/' ) ); ?>">Zurück zur Startseite</a><span class="nf__call">oder anrufen: <?php echo nobil_tel_link(); ?></span></div>
		</div>
		<nav class="nf__ways" aria-labelledby="ways-title">
			<h2 class="eyebrow" id="ways-title">Das könnte Sie interessieren</h2>
			<ul class="link-rows">
<?php foreach ( $ways as $way ) : ?>
				<li><a class="link-row" href="<?php echo esc_url( $way[1] ); ?>"><span class="link-row__title"><?php echo esc_html( $way[0] ); ?></span><?php echo nobil_icon( 'arrow-right' ); ?></a></li>
<?php endforeach; ?>
			</ul>
		</nav>
	</div>
</section>
<?php
get_footer();
