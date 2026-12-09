<?php
/**
 * Produkte · Marken (variant E, user 2026-11-12; heat pumps 2026-11-13): brand cards with their models (tabs from 2 models),
 * an optional addition (e.g. Fronius Ohmpilot), a decision guide and a folded comparison table built from the same model rows.
 * A model's data are free rows (label, value, card?, table?). Source: tools/proto/service.mjs productsBrands().
 * Darstellung „Empfehlung" (3c.4): template-parts/products-showcase.php with the same brands, guide and table.
 */

defined( 'ABSPATH' ) || exit;

$s      = $args['s'];
$uid    = 'pb' . (int) $args['i']; // unique ids per section
$brands = $s['brands'] ? $s['brands'] : array();
$guide  = $s['guide'] ? $s['guide'] : array();
$extra  = is_array( $s['extra'] ) && ! empty( $s['extra']['title'] ) ? $s['extra'] : null;
$note   = $s['note'] ? $s['note'] : nobil_option( 'models_note' );
$cta    = $s['cta'] ? $s['cta'] : 'Kostenlose Beratung';

$intro = implode( '', array_map( function ( $p ) {
	return '<p>' . nobil_inline( $p ) . '</p>';
}, nobil_lines( $s['intro'] ) ) );

$stage = function ( $m ) {
	if ( ! empty( $m['image'] ) && ! empty( $m['back'] ) ) {
		return '<figure class="prod-stage prod-stage--pair">' . nobil_image( $m['image'], 'medium_large' ) . nobil_image( $m['back'], 'medium_large' ) . '<figcaption>Vorder- und Rückseite</figcaption></figure>';
	}
	if ( ! empty( $m['image'] ) ) {
		return '<figure class="prod-stage' . ( ! empty( $m['fill'] ) ? ' prod-stage--fill' : '' ) . '">' . nobil_image( $m['image'], 'medium_large' ) . '</figure>';
	}
	return '<figure class="prod-stage prod-stage--empty">' . nobil_media_ph( 'PR', 'Produktfoto' ) . '</figure>';
};

$specs = function ( $m ) {
	return ! empty( $m['specs'] ) && is_array( $m['specs'] ) ? $m['specs'] : array();
};

$body = function ( $m ) use ( $specs ) {
	$out = '';
	if ( $m['num'] ) {
		$out .= nobil_product_figure( $m );
	}
	$dl = '';
	foreach ( $specs( $m ) as $r ) {
		if ( ! empty( $r['card'] ) && '' !== (string) $r['value'] ) {
			$dl .= '<div><dt>' . esc_html( $r['card_label'] ? $r['card_label'] : $r['label'] ) . '</dt><dd>' . esc_html( $r['value'] ) . '</dd></div>';
		}
	}
	$out .= $dl ? '<dl class="brand-data">' . $dl . '</dl>' : '';
	if ( $m['sheet'] ) {
		$out .= '<a class="link-arrow brand-sheet" href="' . esc_url( $m['sheet'] ) . '" target="_blank" rel="noopener">Datenblatt (PDF, Hersteller) ' . nobil_icon( 'arrow-up-right' ) . '</a>';
	}
	return $out;
};

$facts = function ( $text, $class = 'specs__facts brand-card__facts' ) {
	$lines = nobil_lines( $text );
	return $lines ? '<ul class="' . esc_attr( $class ) . '">' . implode( '', array_map( function ( $li ) {
		return '<li>' . nobil_inline( $li ) . '</li>';
	}, $lines ) ) . '</ul>' : '';
};

// comparison table: one column per model, one row per label marked „Tabelle" (order of first appearance)
$cols   = array();
$labels = array();
foreach ( $brands as $b ) {
	foreach ( ( $b['models'] ? $b['models'] : array() ) as $m ) {
		$values = array();
		foreach ( $specs( $m ) as $r ) {
			if ( ! empty( $r['table'] ) ) {
				$values[ $r['label'] ] = $r['value'];
				if ( ! in_array( $r['label'], $labels, true ) ) {
					$labels[] = $r['label'];
				}
			}
		}
		$cols[] = array( $b, $m, $values );
	}
}

$guide_html = '';
if ( $guide ) {
	$guide_html = '<div class="brand-guide">
			<h3 class="products__sub">' . nobil_inline( $s['guide_title'] ? $s['guide_title'] : 'Welches Modul passt zu Ihrem Dach?' ) . '</h3>
			<ul class="brand-guide__list">' . implode( '', array_map( function ( $g ) {
		return '<li><span class="brand-guide__when">' . nobil_inline( $g['when'] ) . '</span><span class="brand-guide__pick">' . nobil_icon( 'arrow-right' ) . '<strong>' . esc_html( $g['pick'] ) . '</strong> <span>' . nobil_inline( $g['why'] ) . '</span></span></li>';
	}, $guide ) ) . '</ul>
		</div>';
}
$table_html = '';
if ( $cols && $labels ) {
	$head = '';
	foreach ( $cols as $c ) {
		$head .= '<th scope="col">' . esc_html( $c[0]['name'] ) . '<br><span>' . esc_html( $c[1]['name'] ) . '</span></th>';
	}
	$body_rows = '';
	foreach ( $labels as $l ) {
		$body_rows .= '<tr><th scope="row">' . esc_html( $l ) . '</th>';
		foreach ( $cols as $c ) {
			$body_rows .= '<td>' . esc_html( isset( $c[2][ $l ] ) && '' !== (string) $c[2][ $l ] ? $c[2][ $l ] : '–' ) . '</td>';
		}
		$body_rows .= '</tr>';
	}
	$table_html = '<details class="brand-compare">
			<summary><span>Alle Daten im Vergleich</span><span class="accordion__icon" aria-hidden="true">' . nobil_icon( 'plus' ) . nobil_icon( 'minus' ) . '</span></summary>
			<div class="brand-compare__scroll" tabindex="0" role="region" aria-label="Technische Daten im Vergleich">
				<table class="brand-compare__table">
					<thead><tr><td></td>' . $head . '</tr></thead>
					<tbody>' . $body_rows . '</tbody>
				</table>
			</div>
			' . ( ! empty( $s['table_common'] ) ? '<p class="brand-compare__common">' . nobil_inline( $s['table_common'] ) . '</p>' : '' ) . '
			' . ( $s['table_note'] ? '<p class="products__note">' . nobil_inline( $s['table_note'] ) . '</p>' : '' ) . '
		</details>';
}

