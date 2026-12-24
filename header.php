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
<body <?php body_class( 'bg-black text-[#EAE4D9] antialiased' ); ?>>
<?php wp_body_open(); ?>

<div style="background:#0A0908; color:#A89F92; font-size:10.5px; letter-spacing:0.2em; text-transform:uppercase; padding:8px 16px; text-align:center; border-bottom:1px solid rgba(244,239,230,0.1);">
	Handcrafted Original Canvas Art &nbsp;·&nbsp; Peachy Canvas by HK
</div>

<header style="background:rgba(0,0,0,0.88); backdrop-filter:blur(12px); border-bottom:1px solid rgba(244,239,230,0.12); position:sticky; top:0; z-index:40;">
	<div style="max-width:1280px; margin:0 auto; padding:12px 24px; display:flex; align-items:center; justify-content:space-between; gap:16px;">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="display:flex; align-items:center; gap:12px; text-decoration:none;">
			<div style="width:42px; height:42px; border-radius:9999px; overflow:hidden; border:1px solid rgba(214,184,108,0.55); background:#fff; flex-shrink:0;">
				<img src="<?php echo esc_url( $logo_url ); ?>" alt="Peachy Canvas by HK" style="width:100%; height:100%; object-fit:contain;" />
			</div>
			<div style="display:flex; flex-direction:column;">
				<span class="font-script" style="font-size:28px; color:#F4EFE6; line-height:1;">Peachy Canvas</span>
				<span class="font-by-hk" style="font-size:8.5px; color:#D6B86C; margin-top:-2px;">BY HK</span>
			</div>
		</a>

		<nav style="display:flex; align-items:center; gap:22px; font-size:11px; letter-spacing:0.16em; text-transform:uppercase; font-weight:500;">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="color:#F4EFE6; text-decoration:none;">Gallery Home</a>
			<?php if ( function_exists( 'wc_get_page_permalink' ) ) : ?>
				<a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" style="color:#A89F92; text-decoration:none;">Shop</a>
				<a href="<?php echo esc_url( wc_get_cart_url() ); ?>" style="background:transparent; border:1px solid rgba(244,239,230,0.45); color:#F4EFE6; border-radius:9999px; padding:8px 18px; text-decoration:none; font-size:11px; font-weight:500;">
					Bag (<?php echo class_exists( 'WooCommerce' ) && WC()->cart ? intval( WC()->cart->get_cart_contents_count() ) : 0; ?>)
				</a>
			<?php endif; ?>
		</nav>
	</div>
</header>
