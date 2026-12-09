<?php
/**
 * Produkte · Empfehlung (3c.4 ✓ user 2026-11-17: I „Bento" + H „Split"): the lead product as a grid of photos and figures,
 * the other brands as full-bleed 50/50 bands (with model tabs or the two-model „Vergleich" when switched on), then the
 * decision guide and the folded comparison table. Looks: light · dark · pano · hot (hotspots on the lead photo).
 * Included by template-parts/sections/products-brands.php (its $s, $uid, $brands, $note, $guide_html, $table_html).
 * Source: tools/proto/service.mjs productsShowcase().
 */

defined( 'ABSPATH' ) || exit;

$brands = array_values( $brands );
$look   = ! empty( $s['look'] ) ? $s['look'] : 'light';
$tabs   = ! empty( $s['models_tabs'] );
$hs_id  = 'hs-' . $uid;

$models_of = function ( $b ) {
	return ! empty( $b['models'] ) && is_array( $b['models'] ) ? array_values( $b['models'] ) : array();
};
// 1-based position from a field → index, clamped (empty = first)
$pos_index = function ( $value, $count ) {
	$k = (int) $value - 1;
	return $k >= 0 && $k < $count ? $k : 0;
};
$lead_of = function ( $b ) use ( $models_of, $pos_index ) {
	$models = $models_of( $b );
	return $pos_index( isset( $b['lead'] ) ? $b['lead'] : '', count( $models ) );
};

$li        = $pos_index( isset( $s['lead_brand'] ) ? $s['lead_brand'] : 1, count( $brands ) );
$lead      = $brands[ $li ];
$lead_ms   = $models_of( $lead );
$lead_m    = $lead_ms ? $lead_ms[ ! empty( $s['lead_model'] ) ? $pos_index( $s['lead_model'], count( $lead_ms ) ) : $lead_of( $lead ) ] : array( 'name' => $lead['name'], 'sheet' => '' );
$others    = array_values( array_filter( $brands, function ( $b, $k ) use ( $li ) {
	return $k !== $li;
}, ARRAY_FILTER_USE_BOTH ) );
$pos_style = function ( $pos ) {
	return $pos ? ' style="--pos: ' . esc_attr( $pos ) . '"' : '';
};

$contact = function ( $label = 'Kostenlose Beratung' ) {
	$phone = nobil_option( 'phone' );
	$wa    = nobil_option( 'whatsapp' );
	return '<div class="sc-contact">
				<a class="btn" href="#quiz">' . esc_html( $label ) . '</a>
				' . ( $phone ? '<a class="sc-contact__link" href="' . esc_url( nobil_tel_href( $phone ) ) . '">' . nobil_icon( 'phone' ) . '<span>' . esc_html( $phone ) . '</span></a>' : '' ) . '
				' . ( $wa ? '<a class="sc-contact__link" href="' . esc_url( nobil_whatsapp_href( $wa ) ) . '" rel="noopener">' . nobil_icon( 'whatsapp' ) . '<span>WhatsApp</span></a>' : '' ) . '
			</div>';
};
$sheet = function ( $m, $label = 'Datenblatt (PDF, Hersteller)' ) {
	return ! empty( $m['sheet'] ) ? '<a class="link-arrow brand-sheet" href="' . esc_url( $m['sheet'] ) . '" target="_blank" rel="noopener">' . esc_html( $label ) . ' ' . nobil_icon( 'arrow-up-right' ) . '</a>' : '';
};
$specs = function ( $m ) {
	$out = '';
	$n   = 0;
	foreach ( ( ! empty( $m['specs'] ) && is_array( $m['specs'] ) ? $m['specs'] : array() ) as $r ) {
		if ( $n < 4 && ! empty( $r['card'] ) && '' !== (string) $r['value'] ) {
			$out .= '<div><dt>' . esc_html( $r['card_label'] ? $r['card_label'] : $r['label'] ) . '</dt><dd>' . esc_html( $r['value'] ) . '</dd></div>';
			$n++;
		}
	}
	return $out ? '<dl class="sc-specs">' . $out . '</dl>' : '';
};
$band_head = function ( $b, $title ) {
	return '<p class="brand-card__logo">' . nobil_brand_mark( $b['logo'], $b['name'] ) . '</p>
				' . ( $b['tech'] ? '<p class="prod-brand">' . nobil_inline( $b['tech'] ) . '</p>' : '' ) . '
				<h3 class="sc-title">' . nobil_inline( $title ) . '</h3>';
};
$band_photo = function ( $b, $m ) use ( $pos_style ) {
	if ( ! empty( $b['ambient'] ) ) {
		return '<figure class="sc-split__img"' . $pos_style( $b['ambient_pos'] ) . '>' . nobil_image( $b['ambient'], 'large' ) . '</figure>';
	}
	return '<figure class="sc-split__img ' . ( ! empty( $m['fill'] ) ? 'is-fill' : 'is-cutout' ) . '">' . nobil_image( $m['image'], 'large' ) . '</figure>';
};

