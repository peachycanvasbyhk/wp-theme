<?php
/**
 * Peachy Canvas by HK Theme Functions and WooCommerce Integration
 *
 * @package Peachy_Canvas
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'PEACHY_CANVAS_VERSION', '2.2.0' );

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
			if ( strpos( $slug, 'botanical' ) !== false || strpos( $slug, 'floral' ) !== false || strpos( $slug, 'flower' ) !== false || strpos( $slug, 'magnolia' ) !== false || strpos( $slug, 'leaf' ) !== false ) {
				return array( 'botanical', $term->name );
			}
		}
		if ( ! empty( $terms[0] ) ) {
			return array( 'textured', $terms[0]->name );
		}
	}
	return array( 'textured', '3D Plaster & Oceans' );
}

/**
 * Sideload a theme image from /public into the WordPress Media Library (hash-aware so re-cropped art updates cleanly).
 */
function peachy_canvas_sideload_theme_image( $relative_path, $title = '' ) {
	if ( empty( $relative_path ) ) {
		return 0;
	}

	$normalized_rel = '/' . ltrim( $relative_path, '/' );
	$source_file    = get_template_directory() . '/public' . $normalized_rel;
	if ( ! file_exists( $source_file ) ) {
		$fallback_file = get_template_directory() . $normalized_rel;
		if ( file_exists( $fallback_file ) ) {
			$source_file = $fallback_file;
		} else {
			return 0;
		}
	}

	$file_hash = @md5_file( $source_file );
	$existing  = get_posts(
		array(
			'post_type'      => 'attachment',
			'post_status'    => 'inherit',
			'posts_per_page' => 1,
			'fields'         => 'ids',
			'meta_key'       => '_peachy_source_path',
			'meta_value'     => $normalized_rel,
		)
	);

	if ( ! empty( $existing[0] ) ) {
		$existing_id   = (int) $existing[0];
		$existing_hash = get_post_meta( $existing_id, '_peachy_file_hash', true );
		if ( $file_hash && $existing_hash === $file_hash ) {
			return $existing_id;
		}
		// Detach old source marker so the re-cropped borderless artwork is freshly uploaded
		delete_post_meta( $existing_id, '_peachy_source_path' );
	}

	$upload_dir = wp_upload_dir();
	if ( ! empty( $upload_dir['error'] ) ) {
		return 0;
	}

	$filename  = wp_unique_filename( $upload_dir['path'], basename( $source_file ) );
	$dest_file = trailingslashit( $upload_dir['path'] ) . $filename;

	if ( ! @copy( $source_file, $dest_file ) ) {
		return 0;
	}

	$filetype = wp_check_filetype( $filename, null );
	$attach   = array(
		'post_mime_type' => $filetype['type'] ? $filetype['type'] : 'image/jpeg',
		'post_title'     => $title ? sanitize_text_field( $title ) : sanitize_file_name( pathinfo( $filename, PATHINFO_FILENAME ) ),
		'post_content'   => '',
		'post_status'    => 'inherit',
	);

	$attach_id = wp_insert_attachment( $attach, $dest_file );
	if ( is_wp_error( $attach_id ) || ! $attach_id ) {
		return 0;
	}

	if ( ! function_exists( 'wp_generate_attachment_metadata' ) ) {
		require_once ABSPATH . 'wp-admin/includes/image.php';
	}

	$attach_data = wp_generate_attachment_metadata( $attach_id, $dest_file );
	if ( ! is_wp_error( $attach_data ) && ! empty( $attach_data ) ) {
		wp_update_attachment_metadata( $attach_id, $attach_data );
	}

	update_post_meta( $attach_id, '_peachy_source_path', $normalized_rel );
	if ( $file_hash ) {
		update_post_meta( $attach_id, '_peachy_file_hash', $file_hash );
	}
	return (int) $attach_id;
}

/**
 * Ensure WooCommerce product_cat exists and return its term ID.
 */
function peachy_canvas_get_or_create_category( $category_label, $category_slug ) {
	if ( ! taxonomy_exists( 'product_cat' ) ) {
		return 0;
	}

	$slug = sanitize_title( $category_slug ? $category_slug : $category_label );
	$term = get_term_by( 'slug', $slug, 'product_cat' );
	if ( ! $term ) {
		$term = get_term_by( 'name', $category_label, 'product_cat' );
	}

	if ( $term && ! is_wp_error( $term ) ) {
		return (int) $term->term_id;
	}

	$created = wp_insert_term(
		sanitize_text_field( $category_label ),
		'product_cat',
		array( 'slug' => $slug )
	);

	if ( is_wp_error( $created ) ) {
		return 0;
	}

	return (int) $created['term_id'];
}

