<?php
/**
 * Main Index Fallback Template
 *
 * @package Peachy_Canvas
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Render the full Peachy Canvas luxury showcase automatically on home/front page.
if ( is_front_page() || is_home() ) {
	require get_template_directory() . '/front-page.php';
	return;
}

get_header();
?>

<main class="peachy-wp-main">
	<div class="peachy-wp-card">
		<?php if ( have_posts() ) : ?>
			<?php while ( have_posts() ) : the_post(); ?>
				<article id="post-<?php the_ID(); ?>" <?php post_class(); ?> style="margin-bottom: 2.5rem;">
					<h1 style="font-size: 2.25rem; margin-bottom: 0.75rem;">
						<a href="<?php the_permalink(); ?>" style="color: #2B1A12; text-decoration: none;">
							<?php the_title(); ?>
						</a>
					</h1>
					<div style="line-height: 1.75; color: #3D2B22;">
						<?php the_content(); ?>
					</div>
				</article>
			<?php endwhile; ?>
		<?php else : ?>
			<p><?php esc_html_e( 'No content found.', 'peachy-canvas' ); ?></p>
		<?php endif; ?>
	</div>
</main>

<?php
get_footer();