// H „Split": one band per brand — photo half + brand, models, key figure, facts, contact
$band = function ( $b, $i ) use ( $models_of, $lead_of, $band_head, $band_photo, $sheet, $contact ) {
	$models = $models_of( $b );
	if ( ! $models ) {
		return '';
	}
	$m     = $models[ $lead_of( $b ) ];
	$list  = implode( '', array_map( function ( $x ) {
		return '<li><span class="sc-split__model">' . esc_html( $x['name'] ) . '</span><span class="sc-split__short">' . esc_html( $x['short'] ) . '</span></li>';
	}, $models ) );
	$facts = array_slice( nobil_lines( $b['facts'] ), 0, 3 );
	return '<li class="sc-split__band' . ( $i % 2 ? ' is-flipped' : '' ) . '">
			' . $band_photo( $b, $m ) . '
			<div class="sc-split__body">
				' . $band_head( $b, $b['profile'] ? $b['profile'] : $b['name'] ) . '
				<ul class="sc-split__models">' . $list . '</ul>
				<div class="sc-split__figure">' . nobil_product_figure( $m ) . ( count( $models ) > 1 ? '<p class="sc-split__of">' . esc_html( $m['name'] ) . '</p>' : '' ) . '</div>
				' . ( $facts ? '<ul class="specs__facts">' . implode( '', array_map( function ( $t ) {
		return '<li>' . nobil_inline( $t ) . '</li>';
	}, $facts ) ) . '</ul>' : '' ) . '
				' . $sheet( $m ) . '
				' . $contact() . '
			</div>
		</li>';
};

// H2: a brand with several models gets model tabs; photo, figure and specs follow the tab
$band_models = function ( $b, $i ) use ( $uid, $models_of, $lead_of, $band_head, $specs, $sheet, $contact, $pos_style, $band ) {
	$models = $models_of( $b );
	if ( count( $models ) < 2 ) {
		return $band( $b, $i );
	}
	$lk    = $lead_of( $b );
	$order = array_merge( array( $lk ), array_values( array_diff( array_keys( $models ), array( $lk ) ) ) );
	$id    = $uid . '-b' . $i;
	$btns  = '';
	$pans  = '';
	foreach ( $order as $j => $k ) {
		$m        = $models[ $k ];
		$ambient  = ! empty( $b['ambient'] ) && $k === $lk;
		$btns    .= '<button class="sc-split__tab" type="button" role="tab" id="' . esc_attr( "$id-t$k" ) . '" aria-controls="' . esc_attr( "$id-p$k" ) . '" aria-selected="' . ( 0 === $j ? 'true' : 'false' ) . '"><span class="sc-split__model">' . esc_html( $m['name'] ) . '</span><span class="sc-split__short">' . esc_html( $m['short'] ) . '</span></button>';
		$pans    .= '<div class="tabs__panel sc-split__panel" role="tabpanel" id="' . esc_attr( "$id-p$k" ) . '" aria-labelledby="' . esc_attr( "$id-t$k" ) . '"' . ( $j ? ' hidden' : '' ) . '>
					<figure class="sc-split__img sc-split__img--model' . ( $ambient ? '' : ' is-cutout' ) . '"' . ( $ambient ? $pos_style( $b['ambient_pos'] ) : '' ) . '>' . ( $ambient ? nobil_image( $b['ambient'], 'large' ) : nobil_image( $m['image'], 'large' ) ) . '</figure>
					<div class="sc-split__figure">' . nobil_product_figure( $m ) . '</div>
					' . $specs( $m ) . '
					' . $sheet( $m ) . '
				</div>';
	}
	return '<li class="sc-split__band sc-split__band--models' . ( $i % 2 ? ' is-flipped' : '' ) . '">
			<div class="sc-split__body">
				' . $band_head( $b, $b['profile'] ? $b['profile'] : $b['name'] ) . '
				<div class="tabs sc-split__tabs" data-module="tabs">
					<div class="tabs__list sc-split__models" role="tablist" aria-label="' . esc_attr( 'Modelle ' . $b['name'] ) . '">' . $btns . '</div>
					' . $pans . '
				</div>
				' . $contact() . '
			</div>
		</li>';
};

