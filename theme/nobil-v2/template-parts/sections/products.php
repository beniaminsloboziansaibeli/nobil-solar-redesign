<?php
/**
 * Produkte · Modellreihe (variant D, user 2026-10-21): products side by side (rail on phones), optional photo head,
 * optional key-figure row of further systems. Source: tools/proto/service.mjs productsLineup().
 */

defined( 'ABSPATH' ) || exit;

$s      = $args['s'];
$models = $s['models'] ? $s['models'] : array();
$rest   = $s['rest'] ? $s['rest'] : array();
$note   = $s['note'] ? $s['note'] : nobil_option( 'models_note' );
$cta    = $s['cta'] ? $s['cta'] : 'Kostenlose Beratung';

$key_figure = function ( $it ) {
	return '<p class="specs__num">' . ( $it['pre'] ? '<small>' . esc_html( $it['pre'] ) . ' </small>' : '' ) . esc_html( $it['num'] ) . '<small>' . esc_html( $it['unit'] ) . '</small></p>
				<p class="specs__label">' . nobil_inline( $it['label'] ) . '</p>';
};
$facts = function ( $text ) {
	$lines = nobil_lines( $text );
	if ( ! $lines ) {
		return '';
	}
	return '<ul class="specs__facts">' . implode( '', array_map( function ( $li ) {
		return '<li>' . nobil_inline( $li ) . '</li>';
	}, $lines ) ) . '</ul>';
};
$intro = implode( '', array_map( function ( $p ) {
	return '<p>' . nobil_inline( $p ) . '</p>';
}, nobil_lines( $s['intro'] ) ) );
?>
<section class="section" id="module" aria-labelledby="module-title">
	<div class="container">
<?php if ( $s['photo'] ) : ?>
		<div class="prod-head">
			<div class="section-head"><h2 id="module-title"><?php echo nobil_inline( $s['title'] ); ?></h2><?php echo $intro; ?></div>
			<figure class="prod-head__img"<?php echo $s['photo_pos'] ? ' style="--pos: ' . esc_attr( $s['photo_pos'] ) . '"' : ''; ?>><?php echo nobil_image( $s['photo'], 'large' ); ?></figure>
		</div>
<?php else : ?>
		<div class="section-head section-head--split section-head--top">
			<h2 id="module-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
			<?php echo $intro ? '<div>' . $intro . '</div>' : ''; ?>
		</div>
<?php endif; ?>
		<ul class="prod-lineup" tabindex="0" aria-labelledby="module-title">
<?php foreach ( $models as $it ) : ?>
			<li class="prod-lineup__item">
	<?php if ( $it['image'] ) : ?>
				<figure class="prod-stage<?php echo $it['fill'] ? ' prod-stage--fill' : ''; ?>"><?php echo nobil_image( $it['image'], 'medium_large' ); ?></figure>
	<?php else : ?>
				<figure class="prod-stage prod-stage--empty"><?php echo nobil_media_ph( 'PR', 'Produktfoto' ); ?></figure>
	<?php endif; ?>
				<?php echo $it['brand'] ? '<p class="prod-brand">' . nobil_inline( $it['brand'] ) . '</p>' : ( nobil_show_drafts() ? '<p class="prod-brand is-proto">Hersteller · Modell</p>' : '' ); ?>
				<h3 class="prod-name"><?php echo nobil_inline( $it['name'] ); ?></h3>
				<?php echo $it['num'] ? $key_figure( $it ) : ''; ?><?php echo $it['text'] ? '<p class="prod-text">' . nobil_inline( $it['text'] ) . '</p>' : ''; ?>
				<?php echo $facts( $it['facts'] ); ?>
			</li>
<?php endforeach; ?>
		</ul>
<?php if ( $rest ) : ?>
	<?php if ( $s['rest_title'] ) : ?>
		<h3 class="products__sub"><?php echo nobil_inline( $s['rest_title'] ); ?></h3>
	<?php endif; ?>
		<ul class="specs" tabindex="0" aria-labelledby="module-title">
	<?php foreach ( $rest as $it ) : ?>
			<li class="specs__item">
				<?php echo $it['num'] ? $key_figure( $it ) : ''; ?><h3 class="specs__name"><?php echo nobil_inline( $it['name'] ); ?></h3><?php echo $it['text'] ? '<p class="specs__text">' . nobil_inline( $it['text'] ) . '</p>' : ''; ?><?php echo $facts( $it['facts'] ); ?>
			</li>
	<?php endforeach; ?>
		</ul>
<?php endif; ?>
		<div class="prod-lineup__foot"><?php echo $s['more'] ? '<p class="prod-text">' . nobil_inline( $s['more'] ) . '</p>' : ''; ?><a class="btn" href="#quiz"><?php echo esc_html( $cta ); ?></a><?php echo $note ? '<p class="products__note">' . nobil_inline( $note ) . '</p>' : ''; ?></div>
	</div>
</section>
