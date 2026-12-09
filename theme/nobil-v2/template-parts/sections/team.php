<?php
/**
 * Unser Team — A „Reihe" (✓ user 2026-10-12): portraits side by side, everyone equal; B „Bühne": names to click, one large
 * portrait (module switcher). Source: tools/proto/about.mjs teamRow() / teamStage().
 */

defined( 'ABSPATH' ) || exit;

$s       = $args['s'];
$members = $s['members'] ? $s['members'] : array();
if ( ! $members ) {
	return;
}
$portrait = function ( $m ) {
	return $m['photo']
		? nobil_image( $m['photo'], 'large', array( 'alt' => 'Porträt ' . $m['name'] ) )
		: nobil_media_ph( $m['media_id'] ? $m['media_id'] : 'A', 'Porträt ' . $m['name'] );
};
$words = function ( $m, $large = false ) {
	return $m['quote']
		? '<blockquote class="team__quote' . ( $large ? ' team__quote--l' : '' ) . '"><p>„' . nobil_inline( $m['text'] ) . '“</p></blockquote>'
		: '<p class="team__text">' . nobil_inline( $m['text'] ) . '</p>';
};
?>
<section class="section" id="team" aria-labelledby="team-title">
	<div class="container">
		<div class="section-head">
			<h2 id="team-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
<?php if ( $s['intro'] ) : ?>
			<p><?php echo nobil_inline( $s['intro'] ); ?></p>
<?php endif; ?>
		</div>
<?php if ( 'stage' === $s['style'] ) : ?>
		<div class="team-stage" data-module="switcher">
			<ul class="team-stage__names" aria-label="Teammitglied wählen">
	<?php foreach ( $members as $i => $m ) : ?>
				<li><button class="team-stage__name" type="button" data-switch="tm<?php echo $i; ?>" aria-pressed="false"><span><?php echo esc_html( $m['name'] ); ?></span><?php echo nobil_filled( $m['role'] ) ? '<small>' . esc_html( $m['role'] ) . '</small>' : ''; ?></button></li>
	<?php endforeach; ?>
			</ul>
	<?php foreach ( $members as $i => $m ) : ?>
			<article class="team-stage__panel" data-panel="tm<?php echo $i; ?>" aria-labelledby="tm-<?php echo $i; ?>">
				<figure class="team-stage__img"><?php echo $portrait( $m ); ?></figure>
				<div class="team-stage__body">
					<h3 class="team__name" id="tm-<?php echo $i; ?>"><?php echo esc_html( $m['name'] ); ?></h3>
					<?php echo nobil_filled( $m['role'] ) ? '<p class="team__role">' . esc_html( $m['role'] ) . '</p>' : ''; ?>
					<?php echo $words( $m, true ); ?>
				</div>
			</article>
	<?php endforeach; ?>
		</div>
<?php else : ?>
		<ul class="team-row">
	<?php foreach ( $members as $m ) : ?>
			<li class="team-row__item">
				<figure class="team-row__img" data-reveal="photo"><?php echo $portrait( $m ); ?></figure>
				<div class="team-row__body">
					<h3 class="team__name"><?php echo esc_html( $m['name'] ); ?></h3>
					<?php echo nobil_filled( $m['role'] ) ? '<p class="team__role">' . esc_html( $m['role'] ) . '</p>' : ''; ?>
					<?php echo $words( $m ); ?>
				</div>
			</li>
	<?php endforeach; ?>
		</ul>
<?php endif; ?>
	</div>
</section>