/**
 * Count how many published WooCommerce products currently match our catalog seed SKUs.
 */
function peachy_canvas_get_seed_items() {
	$seed_file = get_template_directory() . '/inc/catalog-seed.json';
	if ( ! file_exists( $seed_file ) ) {
		return array();
	}
	$raw_json = file_get_contents( $seed_file );
	$items    = json_decode( $raw_json, true );
	return is_array( $items ) ? $items : array();
}

function peachy_canvas_get_synced_woo_count( $items = null ) {
	if ( ! class_exists( 'WooCommerce' ) || ! function_exists( 'wc_get_product_id_by_sku' ) ) {
		return 0;
	}
	if ( null === $items ) {
		$items = peachy_canvas_get_seed_items();
	}
	$count = 0;
	foreach ( $items as $item ) {
		if ( empty( $item['sku'] ) ) {
			continue;
		}
		$sku = 'peachy-' . sanitize_title( $item['sku'] );
		$id  = wc_get_product_id_by_sku( $sku );
		if ( $id && 'publish' === get_post_status( $id ) ) {
			$count++;
		}
	}
	return $count;
}

/**
 * Import a single batch (or full set when $limit === 0) of artworks into WooCommerce + Media Library.
 * Chunking prevents PHP 30s/60s timeouts on shared WordPress hosts when generating image thumbnails.
 */
