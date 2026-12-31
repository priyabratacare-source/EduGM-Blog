<?php
/**
 * EduGM editorial homepage.
 */
get_header();
$featured = new WP_Query(
	array(
		'post_type'           => 'post',
		'posts_per_page'      => 1,
		'ignore_sticky_posts' => false,
		'post_status'         => 'publish',
	)
);
?>
<main id="primary" class="site-main edugm-home">
	<section class="edugm-hero">
		<div class="edugm-container edugm-hero-grid">
			<div class="edugm-hero-copy">
				<div class="edugm-trust"><span class="edugm-trust-dot"></span> Your guide to what's next</div>
				<h1>Find your next <span class="edugm-blue-word">opportunity.</span></h1>
				<p class="edugm-hero-subtitle">Education updates, scholarships and career opportunities — clearly explained and all in one place.</p>
				<form role="search" method="get" class="edugm-search" action="<?php echo esc_url( home_url( '/' ) ); ?>">
					<label class="screen-reader-text" for="edugm-search-input"><?php esc_html_e( 'Search EduGM', 'edugm' ); ?></label>
					<input id="edugm-search-input" type="search" name="s" placeholder="<?php esc_attr_e( 'Search scholarships, exams, jobs...', 'edugm' ); ?>" />
					<button type="submit"><?php esc_html_e( 'Search', 'edugm' ); ?></button>
				</form>
				<div class="edugm-popular"><span><?php esc_html_e( 'Popular:', 'edugm' ); ?></span>
					<a href="<?php echo esc_url( home_url( '/category/scholarships/' ) ); ?>">Scholarships</a>
					<a href="<?php echo esc_url( home_url( '/category/jobs/' ) ); ?>">Jobs</a>
					<a href="<?php echo esc_url( home_url( '/category/admissions/' ) ); ?>">Admissions</a>
					<a href="<?php echo esc_url( home_url( '/category/exams/' ) ); ?>">Exams</a>
				</div>
				<div class="edugm-hero-actions">
					<a class="edugm-button" href="<?php echo esc_url( get_permalink( get_option( 'page_for_posts' ) ) ?: home_url( '/blog/' ) ); ?>">Explore updates <span aria-hidden="true">→</span></a>
					<a class="edugm-text-link" href="<?php echo esc_url( home_url( '/about/' ) ); ?>">About EduGM</a>
				</div>
			</div>
			<div class="edugm-hero-feature">
				<?php if ( $featured->have_posts() ) : while ( $featured->have_posts() ) : $featured->the_post(); ?>
					<a class="edugm-featured-story" href="<?php the_permalink(); ?>">
						<?php if ( has_post_thumbnail() ) : the_post_thumbnail( 'edugm-featured' ); else : ?><div class="edugm-image-placeholder">EduGM</div><?php endif; ?>
						<span class="edugm-featured-overlay"><span class="edugm-eyebrow">LATEST FEATURE</span><strong><?php the_title(); ?></strong><span>Read the update →</span></span>
					</a>
				<?php endwhile; wp_reset_postdata(); else : ?>
					<div class="edugm-featured-story edugm-featured-empty"><span class="edugm-featured-overlay"><span class="edugm-eyebrow">EDUGM</span><strong>Make your next move with confidence.</strong></span></div>
				<?php endif; ?>
			</div>
		</div>
	</section>

	<section class="edugm-section edugm-container">
		<div class="edugm-section-heading"><div><span class="edugm-kicker">STAY INFORMED</span><h2>Explore opportunities</h2></div><p>Find useful updates for every step of your journey.</p></div>
		<div class="edugm-topic-grid">
			<?php
			$topics = array(
				array( 'Scholarships', 'Funding and financial aid', '✦', 'scholarships' ),
				array( 'Jobs & Careers', 'Start planning your career', '↗', 'jobs' ),
				array( 'Admissions', 'Colleges and applications', '⌂', 'admissions' ),
				array( 'Exams', 'Exam notices and results', '▤', 'exams' ),
				array( 'School Updates', 'News for school students', '✎', 'school' ),
				array( 'College Updates', 'Make the most of college', '⌘', 'college' ),
				array( 'Study Resources', 'Notes, guides and learning', '▣', 'study-resources' ),
				array( 'Government Schemes', 'Schemes and public notices', '◎', 'government-schemes' ),
			);
			foreach ( $topics as $topic ) :
				$term = get_category_by_slug( $topic[3] );
				$link = $term ? get_category_link( $term->term_id ) : home_url( '/?s=' . rawurlencode( $topic[0] ) );
				?>
				<a class="edugm-topic-card" href="<?php echo esc_url( $link ); ?>"><span class="edugm-topic-icon"><?php echo esc_html( $topic[2] ); ?></span><span><strong><?php echo esc_html( $topic[0] ); ?></strong><small><?php echo esc_html( $topic[1] ); ?></small></span><span class="edugm-topic-arrow">↗</span></a>
			<?php endforeach; ?>
		</div>
	</section>

	<section class="edugm-soft-section">
		<div class="edugm-container edugm-section">
			<div class="edugm-section-heading"><div><span class="edugm-kicker">THE LATEST</span><h2>Fresh from EduGM</h2></div><a class="edugm-text-link" href="<?php echo esc_url( home_url( '/blog/' ) ); ?>">View all updates →</a></div>
			<div class="edugm-post-grid">
				<?php
				$latest = new WP_Query( array( 'post_type' => 'post', 'posts_per_page' => 8, 'post_status' => 'publish', 'ignore_sticky_posts' => true ) );
				if ( $latest->have_posts() ) :
					while ( $latest->have_posts() ) : $latest->the_post();
						edugm_post_card();
					endwhile;
					wp_reset_postdata();
				else :
					echo '<p class="edugm-empty-state">New education, scholarship and career updates will appear here soon.</p>';
				endif;
				?>
			</div>
		</div>
	</section>

	<section class="edugm-cta edugm-container">
		<div><span class="edugm-kicker">YOUR NEXT STEP STARTS HERE</span><h2>Good information can open new doors.</h2><p>Explore trusted updates and take your next step with clarity.</p></div>
		<a class="edugm-button edugm-button-light" href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Get in touch <span aria-hidden="true">→</span></a>
	</section>
</main>
<?php get_footer(); ?>
