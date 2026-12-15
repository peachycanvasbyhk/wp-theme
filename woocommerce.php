<?php
/**
 * WooCommerce Archive & Single Product Template
 *
 * @package Peachy_Canvas
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<main class="peachy-wp-main">
	<div class="peachy-wp-card">
		<?php if ( function_exists( 'woocommerce_content' ) ) : ?>
			<?php woocommerce_content(); ?>
		<?php endif; ?>
	</div>
</main>

<?php
get_footer();
