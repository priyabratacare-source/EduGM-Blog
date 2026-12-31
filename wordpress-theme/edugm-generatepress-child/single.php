<?php
/**
 * EduGM single article layout.
 */
get_header();
?>
<main id="primary" class="site-main edugm-container edugm-article-layout">
	<div class="edugm-article-main">
		<?php while ( have_posts() ) : the_post(); ?>
			<article id="post-<?php the_ID(); ?>" <?php post_class( 'edugm-article' ); ?>>
				<div class="edugm-article-top"><?php edugm_category_label(); ?><span class="edugm-article-reading"><?php echo esc_html( edugm_reading_time() ); ?></span></div>
				<h1 class="edugm-article-title"><?php the_title(); ?></h1>
				<div class="edugm-byline">
					<span class="edugm-author-avatar"><?php echo get_avatar( get_the_author_meta( 'ID' ), 44 ); ?></span>
					<span><a href="<?php echo esc_url( get_author_posts_url( get_the_author_meta( 'ID' ) ) ); ?>"><?php the_author(); ?> <span class="edugm-verified" aria-label="Verified author">✓</span></a><small><?php echo esc_html( get_the_date() ); ?></small></span>
				</div>
				<?php if ( has_post_thumbnail() ) : ?><figure class="edugm-article-featured"><?php the_post_thumbnail( 'edugm-featured' ); ?></figure><?php endif; ?>
				<?php edugm_share_links(); ?>
				<div class="edugm-article-content">
					<?php the_content(); ?>
					<?php wp_link_pages( array( 'before' => '<div class="edugm-page-links">' . esc_html__( 'Pages:', 'edugm' ), 'after' => '</div>' ) ); ?>
				</div>
				<div class="edugm-join-box"><strong>Get useful updates from EduGM</strong><p>Share this update with friends and classmates who may find it helpful.</p><div class="edugm-share-links"><a href="<?php echo esc_url( 'https://wa.me/?text=' . rawurlencode( get_the_title() . ' ' . get_permalink() ) ); ?>" target="_blank" rel="noopener noreferrer">Share on WhatsApp</a><a href="<?php echo esc_url( 'https://t.me/share/url?url=' . rawurlencode( get_permalink() ) ); ?>" target="_blank" rel="noopener noreferrer">Share on Telegram</a></div></div>
				<?php
				$related = new WP_Query( array( 'category__in' => wp_get_post_categories( get_the_ID() ), 'post__not_in' => array( get_the_ID() ), 'posts_per_page' => 3, 'ignore_sticky_posts' => true ) );
				if ( $related->have_posts() ) :
					?>
					<section class="edugm-related"><h2>Related updates</h2><div class="edugm-post-grid"><?php while ( $related->have_posts() ) : $related->the_post(); edugm_post_card(); endwhile; ?></div></section>
					<?php wp_reset_postdata(); endif; ?>
			</article>
		<?php endwhile; ?>
	</div>
	<aside class="edugm-article-sidebar">
		<div class="edugm-sidebar-card edugm-sidebar-promo"><span class="edugm-kicker">EDUGM</span><h3>Make your next move with confidence.</h3><p>Explore education updates, scholarships and career opportunities.</p><a class="edugm-button" href="<?php echo esc_url( home_url( '/' ) ); ?>">Explore EduGM</a></div>
		<div class="edugm-sidebar-card"><h3>Search updates</h3><?php get_search_form(); ?></div>
		<div class="edugm-sidebar-card"><h3>Latest posts</h3><ul class="edugm-latest-list"><?php
		$recent = wp_get_recent_posts( array( 'numberposts' => 5, 'post_status' => 'publish' ) );
		foreach ( $recent as $recent_post ) {
			echo '<li><a href="' . esc_url( get_permalink( $recent_post['ID'] ) ) . '">' . esc_html( $recent_post['post_title'] ) . '</a><small>' . esc_html( get_the_date( '', $recent_post['ID'] ) ) . '</small></li>';
		}
		?></ul></div>
	</aside>
</main>
<?php get_footer(); ?>
