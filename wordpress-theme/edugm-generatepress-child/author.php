<?php
/**
 * EduGM author profile and archive.
 */
get_header();
$author_id = get_queried_object_id();
?>
<main id="primary" class="site-main edugm-container edugm-author-page">
	<header class="edugm-author-profile">
		<div class="edugm-author-photo"><?php echo get_avatar( $author_id, 112 ); ?></div>
		<div><span class="edugm-kicker">CONTRIBUTOR</span><h1><?php echo esc_html( get_the_author_meta( 'display_name', $author_id ) ); ?> <span class="edugm-verified" aria-label="Verified author">✓</span></h1>
			<?php if ( get_the_author_meta( 'description', $author_id ) ) : ?><p><?php echo esc_html( get_the_author_meta( 'description', $author_id ) ); ?></p><?php else : ?><p>Contributor at EduGM, sharing helpful education and career updates.</p><?php endif; ?>
			<span class="edugm-author-count"><?php echo esc_html( count_user_posts( $author_id, 'post', true ) ); ?> published articles</span>
		</div>
	</header>
	<div class="edugm-section-heading"><div><span class="edugm-kicker">BY THIS AUTHOR</span><h2>Latest contributions</h2></div></div>
	<?php if ( have_posts() ) : ?>
		<div class="edugm-author-post-list">
			<?php while ( have_posts() ) : the_post(); ?>
				<article class="edugm-author-post">
					<a class="edugm-author-post-image" href="<?php the_permalink(); ?>"><?php if ( has_post_thumbnail() ) : the_post_thumbnail( 'edugm-card', array( 'loading' => 'lazy' ) ); else : ?><span class="edugm-image-placeholder">EduGM</span><?php endif; ?></a>
					<div><div class="edugm-card-meta"><?php echo esc_html( get_the_date() ); ?> · <?php edugm_category_label(); ?></div><h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2><p><?php echo esc_html( wp_trim_words( get_the_excerpt(), 28 ) ); ?></p></div>
				</article>
			<?php endwhile; ?>
		</div>
		<nav class="edugm-pagination" aria-label="<?php esc_attr_e( 'Posts navigation', 'edugm' ); ?>"><?php the_posts_pagination( array( 'prev_text' => '←', 'next_text' => '→' ) ); ?></nav>
	<?php else : ?><p class="edugm-empty-state">This contributor has not published any articles yet.</p><?php endif; ?>
</main>
<?php get_footer(); ?>