// „Vergleich" (user 2026-11-19): two models side by side — winner per row, the claim word first
$band_duel = function ( $b, $i ) use ( $models_of, $band_head, $band_photo, $contact ) {
	$d      = $b['duel'];
	$models = $models_of( $b );
	$a      = $models[0];
	$z      = $models[1];
	$head   = function ( $m, $win ) {
		return '<div class="duel__model' . ( $win ? ' is-win' : '' ) . '"><span class="duel__name">' . esc_html( $m['name'] ) . '</span><span class="duel__short">' . esc_html( $m['short'] ) . '</span></div>';
	};
	$rows = '';
	foreach ( ( ! empty( $d['rows'] ) && is_array( $d['rows'] ) ? $d['rows'] : array() ) as $r ) {
		$rows .= '<tr>
						<th scope="row"><span class="duel__claim">' . nobil_inline( $r['claim'] ) . '</span><span class="duel__label">' . nobil_inline( $r['label'] ) . '</span></th>
						<td class="is-win"><span class="duel__who" aria-hidden="true">' . esc_html( $a['name'] ) . '</span><span class="duel__val">' . nobil_inline( $r['a'] ) . '</span><span class="duel__note">' . nobil_inline( $r['note'] ) . '</span></td>
						<td><span class="duel__who" aria-hidden="true">' . esc_html( $z['name'] ) . '</span><span class="duel__val">' . nobil_inline( $r['b'] ) . '</span></td>
					</tr>';
	}
	$sheets = '';
	foreach ( array( $a, $z ) as $m ) {
		$sheets .= ! empty( $m['sheet'] ) ? '<a class="link-arrow brand-sheet" href="' . esc_url( $m['sheet'] ) . '" target="_blank" rel="noopener">' . esc_html( 'Datenblatt ' . $m['name'] ) . ' ' . nobil_icon( 'arrow-up-right' ) . '</a>' : '';
	}
	$both = nobil_lines( $d['both'] );
	return '<li class="sc-split__band sc-split__band--duel' . ( $i % 2 ? ' is-flipped' : '' ) . '">
			' . $band_photo( $b, $a ) . '
			<div class="sc-split__body">
				' . $band_head( $b, $d['title'] ) . '
				<div class="duel">
					<div class="duel__head"><span class="duel__corner" aria-hidden="true"></span>' . $head( $a, true ) . $head( $z, false ) . '</div>
					<table class="duel__table">
						<caption class="visually-hidden">' . esc_html( 'Vergleich ' . $a['name'] . ' und ' . $z['name'] ) . '</caption>
						<thead class="visually-hidden"><tr><th scope="col">Merkmal</th><th scope="col">' . esc_html( $a['name'] ) . '</th><th scope="col">' . esc_html( $z['name'] ) . '</th></tr></thead>
						<tbody>' . $rows . '</tbody>
					</table>
					' . ( $both ? '<p class="duel__both"><span>Beide:</span> ' . nobil_inline( implode( ' · ', $both ) ) . '</p>' : '' ) . '
				</div>
				' . ( $d['summary'] ? '<p class="duel__summary">' . nobil_inline( $d['summary'] ) . '</p>' : '' ) . '
				' . ( $sheets ? '<p class="duel__sheets">' . $sheets . '</p>' : '' ) . '
				' . $contact() . '
			</div>
		</li>';
};

$other_band = function ( $b, $i ) use ( $tabs, $models_of, $band, $band_models, $band_duel ) {
	if ( ! $tabs ) {
		return $band( $b, $i );
	}
	$duel = isset( $b['duel'] ) && is_array( $b['duel'] ) && ! empty( $b['duel']['show'] ) && 2 === count( $models_of( $b ) );
	return $duel ? $band_duel( $b, $i ) : $band_models( $b, $i );
};

// hotspots on the lead photo (look „hot")
$spots = '';
if ( 'hot' === $look && ! empty( $s['hotspots'] ) && is_array( $s['hotspots'] ) ) {
	$btns  = '';
	$cards = '';
	foreach ( $s['hotspots'] as $k => $h ) {
		$xy     = ' style="--x: ' . esc_attr( $h['x'] ) . '; --y: ' . esc_attr( $h['y'] ) . '"';
		$btns  .= '<button class="sc-spot" type="button" data-switch="' . esc_attr( "$hs_id-$k" ) . '" aria-pressed="false" aria-label="' . esc_attr( wp_strip_all_tags( $h['title'] ) ) . '"' . $xy . '><span aria-hidden="true">+</span></button>';
		$cards .= '<div class="sc-spot__card" data-panel="' . esc_attr( "$hs_id-$k" ) . '" hidden' . $xy . '><p class="sc-spot__title">' . nobil_inline( $h['title'] ) . '</p><p>' . nobil_inline( $h['text'] ) . '</p></div>';
	}
	$spots = '<div class="sc-spots" data-module="switcher" data-start="none">' . $btns . $cards . '</div>';
}

