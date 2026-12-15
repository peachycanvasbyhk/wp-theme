<?php
/**
 * Footer Template for Inner WordPress & WooCommerce Pages
 *
 * @package Peachy_Canvas
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$logo_url = get_template_directory_uri() . '/public/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp';
?>

<footer style="background:#2B1A12; color:#F5E6D8; padding:48px 24px 32px; border-top:2px solid rgba(201,168,106,0.4);">
	<div style="max-width:1200px; margin:0 auto; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:24px;">
		<div style="display:flex; align-items:center; gap:14px;">
			<div style="width:50px; height:50px; border-radius:9999px; overflow:hidden; border:1px solid #C9A86A; background:#fff; flex-shrink:0;">
				<img src="<?php echo esc_url( $logo_url ); ?>" alt="Peachy Canvas by HK" style="width:100%; height:100%; object-fit:cover;" />
			</div>
			<div>
				<div class="font-script" style="font-size:30px; color:#fff; line-height:1;">Peachy Canvas</div>
				<div class="font-by-hk" style="font-size:10px; color:#C9A86A;">BY HK</div>
			</div>
		</div>

		<div style="display:flex; gap:16px; font-size:12px;">
			<a href="https://www.instagram.com/peachycanvasbyhk/" target="_blank" rel="noopener noreferrer" style="color:#F5E6D8; text-decoration:none;">Instagram</a>
			<a href="https://www.facebook.com/peachycanvasbyhk/" target="_blank" rel="noopener noreferrer" style="color:#F5E6D8; text-decoration:none;">Facebook</a>
			<a href="https://www.pinterest.com/peachycanvasbyhk/" target="_blank" rel="noopener noreferrer" style="color:#F5E6D8; text-decoration:none;">Pinterest</a>
			<a href="mailto:peachycanvasbyhk@gmail.com" style="color:#E8A08A; text-decoration:none;">peachycanvasbyhk@gmail.com</a>
		</div>
	</div>

	<div style="max-width:1200px; margin:24px auto 0; padding-top:20px; border-top:1px solid rgba(201,168,106,0.2); font-size:11px; color:rgba(245,230,216,0.65); text-align:center;">
		&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> Peachy Canvas by HK. All rights reserved. Handcrafted original art.
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
