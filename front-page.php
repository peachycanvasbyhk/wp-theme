<?php
/**
 * Front Page Template - Full Luxury Peachy Canvas by HK Experience
 *
 * @package Peachy_Canvas
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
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

	<div id="peachy-canvas-app"></div>

<?php wp_footer(); ?>
</body>
</html>
