# Brighten Group Static Website

Handcrafted multi-page static website for Brighten Group using only HTML5, CSS3, and vanilla JavaScript.

## Stack

- HTML5
- CSS3
- Vanilla JavaScript
- SVG-based local brand illustrations

## Structure

- `index.html`
- `shop/index.html`
- `programs/index.html`
- `volunteer/index.html`
- `about/index.html`
- `stories/index.html`
- `support-us/index.html`
- `contact/index.html`
- `assets/css/`
- `assets/js/`
- `assets/images/`

## Design Notes

- Mobile-first responsive layout with shared CSS variables and reusable component classes
- Accessible navigation, forms, accordions, tabs, and slider controls
- Mission-driven ecommerce storytelling and clear hospital delivery emphasis
- SEO-oriented headings, meta descriptions, and semantic page structure
- Anchor-based subsection routing for the complete sitemap within each top-level section

## JavaScript Modules

- `assets/js/navigation.js` handles the mobile menu and sticky header behavior
- `assets/js/slider.js` powers the homepage story slider
- `assets/js/forms.js` provides lightweight progressive enhancement for forms
- `assets/js/main.js` handles accordions, tabs, and reveal-on-scroll interactions

## Local Preview

Serve the site from the project root with any static server, for example:

```bash
python3 -m http.server
```

Then open `http://localhost:8000`.

## Assumptions

- Because no official brand asset files were present in the workspace, local SVG artwork was created to reflect the requested teal, warm, community-oriented visual direction.
- The full sitemap is implemented across the top-level page system with dedicated anchored sections for each listed subsection, keeping the architecture clean and scalable for a future CMS or deeper page split.
