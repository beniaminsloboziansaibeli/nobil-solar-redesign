<?php
/**
 * The services (six on the house + Notstrom, menus only) — ONE source for the „Leistungen" mega panel, the mobile drawer, the footer fallback, the house explorer
 * (Home) and the solution list (Über uns). Edited under „Nobil – Einstellungen → Leistungen"; until that list is filled,
 * the prototype set below is used. Key figures = docs/CONTENT.md (owner 2026-10-25: Wärmepumpe bis zu 75 %, Speicher bis
 * zu 85 % Eigenverbrauch — the prototype header still had the older 60 % / +30 %).
 *
 * Each service: title, path, part (house explorer anchor), pre/num/label (+ kpi = the composed line), desc,
 * image (menu: theme asset [name, w, h] or image_id), photo (explorer: theme asset [name, w, h] or photo_id), photo_pos, icon.
 */

defined( 'ABSPATH' ) || exit;

function nobil_services() {
	static $services = null;
	if ( null !== $services ) {
		return $services;
	}
	$rows     = function_exists( 'get_field' ) ? get_field( 'services', 'nobil' ) : null;
	$services = array();
	if ( $rows ) {
		foreach ( $rows as $row ) {
			$services[] = nobil_service_kpi( array(
				'title'     => $row['title'],
				'path'      => $row['page'] ? wp_make_link_relative( get_permalink( $row['page'] ) ) : '/',
				'part'      => $row['part'],
				'pre'       => $row['pre'],
				'num'       => $row['num'],
				'label'     => $row['label'],
				'desc'      => $row['desc'],
				'image_id'  => $row['image'],
				'photo_id'  => $row['photo'],
				'photo_pos' => $row['photo_pos'],
				'icon'      => 'clock',
			) );
		}
		return $services;
	}
	foreach ( nobil_services_default() as $service ) {
		$services[] = nobil_service_kpi( $service );
	}
	return $services;
}

/** Services in the order of the house (explorer pins, Über uns list): pv, wp, kl, wb, sp, ems. */
function nobil_services_by_part() {
	$list = array();
	foreach ( array( 'pv', 'wp', 'kl', 'wb', 'sp', 'ems' ) as $part ) {
		foreach ( nobil_services() as $service ) {
			if ( isset( $service['part'] ) && $service['part'] === $part ) {
				$list[] = $service;
			}
		}
	}
	return $list;
}

/** „bis zu 70 % Eigenstrom" · „+30 % …" · „Perfektes Raumklima" (prototype kpi()). */
function nobil_service_kpi( $service ) {
	$pre             = (string) $service['pre'];
	$service['kpi']  = '' !== (string) $service['num']
		? ( $pre && '+' !== $pre ? $pre . ' ' : $pre ) . $service['num'] . ' % ' . $service['label']
		: $service['label'];
	return $service;
}

/** Prototype set (prototype/header.html + tools/proto/home-data.mjs S), menu order. */
function nobil_services_default() {
	return array(
		array(
			'title' => 'Photovoltaik', 'path' => '/photovoltaik/', 'part' => 'pv',
			'pre' => 'bis zu', 'num' => '70', 'label' => 'Eigenstrom', 'desc' => 'Mehr eigene Energie das ganze Jahr über.',
			'image' => array( 'products/pv-module-full-black', 1288, 1800 ), 'photo' => array( 'services/pv-haus-1280', 1280, 715 ), 'photo_pos' => '72%',
		),
		array(
			'title' => 'Stromspeicher', 'path' => '/stromspeicher/', 'part' => 'sp',
			'pre' => 'bis zu', 'num' => '85', 'label' => 'Eigenverbrauch', 'desc' => 'Nutzen Sie die Sonne auch abends und nachts.',
			'image' => array( 'products/fronius-reserva', 1200, 1200 ), 'photo' => array( 'services/speicher-1280', 1280, 715 ), 'photo_pos' => '64%',
		),
		array(
			'title' => 'Wärmepumpe', 'path' => '/warmepumpen/', 'part' => 'wp',
			'pre' => 'bis zu', 'num' => '75', 'label' => 'weniger Heizkosten', 'desc' => 'Energieeffizient heizen &amp; maximaler Komfort.',
			'image' => array( 'products/bosch-compress-5800i', 1200, 874 ), 'photo' => array( 'services/waermepumpe-1280', 1280, 715 ), 'photo_pos' => '56%',
		),
		array(
			'title' => 'Klimaanlage', 'path' => '/klimaange/', 'part' => 'kl',
			'pre' => '', 'num' => '', 'label' => 'Perfektes Raumklima', 'desc' => 'Intelligente Steuerung für maximale Effizienz und geringeren Stromverbrauch.',
			'image' => array( 'products/bosch-climate-7000i-innen', 1160, 400 ), 'photo' => array( 'services/klimaanlage-1280', 1280, 715 ), 'photo_pos' => '70%',
		),
		array(
			'title' => 'Wallbox', 'path' => '/wallbox/', 'part' => 'wb',
			'pre' => '', 'num' => '100', 'label' => 'Sonne fürs Auto', 'desc' => 'Laden Sie Ihr Elektroauto mit Sonnenenergie.',
			'image' => array( 'products/fronius-wattpilot-flex', 1200, 1200 ), 'photo' => array( 'services/wallbox-1280', 1280, 723 ), 'photo_pos' => '66%',
		),
		array(
			'title' => 'Energiemanagement', 'path' => '/energiemanagement/', 'part' => 'ems',
			'pre' => 'bis zu', 'num' => '15', 'label' => 'Strom sparen', 'desc' => 'Intelligente Steuerung und 24/7-Monitoring.',
			'icon' => 'clock', 'photo' => array( 'services/energiemanagement-1280', 1280, 848 ), 'photo_pos' => '60%',
		),
		array( // 2026-11-13 (user): 7th service, menus only — part „ns" is not on the house (explorer, Über uns list)
			'title' => 'Notstrom', 'path' => '/notstrom/', 'part' => 'ns',
			'pre' => '', 'num' => '', 'label' => '0 ms Unterbrechung', 'desc' => 'Notstrom ohne Unterbrechung mit dem Sigen Energy Gateway.',
			'image' => array( 'products/sigen-energy-gateway', 1200, 1200 ), 'photo' => array( 'services/notstrom-1280', 1280, 626 ), 'photo_pos' => '64%',
		),
	);
}

/** Mega-panel image of a service: media-library image, theme asset, or the icon. */
function nobil_service_image( $service ) {
	if ( ! empty( $service['image_id'] ) ) {
		return nobil_image( $service['image_id'], 'medium', array( 'alt' => '' ) );
	}
	if ( ! empty( $service['image'] ) ) {
		return nobil_picture( $service['image'][0], $service['image'][1], $service['image'][2] );
	}
	return nobil_icon( ! empty( $service['icon'] ) ? $service['icon'] : 'clock' );
}
