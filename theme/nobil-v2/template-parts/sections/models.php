<?php
/**
 * Modelle · Vergleichstabelle (Notstrom, 2026-11-13): every model side by side, open (not folded); the table scrolls
 * inside its own box on phones. Values per row: „a | b | c" in the order of the models. Source: tools/proto/service.mjs models().
 */

defined( 'ABSPATH' ) || exit;

$s    = $args['s'];
$cols = $s['cols'] ? $s['cols'] : array();
$rows = $s['rows'] ? $s['rows'] : array();
if ( ! $cols || ! $rows ) {
	return;
}
$intro = implode( '', array_map( function ( $p ) {
	return '<p>' . nobil_inline( $p ) . '</p>';
}, nobil_lines( $s['intro'] ) ) );
?>
<section class="section" id="modelle" aria-labelledby="modelle-title">
	<div class="container">
		<div class="section-head section-head--split">
			<h2 id="modelle-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
<?php if ( $intro ) : ?>
			<div><?php echo $intro; // phpcs:ignore WordPress.Security.EscapeOutput -- nobil_inline ?></div>
<?php endif; ?>
		</div>
		<div class="brand-compare brand-compare--open">
			<div class="brand-compare__scroll" tabindex="0" role="region" aria-labelledby="modelle-title">
				<table class="brand-compare__table">
					<thead><tr><td></td>
<?php foreach ( $cols as $c ) : ?>
						<th scope="col"><?php echo esc_html( $c['name'] ); ?><?php echo $c['meta'] ? '<br><span>' . esc_html( $c['meta'] ) . '</span>' : ''; ?></th>
<?php endforeach; ?>
					</tr></thead>
					<tbody>
<?php foreach ( $rows as $r ) : ?>
	<?php $values = array_map( 'trim', explode( '|', (string) $r['values'] ) ); ?>
						<tr><th scope="row"><?php echo esc_html( $r['label'] ); ?></th>
	<?php foreach ( $cols as $i => $c ) : ?>
							<td><?php echo esc_html( isset( $values[ $i ] ) && '' !== $values[ $i ] ? $values[ $i ] : '–' ); ?></td>
	<?php endforeach; ?>
						</tr>
<?php endforeach; ?>
					</tbody>
				</table>
			</div>
<?php if ( $s['note'] ) : ?>
			<p class="products__note"><?php echo nobil_inline( $s['note'] ); ?></p>
<?php endif; ?>
<?php if ( $s['sheet'] ) : ?>
			<a class="link-arrow brand-sheet" href="<?php echo esc_url( $s['sheet'] ); ?>" target="_blank" rel="noopener">Datenblätter (PDF, Hersteller) <?php echo nobil_icon( 'arrow-up-right' ); ?></a>
<?php endif; ?>
		</div>
	</div>
</section>