function peachy_canvas_sync_woo_batch( $offset = 0, $limit = 4, $force = true ) {
	if ( ! class_exists( 'WooCommerce' ) || ! class_exists( 'WC_Product_Simple' ) || ! function_exists( 'wc_get_product_id_by_sku' ) ) {
		return array(
			'status'    => 'skipped',
			'message'   => 'WooCommerce plugin is not active.',
			'processed' => 0,
			'total'     => 0,
			'created'   => 0,
			'updated'   => 0,
			'done'      => true,
			'errors'    => array( 'WooCommerce is not active.' ),
		);
	}

	if ( function_exists( 'set_time_limit' ) ) {
		@set_time_limit( 180 );
	}
	@ini_set( 'memory_limit', '256M' );

	$items = peachy_canvas_get_seed_items();
	$total = count( $items );
	if ( 0 === $total ) {
		return array(
			'status'    => 'missing_seed',
			'message'   => 'inc/catalog-seed.json is missing or empty.',
			'processed' => 0,
			'total'     => 0,
			'created'   => 0,
			'updated'   => 0,
			'done'      => true,
			'errors'    => array( 'Catalog seed file missing.' ),
		);
	}

	$offset = max( 0, (int) $offset );
	$slice  = ( $limit > 0 ) ? array_slice( $items, $offset, (int) $limit, true ) : $items;

	$store_currency = function_exists( 'get_woocommerce_currency' ) ? get_woocommerce_currency() : 'PKR';
	$created_count  = 0;
	$updated_count  = 0;
	$errors         = array();

	$cat_slug_map = array(
		'calligraphy' => 'islamic-calligraphy',
		'botanical'   => '3d-botanical-florals',
		'textured'    => '3d-plaster-oceans',
	);

	foreach ( $slice as $index => $item ) {
		if ( empty( $item['sku'] ) || empty( $item['title'] ) ) {
			continue;
		}

		try {
			$sku         = 'peachy-' . sanitize_title( $item['sku'] );
			$existing_id = wc_get_product_id_by_sku( $sku );

			if ( $existing_id && ! $force ) {
				$existing_product = wc_get_product( $existing_id );
				if ( $existing_product && ! $existing_product->get_image_id() && ! empty( $item['image'] ) ) {
					$img_id = peachy_canvas_sideload_theme_image( $item['image'], $item['title'] );
					if ( $img_id ) {
						$existing_product->set_image_id( $img_id );
						$existing_product->save();
						$updated_count++;
					}
				}
				continue;
			}

			$wc_product = $existing_id ? wc_get_product( $existing_id ) : new WC_Product_Simple();
			if ( ! $wc_product ) {
				$wc_product = new WC_Product_Simple();
			}

			$price_val = ( 'USD' === $store_currency )
				? (float) ( isset( $item['priceUSD'] ) ? $item['priceUSD'] : 120 )
				: (float) ( isset( $item['pricePKR'] ) ? $item['pricePKR'] : 24500 );

			$wc_product->set_name( sanitize_text_field( $item['title'] ) );
			$wc_product->set_sku( $sku );
			$wc_product->set_status( 'publish' );
			$wc_product->set_catalog_visibility( 'visible' );
			$wc_product->set_regular_price( (string) $price_val );
			$wc_product->set_price( (string) $price_val );
			$wc_product->set_manage_stock( false );
			$wc_product->set_stock_status( 'instock' );
			$wc_product->set_featured( ! empty( $item['featured'] ) );
			$wc_product->set_menu_order( $index + 1 );

			if ( ! empty( $item['description'] ) ) {
				$wc_product->set_short_description( wp_kses_post( $item['description'] ) );
			}
			if ( ! empty( $item['story'] ) ) {
				$wc_product->set_description( wp_kses_post( $item['story'] ) );
			} elseif ( ! empty( $item['description'] ) ) {
				$wc_product->set_description( wp_kses_post( $item['description'] ) );
			}

			$cat_key   = isset( $item['category'] ) ? sanitize_key( $item['category'] ) : 'textured';
			$cat_label = isset( $item['categoryLabel'] ) ? $item['categoryLabel'] : '3D Plaster & Oceans';
			$cat_slug  = isset( $cat_slug_map[ $cat_key ] ) ? $cat_slug_map[ $cat_key ] : sanitize_title( $cat_label );
			$term_id   = peachy_canvas_get_or_create_category( $cat_label, $cat_slug );
			if ( $term_id ) {
				$wc_product->set_category_ids( array( $term_id ) );
			}

			if ( ! empty( $item['dimensions'] ) && class_exists( 'WC_Product_Attribute' ) ) {
				$attr = new WC_Product_Attribute();
				$attr->set_name( 'dimensions' );
				$attr->set_options( array( sanitize_text_field( $item['dimensions'] ) ) );
				$attr->set_visible( true );
				$attr->set_variation( false );
				$wc_product->set_attributes( array( $attr ) );
			}

			if ( ! empty( $item['image'] ) ) {
				$img_id = peachy_canvas_sideload_theme_image( $item['image'], $item['title'] );
				if ( $img_id ) {
					$wc_product->set_image_id( $img_id );
				} else {
					$errors[] = 'Image missing/unwritable for ' . $sku;
				}
			}

			$saved_id = $wc_product->save();
			if ( $saved_id ) {
				if ( $existing_id ) {
					$updated_count++;
				} else {
					$created_count++;
				}
			} else {
				$errors[] = 'Failed to save ' . $sku;
			}
		} catch ( \Throwable $e ) {
			$errors[] = $item['sku'] . ': ' . $e->getMessage();
		}
	}

	$processed = min( $total, $offset + count( $slice ) );
	$done      = ( $processed >= $total || 0 === $limit );

	if ( $done ) {
		// Clean out retired demo/placeholder SKUs prefixed with peachy- no longer in catalog-seed.json
		$valid_skus = array();
		foreach ( $items as $seed_item ) {
			if ( ! empty( $seed_item['sku'] ) ) {
				$valid_skus[] = 'peachy-' . sanitize_title( $seed_item['sku'] );
			}
		}
		if ( function_exists( 'wc_get_products' ) && ! empty( $valid_skus ) ) {
			$all_peachy_products = wc_get_products(
				array(
					'status' => array( 'publish', 'pending', 'private' ),
					'limit'  => -1,
				)
			);
			foreach ( $all_peachy_products as $wc_item ) {
				$item_sku = (string) $wc_item->get_sku();
				if ( strpos( $item_sku, 'peachy-' ) === 0 && ! in_array( $item_sku, $valid_skus, true ) ) {
					wp_trash_post( $wc_item->get_id() );
				}
			}
		}

		update_option( 'peachy_woo_catalog_v5_done', time(), false );
		update_option(
			'peachy_woo_catalog_stats',
			array(
				'total'  => $total,
				'synced' => current_time( 'mysql' ),
			),
			false
		);
	}

	return array(
		'status'    => 'ok',
		'offset'    => $processed,
		'processed' => $processed,
		'total'     => $total,
		'created'   => $created_count,
		'updated'   => $updated_count,
		'done'      => $done,
		'errors'    => $errors,
	);
}

/**
 * Legacy wrapper for synchronous CLI / fallback sync.
 */
function peachy_canvas_sync_woo_catalog( $force = false ) {
	return peachy_canvas_sync_woo_batch( 0, 0, $force );
}

