<?php
/**
 * Header Template for Inner WordPress & WooCommerce Pages
 *
 * @package Peachy_Canvas
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$logo_url = get_template_directory_uri() . '/public/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp';
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-[#F2EDE7] text-[#3D2B22] antialiased' ); ?>>
<?php wp_body_open(); ?>

<div style="background:#2B1A12; color:#F5E6D8; font-size:12px; padding:8px 16px; text-align:center; border-bottom:1px solid rgba(201,168,106,0.3);">
	Handcrafted Original Canvas Art &nbsp;·&nbsp; Peachy Canvas by HK
</div>

<header style="background:rgba(242,237,231,0.96); border-bottom:1px solid rgba(217,184,160,0.6); position:sticky; top:0; z-index:40;">
	<div style="max-width:1280px; margin:0 auto; padding:12px 24px; display:flex; align-items:center; justify-content:space-between; gap:16px;">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="display:flex; align-items:center; gap:12px; text-decoration:none;">
			<div style="width:48px; height:48px; border-radius:9999px; overflow:hidden; border:1px solid #C9A86A; background:#fff; flex-shrink:0;">
				<img src="<?php echo esc_url( $logo_url ); ?>" alt="Peachy Canvas by HK" style="width:100%; height:100%; object-fit:cover;" />
			</div>
			<div style="display:flex; flex-direction:column;">
				<span class="font-script" style="font-size:32px; color:#2B1A12; line-height:1;">Peachy Canvas</span>
				<span class="font-by-hk" style="font-size:10px; color:#A88874; margin-top:-2px;">BY HK</span>
			</div>
		</a>

		<nav style="display:flex; align-items:center; gap:20px; font-size:14px; font-weight:500;">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="color:#2B1A12; text-decoration:none;">Gallery Home</a>
			<?php if ( function_exists( 'wc_get_page_permalink' ) ) : ?>
				<a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" style="color:#3D2B22; text-decoration:none;">Shop</a>
				<a href="<?php echo esc_url( wc_get_cart_url() ); ?>" style="background:#E8A08A; color:#fff; padding:8px 16px; border-radius:10px; text-decoration:none; font-size:12px; font-weight:600;">
					Cart (<?php echo class_exists( 'WooCommerce' ) && WC()->cart ? intval( WC()->cart->get_cart_contents_count() ) : 0; ?>)
				</a>
			<?php endif; ?>
		</nav>
	</div>
</header>
