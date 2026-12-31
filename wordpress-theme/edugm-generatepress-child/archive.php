<?php
/**
 * Category and archive listing template.
 */
get_header();
$description = get_the_archive_description();
?>
<main id="primary" class="site-main edugm-container edugm-archive">
	<header class="edugm-archive-header">
		<span class="edugm-kicker">EXPLORE EDUGM</span>
		<div class="edugm-archive-title-row"><h1><?php the_archive_title(); ?></h1><button type="button" class="edugm-share-trigger" data-share-page><?php esc_html_e( 'Share', 'edugm' ); ?> ↗</button></div>
		<?php if ( $description ) : ?><div class="edugm-archive-description"><?php echo wp_kses_post( $description ); ?></div><?php else : ?><p class="edugm-archive-description">Explore the latest updates, useful explainers and opportunities in this topic.</p><?php endif; ?>
	</header>
	<?php if ( have_posts() ) : ?>
		<div class="edugm-post-grid edugm-archive-grid">
			<?php while ( have_posts() ) : the_post(); edugm_post_card(); endwhile; ?>
		</div>
		<nav class="edugm-pagination" aria-label="<?php esc_attr_e( 'Posts navigation', 'edugm' ); ?>">
			<?php
			echo paginate_links(
				array(
					'prev_text' => '←',
					'next_text' => '→',
					'type'      => 'plain',
				)
			);
			?>
		</nav>
	<?php else : ?>
		<p class="edugm-empty-state">No posts have been published in this section yet.</p>
	<?php endif; ?>
</main>
<?php get_footer(); ?>
