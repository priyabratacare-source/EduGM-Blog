# EduGM GeneratePress Child Theme

A responsive editorial child theme for **EduGM**, designed for education updates, scholarships, jobs and student resources.

## Requirements

- WordPress 6.4+
- GeneratePress parent theme (required)
- GP Premium (optional; useful for Elements, Layouts, and advanced navigation)
- GenerateBlocks (optional; use it to compose additional landing-page sections)

## Install

1. Download this repository or the `wordpress-theme/edugm-generatepress-child` folder as a ZIP.
2. Ensure the ZIP contains the folder `edugm-generatepress-child` at its root.
3. In WordPress, go to **Appearance → Themes → Add New → Upload Theme**.
4. Upload and activate **EduGM GeneratePress Child**. Install and activate GeneratePress first.
5. Go to **Appearance → Customize → Site Identity** and upload the EduGM logo.
6. Set **Settings → Reading → Your homepage displays → A static page** and choose a page named Home. The `front-page.php` template will render on the site front page.
7. Create a Blog page and select it as the Posts page if you want a dedicated posts archive.
8. Create categories with these suggested slugs: `scholarships`, `jobs`, `admissions`, `exams`, `school`, `college`, `study-resources`, `government-schemes`.
9. Add a menu under **Appearance → Menus** and assign it to **Primary navigation**.
10. Set author display names, profile photos (via WordPress/Gravatar), and biographies under **Users**.

## Brand and language

- Brand: EduGM
- Tagline default: “Learn. Discover. Move Forward.”
- Content language: English and Bengali. Set the site language in **Settings → General**. For Bengali, use a Bengali-capable system font or add Noto Sans Bengali through your site's approved font-loading method.
- Upload your final logo in Site Identity; the theme keeps the normal WordPress logo/site-title support.

## Included layouts

- Homepage hero with search, topic shortcuts, featured story, opportunity categories and latest posts
- Responsive category/archive grid with pagination
- Article template with author byline, estimated reading time, share links and related posts
- Author profile page with biography and article list
- Mobile-friendly layouts and copy/share interactions

## Important setup notes

- The article table of contents should be added using a WordPress block/plugin that generates headings navigation, or a GenerateBlocks layout. The theme preserves native post content and heading structure.
- The requested app download, video testimonials, rotating opportunity card and bottom mobile navigation need real approved assets/URLs before they can be enabled. They are intentionally not populated with invented app links, video testimonials, logos, ratings or statistics.
- GP Premium and GenerateBlocks are separate commercial/optional plugins and are not bundled here.
- This is a theme scaffold, not a hosted WordPress installation. GitHub Pages cannot execute WordPress/PHP. Deploy it to a WordPress-compatible host, then install this child theme.
