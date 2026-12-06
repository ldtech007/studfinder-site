# StudFinder Content Site

Standalone Astro static content site for **StudFinder** (iOS), modeled on the multi-language SEO architecture of `snapid-site`.

## Architecture

- **Framework**: Astro 4 + `@astrojs/sitemap` (zero client framework bloat, static HTML output)
- **Languages (9)**: `en` (`/`), `ja`, `ko`, `es`, `de`, `fr`, `pt-br`, `zh-tw`, `zh-cn` with full `hreflang` alternates, `canonical` links, and `og:locale` metadata
- **SEO Guides (12 × 9 locales = 108 guide pages + 9 homepages = 117 static pages)**:
  - Structured `SoftwareApplication`, `HowTo`, and `FAQPage` JSON-LD on every page
  - Interactive 4-tool workflow preview & category filter on homepage
  - Auto light/dark theme (`prefers-color-scheme`) in StudFinder's Sage Green & Graphite palette
- **Deployment**: Static output (`dist/`) deployed to Cloudflare Workers Static Assets (`studfinder`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
