<?php
/**
 * Peachy Canvas by HK Theme Functions and WooCommerce Integration
 *
 * @package Peachy_Canvas
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'PEACHY_CANVAS_VERSION', '1.0.0' );

/**
 * Theme setup: supports, menus, WooCommerce gallery & thumbnails.
 */
function peachy_canvas_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption' ) );
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 120,
			'width'       => 120,
			'flex-height' => true,
			'flex-width'  => true,
		)
	);

	// WooCommerce Support
	add_theme_support( 'woocommerce' );
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );

	register_nav_menus(
		array(
			'primary' => __( 'Primary Menu', 'peachy-canvas' ),
			'footer'  => __( 'Footer Menu', 'peachy-canvas' ),
		)
	);
}
add_action( 'after_setup_theme', 'peachy_canvas_setup' );

/**
 * Map WooCommerce category slug/name into Peachy Canvas app category key.
 */
function peachy_canvas_map_category( $product ) {
	$terms = get_the_terms( $product->get_id(), 'product_cat' );
	if ( is_array( $terms ) ) {
		foreach ( $terms as $term ) {
			$slug = strtolower( $term->slug . ' ' . $term->name );
			if ( strpos( $slug, 'calligraph' ) !== false || strpos( $slug, 'islamic' ) !== false || strpos( $slug, 'qur' ) !== false || strpos( $slug, 'ayat' ) !== false || strpos( $slug, 'surah' ) !== false ) {
				return array( 'calligraphy', $term->name );
			}
			if ( strpos( $slug, 'portrait' ) !== false || strpos( $slug, 'oil' ) !== false ) {
				return array( 'portraits', $term->name );
			}
			if ( strpos( $slug, 'resin' ) !== false || strpos( $slug, 'geode' ) !== false ) {
				return array( 'resin', $term->name );
			}
		}
		if ( ! empty( $terms[0] ) ) {
			return array( 'textured', $terms[0]->name );
		}
	}
	return array( 'textured', 'Original Canvas Art' );
}

/**
 * Collect published WooCommerce products to hydrate the frontend showcase.
 */
function peachy_canvas_get_woo_products() {
	if ( ! class_exists( 'WooCommerce' ) || ! function_exists( 'wc_get_products' ) ) {
		return array();
	}

	$wc_products = wc_get_products(
		array(
			'status' => 'publish',
			'limit'  => 48,
			'orderby' => 'menu_order',
			'order'  => 'ASC',
		)
	);

	$currency_code = function_exists( 'get_woocommerce_currency' ) ? get_woocommerce_currency() : 'PKR';
	$items         = array();

	foreach ( $wc_products as $wc_product ) {
		$raw_price = (float) $wc_product->get_price();
		if ( $raw_price <= 0 ) {
			$raw_price = (float) $wc_product->get_regular_price();
		}

		$price_pkr = ( 'USD' === $currency_code ) ? round( $raw_price * 278 ) : round( $raw_price > 0 ? $raw_price : 24500 );
		$price_usd = ( 'USD' === $currency_code ) ? round( $raw_price > 0 ? $raw_price : 120 ) : max( 45, round( $price_pkr / 278 ) );

		$image_id  = $wc_product->get_image_id();
		$image_url = $image_id ? wp_get_attachment_image_url( $image_id, 'large' ) : '';
		if ( ! $image_url ) {
			$image_url = get_template_directory_uri() . '/src/assets/images/art_calligraphy_gold_leaf_1793871165429.jpg';
		}

		list( $cat_key, $cat_label ) = peachy_canvas_map_category( $wc_product );

		$short_desc = wp_strip_all_tags( $wc_product->get_short_description() );
		$full_desc  = wp_strip_all_tags( $wc_product->get_description() );
		if ( empty( $short_desc ) && ! empty( $full_desc ) ) {
			$short_desc = wp_trim_words( $full_desc, 22 );
		}

		$items[] = array(
			'id'            => 'wc-' . $wc_product->get_id(),
			'wooId'         => $wc_product->get_id(),
			'title'         => $wc_product->get_name(),
			'category'      => $cat_key,
			'categoryLabel' => $cat_label,
			'pricePKR'      => $price_pkr,
			'priceUSD'      => $price_usd,
			'dimensions'    => $wc_product->get_attribute( 'dimensions' ) ? $wc_product->get_attribute( 'dimensions' ) : '30" x 40"',
			'description'   => $short_desc ? $short_desc : 'Handcrafted original canvas art by Peachy Canvas by HK.',
			'story'         => $full_desc ? $full_desc : $short_desc,
			'materials'     => array( '380 GSM Belgian linen canvas', 'Heavy-body archival pigments', '24K gold leaf / studio varnish' ),
			'image'         => $image_url,
			'inStock'       => $wc_product->is_in_stock(),
			'leadTime'      => '5–7 business days (Handcrafted to order)',
			'rating'        => $wc_product->get_average_rating() > 0 ? (float) $wc_product->get_average_rating() : 4.95,
			'reviewsCount'  => $wc_product->get_review_count() > 0 ? (int) $wc_product->get_review_count() : 18,
			'featured'      => $wc_product->is_featured(),
			'permalink'     => get_permalink( $wc_product->get_id() ),
		);
	}

	return $items;
}