// the bento tiles
$tiles  = ! empty( $s['tiles'] ) && is_array( $s['tiles'] ) ? $s['tiles'] : array();
$badge1 = true;
$grid   = '';
foreach ( $tiles as $t ) {
	$type = $t['type'];
	if ( 'img' === $type ) {
		if ( empty( $t['image'] ) ) {
			continue;
		}
		$hero  = 'hero' === $t['size'];
		$cut   = ! empty( $t['cut'] );
		$img   = nobil_image( $t['image'], $hero || 'wide' === $t['size'] || 'wider' === $t['size'] ? 'large' : 'medium_large' );
		$media = $img . ( $hero ? $spots : '' );
		if ( $hero && $cut ) {
			$src   = wp_get_attachment_image_src( $t['image'], 'full' );
			$w     = $src ? (int) $src[1] : 1;
			$h     = $src ? (int) $src[2] : 1;
			$media = '<div class="sc-tile__stage' . ( $w > $h ? ' is-wide' : '' ) . '" style="aspect-ratio: ' . $w . ' / ' . $h . '">' . $media . '</div>';
		}
		$over = $hero ? '<div class="sc-tile__over' . ( ! empty( $s['over_left'] ) ? ' is-left' : '' ) . ( $cut ? '' : ' is-panel' ) . '"><p class="brand-card__logo">' . nobil_brand_mark( $lead['logo'], $lead['name'] ) . '</p><h3 class="sc-title">' . esc_html( $lead_m['name'] ) . '</h3><p class="sc-lede">' . nobil_inline( $lead['profile'] ) . '</p></div>' : '';
		$grid .= '<figure class="sc-tile sc-tile--img' . ( $t['size'] ? ' sc-tile--' . esc_attr( $t['size'] ) : '' ) . ( $cut ? ' sc-tile--cut' : '' ) . ( ! empty( $t['dark'] ) ? ' on-dark' : '' ) . '"' . $pos_style( $t['pos'] ) . '>' . $media . ( $t['caption'] ? '<figcaption>' . nobil_inline( $t['caption'] ) . '</figcaption>' : '' ) . $over . '</figure>';
	} elseif ( 'num' === $type ) {
		$grid .= '<div class="sc-tile sc-tile--num">' . nobil_product_figure( $t ) . '</div>';
	} elseif ( 'badge' === $type ) {
		// the first badge is the bento's one accent; further badges are quiet notes (review 2026-11-19)
		$grid  .= '<div class="sc-tile sc-tile--badge' . ( $t['size'] ? ' sc-tile--' . esc_attr( $t['size'] ) : '' ) . ( $badge1 ? '' : ' is-quiet' ) . '"><p class="sc-tile__badge">' . nobil_inline( $t['title'] ) . '</p><p>' . nobil_inline( $t['text'] ) . '</p></div>';
		$badge1 = false;
	} else {
		$grid .= '<div class="sc-tile sc-tile--cta on-dark"><p class="sc-tile__ask">' . nobil_inline( $s['ask'] ) . '</p>' . $contact( 'Beratung anfragen' ) . $sheet( $lead_m ) . '</div>';
	}
}

$intro = implode( '', array_map( function ( $p ) {
	return '<p>' . nobil_inline( $p ) . '</p>';
}, nobil_lines( $s['intro'] ) ) );
?>
<section class="section showcase sc-bento<?php echo 'dark' === $look ? ' sc-bento--dark' : ''; ?>" id="module" aria-labelledby="module-title">
	<div class="container"><div class="section-head section-head--split section-head--top">
		<h2 id="module-title"><?php echo nobil_inline( $s['title'] ); ?></h2>
		<?php echo $intro ? '<div>' . $intro . '</div>' : ''; ?>
	</div></div>
	<div class="sc-bento__lead">
		<div class="sc-bento__band<?php echo 'dark' === $look ? ' on-dark' : ''; ?>">
			<div class="container">
				<?php echo $s['sc_eyebrow'] ? '<p class="eyebrow sc-bento__eyebrow">' . nobil_inline( $s['sc_eyebrow'] ) . '</p>' : ''; ?>
				<div class="sc-bento__grid<?php echo 'pano' === $look ? ' sc-bento__grid--pano' : ''; ?>">
					<?php echo $grid; ?>
				</div>
			</div>
		</div>
<?php if ( $others ) : ?>
		<ul class="sc-split__list sc-bento__more">
	<?php foreach ( $others as $i => $b ) : ?>
			<?php echo $other_band( $b, $i ); ?>
	<?php endforeach; ?>
		</ul>
<?php endif; ?>
	</div>
	<div class="container sc-foot">
		<?php echo $guide_html . $table_html . ( $note ? '<p class="products__note">' . nobil_inline( $note ) . '</p>' : '' ); ?>
	</div>
</section>