/**
 * Reset completion flag on theme activation/switch so admin sees real import status.
 */
add_action(
	'after_switch_theme',
	function() {
		delete_option( 'peachy_woo_catalog_v4_done' );
		delete_option( 'peachy_woo_catalog_v5_done' );
	}
);

/**
 * AJAX chunked importer endpoint (4 artworks per request — never times out on shared hosting).
 */
function peachy_canvas_ajax_sync_woo_batch() {
	check_ajax_referer( 'peachy_sync_woo_nonce', 'nonce' );
	if ( ! current_user_can( 'manage_woocommerce' ) ) {
		wp_send_json_error( array( 'message' => 'Permission denied.' ), 403 );
	}

	$offset = isset( $_POST['offset'] ) ? (int) $_POST['offset'] : 0;
	$force  = ! isset( $_POST['force'] ) || '1' === (string) wp_unslash( $_POST['force'] );
	$result = peachy_canvas_sync_woo_batch( $offset, 4, $force );
	wp_send_json_success( $result );
}
add_action( 'wp_ajax_peachy_sync_woo_batch', 'peachy_canvas_ajax_sync_woo_batch' );

/**
 * Manual admin redirect trigger (?peachy_sync_woo=1&_wpnonce=...) -> redirects to Products page and auto-runs chunked importer.
 */
function peachy_canvas_handle_admin_sync_request() {
	if ( ! is_admin() || ! isset( $_GET['peachy_sync_woo'] ) ) {
		return;
	}
	if ( ! current_user_can( 'manage_woocommerce' ) ) {
		return;
	}
	if ( isset( $_GET['_wpnonce'] ) && ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_GET['_wpnonce'] ) ), 'peachy_sync_woo_nonce' ) ) {
		return;
	}

	wp_safe_redirect( admin_url( 'edit.php?post_type=product&peachy_autostart_import=1' ) );
	exit;
}
add_action( 'admin_init', 'peachy_canvas_handle_admin_sync_request' );

/**
 * Admin Notice showing ACCURATE live WooCommerce product count + 1-click chunked AJAX importer with progress bar.
 */