/**
 * Enqueue Google Fonts, theme stylesheet, and compiled React Showcase bundle.
 */
function peachy_canvas_enqueue_assets() {
	// Google Fonts matching exact brand guidelines
	wp_enqueue_style(
		'peachy-canvas-fonts',
		'https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap',
		array(),
		null
	);

	// Base Theme Stylesheet
	wp_enqueue_style(
		'peachy-canvas-style',
		get_stylesheet_uri(),
		array( 'peachy-canvas-fonts' ),
		PEACHY_CANVAS_VERSION
	);

	// Enqueue compiled Interactive App Bundle on front page or home showcase
	if ( is_front_page() || is_home() ) {
		$bundle_css_path = get_template_directory() . '/assets/wp-bundle/peachy-app.css';
		$bundle_js_path  = get_template_directory() . '/assets/wp-bundle/peachy-app.js';

		if ( file_exists( $bundle_css_path ) ) {
			wp_enqueue_style(
				'peachy-canvas-app-css',
				get_template_directory_uri() . '/assets/wp-bundle/peachy-app.css',
				array( 'peachy-canvas-fonts' ),
				filemtime( $bundle_css_path )
			);
		}

		if ( file_exists( $bundle_js_path ) ) {
			wp_enqueue_script(
				'peachy-canvas-app-js',
				get_template_directory_uri() . '/assets/wp-bundle/peachy-app.js',
				array(),
				filemtime( $bundle_js_path ),
				true
			);

			$wp_currency = 'PKR';
			if ( function_exists( 'get_woocommerce_currency' ) && 'USD' === get_woocommerce_currency() ) {
				$wp_currency = 'USD';
			}

			$wp_data = array(
				'themeUrl'    => get_template_directory_uri(),
				'siteUrl'     => home_url( '/' ),
				'siteName'    => get_bloginfo( 'name' ),
				'ajaxUrl'     => admin_url( 'admin-ajax.php' ),
				'wooActive'   => class_exists( 'WooCommerce' ),
				'cartUrl'     => function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/cart/' ),
				'checkoutUrl' => function_exists( 'wc_get_checkout_url' ) ? wc_get_checkout_url() : home_url( '/checkout/' ),
				'shopUrl'     => function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' ),
				'currency'    => $wp_currency,
				'products'    => peachy_canvas_get_woo_products(),
			);

			wp_add_inline_script(
				'peachy-canvas-app-js',
				'window.PEACHY_WP_DATA = ' . wp_json_encode( $wp_data ) . ';',
				'before'
			);
		}
	}
}
add_action( 'wp_enqueue_scripts', 'peachy_canvas_enqueue_assets' );

/**
 * Mark peachy-canvas-app-js as ES module so Vite bundle loads cleanly.
 */
function peachy_canvas_script_type_module( $tag, $handle, $src ) {
	if ( 'peachy-canvas-app-js' === $handle ) {
		return '<script type="module" src="' . esc_url( $src ) . '"></script>' . "\n";
	}
	return $tag;
}
add_filter( 'script_tag', 'peachy_canvas_script_type_module', 10, 3 );