if ( isset( $s['display'] ) && 'showcase' === $s['display'] && $brands ) {
	include locate_template( 'template-parts/products-showcase.php' );
	return;
}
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
		<ul class="brand-cards" tabindex="0" aria-labelledby="module-title">
<?php
foreach ( $brands as $bi => $b ) :
	$models = $b['models'] ? $b['models'] : array();
	$multi  = count( $models ) > 1;
	$id     = $uid . '-' . $bi;
	?>
			<li class="brand-card">
				<div class="brand-card__head">
					<p class="brand-card__logo"><?php echo nobil_brand_mark( $b['logo'], $b['name'] ); ?></p>
					<?php echo $b['tech'] ? '<p class="prod-brand">' . nobil_inline( $b['tech'] ) . '</p>' : ''; ?>
					<h3 class="prod-name"><?php echo nobil_inline( $b['profile'] ? $b['profile'] : $b['name'] ); ?></h3>
				</div>
	<?php if ( $multi ) : ?>
				<div class="tabs brand-card__models" data-module="tabs">
					<div class="tabs__list" role="tablist" aria-label="<?php echo esc_attr( 'Modelle ' . $b['name'] ); ?>">
		<?php foreach ( $models as $mi => $m ) : ?>
						<button class="tabs__tab" type="button" role="tab" id="<?php echo esc_attr( "$id-t$mi" ); ?>" aria-controls="<?php echo esc_attr( "$id-p$mi" ); ?>" aria-selected="<?php echo 0 === $mi ? 'true' : 'false'; ?>"><span class="tabs__name"><?php echo esc_html( $m['tab'] ? $m['tab'] : $m['name'] ); ?></span><span class="tabs__meta"><?php echo esc_html( $m['short'] ); ?></span></button>
		<?php endforeach; ?>
					</div>
		<?php foreach ( $models as $mi => $m ) : ?>
					<div class="brand-card__panel tabs__panel" role="tabpanel" id="<?php echo esc_attr( "$id-p$mi" ); ?>" aria-labelledby="<?php echo esc_attr( "$id-t$mi" ); ?>"<?php echo $mi ? ' hidden' : ''; ?>>
						<?php echo $stage( $m ) . $body( $m ); ?>
					</div>
		<?php endforeach; ?>
				</div>
	<?php elseif ( $models ) : ?>
				<div class="brand-card__models">
					<p class="brand-card__single"><span class="tabs__name"><?php echo esc_html( $models[0]['name'] ); ?></span><span class="tabs__meta"><?php echo esc_html( $models[0]['short'] ); ?></span></p>
					<div class="brand-card__panel"><?php echo $stage( $models[0] ) . $body( $models[0] ); ?></div>
				</div>
	<?php endif; ?>
				<?php echo $facts( $b['facts'] ); ?>
			</li>
<?php endforeach; ?>
		</ul>
<?php if ( $extra ) : ?>
		<aside class="brand-extra" aria-label="<?php echo esc_attr( $extra['eyebrow'] ? $extra['eyebrow'] : $extra['title'] ); ?>">
			<?php echo $stage( $extra ); ?>
			<div class="brand-extra__body">
				<?php echo $extra['logo'] ? '<p class="brand-card__logo">' . nobil_partner_logo( $extra['logo'] ) . '</p>' : ''; ?>
				<?php echo $extra['eyebrow'] ? '<p class="prod-brand">' . nobil_inline( $extra['eyebrow'] ) . '</p>' : ''; ?>
				<h3 class="prod-name"><?php echo nobil_inline( $extra['title'] ); ?></h3>
				<?php echo $extra['text'] ? '<p class="prod-text">' . nobil_inline( $extra['text'] ) . '</p>' : ''; ?>
				<?php echo $facts( $extra['facts'], 'specs__facts' ); ?>
			</div>
		</aside>
<?php endif; ?>
<?php echo $guide_html . $table_html; ?>
		<div class="prod-lineup__foot"><a class="btn" href="#quiz"><?php echo esc_html( $cta ); ?></a><?php echo $note ? '<p class="products__note">' . nobil_inline( $note ) . '</p>' : ''; ?></div>
	</div>
</section>