function peachy_canvas_admin_woo_notice() {
	if ( ! current_user_can( 'manage_woocommerce' ) || ! class_exists( 'WooCommerce' ) ) {
		return;
	}

	$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
	if ( $screen && ! in_array( $screen->id, array( 'dashboard', 'themes', 'edit-product', 'plugins' ), true ) ) {
		return;
	}

	$items        = peachy_canvas_get_seed_items();
	$total        = count( $items );
	$synced_count = peachy_canvas_get_synced_woo_count( $items );
	$nonce        = wp_create_nonce( 'peachy_sync_woo_nonce' );
	$autostart    = isset( $_GET['peachy_autostart_import'] ) && '1' === (string) wp_unslash( $_GET['peachy_autostart_import'] );
	$is_complete  = ( $total > 0 && $synced_count >= $total );

	if ( $is_complete && ! $autostart && ( ! $screen || 'edit-product' !== $screen->id ) ) {
		return;
	}

	$notice_class = $is_complete ? 'notice-success is-dismissible' : 'notice-warning';
	$heading      = $is_complete
		? sprintf( 'Peachy Canvas Studio: All %d / %d artworks are published in WooCommerce.', $synced_count, $total )
		: sprintf( 'Peachy Canvas Studio: %d / %d artworks are uploaded in WooCommerce.', $synced_count, $total );
	$btn_label    = $is_complete
		? 'Re-sync Catalog & Images'
		: sprintf( 'Import All %d Artworks Now', $total );
	?>
	<div class="notice <?php echo esc_attr( $notice_class ); ?>" id="peachy-woo-sync-box" style="padding:12px 16px;">
		<p style="margin:0 0 8px; display:flex; flex-wrap:wrap; align-items:center; gap:12px;">
			<strong id="peachy-woo-sync-heading"><?php echo esc_html( $heading ); ?></strong>
			<button type="button" id="peachy-woo-sync-btn" class="button <?php echo $is_complete ? 'button-secondary' : 'button-primary'; ?>">
				<?php echo esc_html( $btn_label ); ?>
			</button>
		</p>
		<div id="peachy-woo-progress-wrap" style="display:none; max-width:520px; margin-top:6px;">
			<div style="background:#e5e5e5; height:8px; width:100%; overflow:hidden;">
				<div id="peachy-woo-progress-bar" style="background:#C9A86A; height:100%; width:0%; transition:width 0.25s ease;"></div>
			</div>
			<p id="peachy-woo-progress-text" style="margin:6px 0 0; font-size:12px; color:#444;"></p>
		</div>
	</div>
	<script>
	(function() {
		var btn = document.getElementById('peachy-woo-sync-btn');
		var heading = document.getElementById('peachy-woo-sync-heading');
		var wrap = document.getElementById('peachy-woo-progress-wrap');
		var bar = document.getElementById('peachy-woo-progress-bar');
		var txt = document.getElementById('peachy-woo-progress-text');
		var ajaxUrl = <?php echo wp_json_encode( admin_url( 'admin-ajax.php' ) ); ?>;
		var nonce = <?php echo wp_json_encode( $nonce ); ?>;
		var totalItems = <?php echo (int) $total; ?>;
		var autoStart = <?php echo $autostart ? 'true' : 'false'; ?>;
		var running = false;

		function runBatch(offset, createdTotal, updatedTotal, errorList, retries) {
			var body = new URLSearchParams();
			body.append('action', 'peachy_sync_woo_batch');
			body.append('nonce', nonce);
			body.append('offset', String(offset));
			body.append('force', '1');

			fetch(ajaxUrl, {
				method: 'POST',
				credentials: 'same-origin',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
				body: body.toString()
			})
			.then(function(r) { return r.json(); })
			.then(function(res) {
				if (!res || !res.success || !res.data) {
					throw new Error((res && res.data && res.data.message) ? res.data.message : 'Unexpected server response');
				}
				var d = res.data;
				var created = createdTotal + (d.created || 0);
				var updated = updatedTotal + (d.updated || 0);
				var errs = errorList.concat(d.errors || []);
				var pct = d.total > 0 ? Math.round((d.processed / d.total) * 100) : 100;

				bar.style.width = pct + '%';
				txt.textContent = 'Importing ' + d.processed + ' / ' + d.total + ' artworks (' + created + ' created, ' + updated + ' updated)... Please keep this tab open.';

				if (!d.done) {
					runBatch(d.offset, created, updated, errs, 0);
				} else {
					running = false;
					btn.disabled = false;
					btn.textContent = 'Re-sync Catalog & Images';
					heading.textContent = 'Peachy Canvas Studio: Finished syncing ' + d.total + ' artworks (' + created + ' created, ' + updated + ' updated).';
					txt.textContent = errs.length > 0
						? 'Completed with ' + errs.length + ' image warning(s): ' + errs.slice(0, 3).join(' | ')
						: 'All artworks and high-res images are now live in WooCommerce. Refreshing Products list...';
					if (errs.length === 0) {
						setTimeout(function() { window.location.href = <?php echo wp_json_encode( admin_url( 'edit.php?post_type=product' ) ); ?>; }, 1200);
					}
				}
			})
			.catch(function(err) {
				if (retries < 2) {
					txt.textContent = 'Server busy, retrying batch at item ' + (offset + 1) + '...';
					setTimeout(function() { runBatch(offset, createdTotal, updatedTotal, errorList, retries + 1); }, 1800);
				} else {
					running = false;
					btn.disabled = false;
					btn.textContent = 'Retry Import';
					txt.textContent = 'Import paused at item ' + (offset + 1) + ': ' + err.message;
				}
			});
		}

		function startImport() {
			if (running) return;
			running = true;
			btn.disabled = true;
			btn.textContent = 'Importing...';
			wrap.style.display = 'block';
			bar.style.width = '2%';
			txt.textContent = 'Starting batch import of ' + totalItems + ' artworks...';
			runBatch(0, 0, 0, [], 0);
		}

		if (btn) {
			btn.addEventListener('click', startImport);
		}
		if (autoStart) {
			startImport();
		}
	})();
	</script>
	<?php
}
add_action( 'admin_notices', 'peachy_canvas_admin_woo_notice' );

/**
 * Collect published WooCommerce products to hydrate the frontend showcase.
 */
function peachy_canvas_get_woo_products() {
	if ( ! class_exists( 'WooCommerce' ) || ! function_exists( 'wc_get_products' ) ) {
		return array();
	}

	$wc_products = wc_get_products(
		array(
			'status'  => 'publish',
			'limit'   => 150,
			'orderby' => 'menu_order',
			'order'   => 'ASC',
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
			$image_url = get_template_directory_uri() . '/public/assets/clean/pc-usri-yusra-obsidian.jpg';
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
