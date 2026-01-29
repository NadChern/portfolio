# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands

```bash
npm run dev        # Start development server at localhost:4321
npm run build      # Type-check with astro check, then build for production
npm run preview    # Preview production build locally
```

## Architecture

This is an Astro 5 static site (SSG) portfolio using MDX content collections and Tailwind CSS v4.

### Content System

All page content lives in `src/content/landing/` as MDX files with typed frontmatter. The content collection is defined in `src/content.config.ts` using Zod discriminated unions by `section` field:

- `hero.mdx` - Name, title, location, links, lead paragraph
- `about.mdx` - Skills array, highlights, prose content
- `experience.mdx` - Work history items with role, org, dates, bullets
- `portfolio.mdx` - Project items with title, description, stack, image, links
- `footer.mdx` - Contact info and social links

The index page (`src/pages/index.astro`) fetches all landing entries and passes them to section components.

### Configuration

Site settings use a two-layer approach:
1. **Environment variables** - Defined in `astro.config.mjs` env schema with defaults
2. **Runtime config** - `src/config.ts` exports `siteConfig` object reading from `import.meta.env`

For GitHub Pages deployment, the site uses `base: '/portfolio/'` in astro.config.mjs.

### Component Structure

- `src/layouts/BaseLayout.astro` - Main HTML shell with Navigation, Footer, fonts
- `src/components/landing/*.astro` - Section components (Hero, About, Experience, Portfolio)
- `src/components/SEO.astro`, `StructuredData.astro` - Meta tags and JSON-LD

### Styling

Tailwind CSS v4 configured via Vite plugin. Styles in:
- `src/styles/tailwind.css` - Tailwind directives
- `src/styles/global.css` - CSS variables, base styles
- `src/styles/typography.css` - Type scale
- `src/styles/utilities.css` - Custom utilities

Fonts: Fraunces (headings), Sora (body) via Google Fonts.

### TypeScript

Strict mode enabled in `tsconfig.json` extending `astro/tsconfigs/strict`.
