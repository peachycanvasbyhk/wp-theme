<?php
/**
 * Standard WordPress Page Template (Cart, Checkout, Contact, Policies)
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
		<?php while ( have_posts() ) : the_post(); ?>
			<h1 style="font-size:2.4rem; margin-top:0; margin-bottom:1.5rem;"><?php the_title(); ?></h1>
			<div style="line-height:1.75;">
				<?php the_content(); ?>
			</div>
		<?php endwhile; ?>
	</div>
</main>

<?php
get_footer();
