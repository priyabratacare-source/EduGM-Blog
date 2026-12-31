<?php
/**
 * EduGM GeneratePress child theme functions.
 * Requires the GeneratePress parent theme. GP Premium and GenerateBlocks are optional enhancements.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'EDUGM_THEME_VERSION', '1.0.0' );

function edugm_enqueue_assets() {
	$parent = wp_get_theme( get_template() );
	wp_enqueue_style(
		'generatepress-parent',
		get_template_directory_uri() . '/style.css',
		array(),
		$parent->get( 'Version' )
	);

	wp_enqueue_style(
		'edugm-child',
		get_stylesheet_uri(),
		array( 'generatepress-parent' ),
		EDUGM_THEME_VERSION
	);

	$css_path = get_stylesheet_directory() . '/assets/css/edugm.css';
	if ( file_exists( $css_path ) ) {
		wp_enqueue_style(
			'edugm-design-system',
			get_stylesheet_directory_uri() . '/assets/css/edugm.css',
			array( 'edugm-child' ),
			filemtime( $css_path )
		);
	}

	wp_enqueue_script(
		'edugm-theme',
		get_stylesheet_directory_uri() . '/assets/js/edugm.js',
		array(),
		EDUGM_THEME_VERSION,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'edugm_enqueue_assets', 20 );

function edugm_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_image_size( 'edugm-card', 720, 405, true );
	add_image_size( 'edugm-featured', 1400, 788, true );
	register_nav_menus(
		array(
			'primary' => __( 'Primary navigation', 'edugm' ),
			'footer'  => __( 'Footer navigation', 'edugm' ),
		)
	);
}
add_action( 'after_setup_theme', 'edugm_setup' );

/** Add useful image sizes to the media selector. */
function edugm_custom_image_sizes( $sizes ) {
	$sizes['edugm-card']     = __( 'EduGM card (16:9)', 'edugm' );
	$sizes['edugm-featured'] = __( 'EduGM featured (16:9)', 'edugm' );
	return $sizes;
}
add_filter( 'image_size_names_choose', 'edugm_custom_image_sizes' );

/** Optional customizer settings used by the theme templates. */
function edugm_customize_register( $wp_customize ) {
	$wp_customize->add_section(
		'edugm_brand',
		array(
			'title'    => __( 'EduGM Brand', 'edugm' ),
			'priority' => 30,
		)
	);
	$wp_customize->add_setting(
		'edugm_tagline',
		array(
			'default'           => 'Learn. Discover. Move Forward.',
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'edugm_tagline',
		array(
			'label'   => __( 'Brand tagline', 'edugm' ),
			'section' => 'edugm_brand',
			'type'    => 'text',
		)
	);
}
add_action( 'customize_register', 'edugm_customize_register' );

function edugm_get_tagline() {
	return get_theme_mod( 'edugm_tagline', 'Learn. Discover. Move Forward.' );
}

function edugm_reading_time() {
	$content = get_post_field( 'post_content', get_the_ID() );
	$words   = str_word_count( wp_strip_all_tags( $content ) );
	$minutes = max( 1, (int) ceil( $words / 220 ) );
	return sprintf(
		/* translators: %d is the estimated number of minutes. */
		_n( '%d min read', '%d min read', $minutes, 'edugm' ),
		$minutes
	);
}

function edugm_category_label() {
	$categories = get_the_category();
	if ( ! empty( $categories ) ) {
		echo '<a class="edugm-category-label" href="' . esc_url( get_category_link( $categories[0]->term_id ) ) . '">' . esc_html( $categories[0]->name ) . '</a>';
	}
}

function edugm_post_card( $post_id = 0 ) {
	$post_id = $post_id ? $post_id : get_the_ID();
	?>
	<article class="edugm-post-card">
		<a class="edugm-card-image" href="<?php echo esc_url( get_permalink( $post_id ) ); ?>" aria-label="<?php echo esc_attr( get_the_title( $post_id ) ); ?>">
			<?php
			if ( has_post_thumbnail( $post_id ) ) {
				echo get_the_post_thumbnail( $post_id, 'edugm-card', array( 'loading' => 'lazy' ) );
			} else {
				echo '<span class="edugm-image-placeholder" aria-hidden="true">EduGM</span>';
			}
			?>
		</a>
		<div class="edugm-card-body">
			<?php
			$cats = get_the_category( $post_id );
			if ( ! empty( $cats ) ) {
				echo '<a class="edugm-card-category" href="' . esc_url( get_category_link( $cats[0]->term_id ) ) . '">' . esc_html( $cats[0]->name ) . '</a>';
			}
			?>
			<h3><a href="<?php echo esc_url( get_permalink( $post_id ) ); ?>"><?php echo esc_html( get_the_title( $post_id ) ); ?></a></h3>
			<div class="edugm-card-meta"><?php echo esc_html( get_the_date( '', $post_id ) ); ?> <span aria-hidden="true">·</span> <?php echo esc_html( get_the_author_meta( 'display_name', (int) get_post_field( 'post_author', $post_id ) ) ); ?></div>
			<p><?php echo esc_html( wp_trim_words( get_the_excerpt( $post_id ), 19 ) ); ?></p>
		</div>
	</article>
	<?php
}

/** Share links for article pages. */
function edugm_share_links() {
	$url   = rawurlencode( get_permalink() );
	$title = rawurlencode( get_the_title() );
	?>
	<div class="edugm-share-links" aria-label="<?php esc_attr_e( 'Share this article', 'edugm' ); ?>">
		<a href="<?php echo esc_url( 'https://wa.me/?text=' . $title . '%20' . $url ); ?>" target="_blank" rel="noopener noreferrer">WhatsApp</a>
		<a href="<?php echo esc_url( 'https://t.me/share/url?url=' . $url . '&text=' . $title ); ?>" target="_blank" rel="noopener noreferrer">Telegram</a>
		<button type="button" class="edugm-copy-link" data-copy-url="<?php echo esc_url( get_permalink() ); ?>"><?php esc_html_e( 'Copy link', 'edugm' ); ?></button>
	</div>
	<?php
}

/** Hide the default GeneratePress footer credit only when the child theme is active. */
add_filter( 'generate_copyright', function () {
	return '<span>© ' . esc_html( gmdate( 'Y' ) ) . ' EduGM. ' . esc_html__( 'Learn. Discover. Move Forward.', 'edugm' ) . '</span>';
} );
