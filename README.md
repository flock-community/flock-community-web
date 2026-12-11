# flock.community

Source of [www.flock.community](https://www.flock.community): a static site built with
[Astro](https://astro.build/) and React components (TypeScript), Markdown content collections,
plain CSS and vanilla JS, hosted on GitHub Pages.

React is only used to render HTML at build time: no React code is shipped to the browser.
Interactivity (menu, carousels, pop-ups, …) is plain JS in `src/scripts`.

## Getting started

```sh
npm install
npm run dev      # dev server on http://localhost:4321
npm run build    # one-off build into _site (a preview build, see Deployment)
npm run build:production
npm run check    # type-check (.astro, .ts, .tsx)
```

## Where things live

| What | Where |
| --- | --- |
| Routes (meta tags, data loading) | `src/pages/*.astro`, `src/pages/cases/[id].astro` |
| Page markup | `src/views/*Page.tsx` (one React component per page) |
| Shared components (cards, nav, footer, …) | `src/components/*.tsx` |
| Layouts (`<head>`, nav, footer) | `src/layouts/Base.astro`, `src/layouts/Page.astro` |
| Content (cases, people, posts, videos, events, speakers, …) | `src/content/<collection>/*.md`, schemas in `src/content.config.ts` |
| Content queries (sorted lists, lookups by id) | `src/lib/content.ts` |
| Lookup tables | `src/data/*.json` (navigation, technologies, image widths, …), shared meta texts in `src/data/meta.ts` |
| CSS | `src/styles/*.css`, bundled into `/assets/css/site.css` (`src/lib/css-bundle.ts`) |
| JS | `src/scripts/main.js` + `modules/` (nav, carousel, team shuffle, lightbox, pop-ups, load more, scroll reveal) |
| Images, fonts | `public/assets/images`, `public/assets/fonts` |
| robots.txt, sitemap.xml, CNAME | `src/pages/robots.txt.ts`, `src/pages/[file].ts` |

### Content

- **Add a blog post, video, event, …**: copy an existing file in `src/content/<collection>/` and
  edit the front matter. The schema in `src/content.config.ts` lists the fields; the build fails
  on a missing or misspelled field. Lists are sorted by `date` (posts, videos) or `order`
  (events, cases, people, …).
- **Add a case**: add `src/content/cases/<id>.md`; it is published at `/cases/<id>`. The body is
  the case story in Markdown. Set `order` to position it on /cases.
- **Refer to an entry** (featured cases, authors, team lists): use its id, the file name without
  `.md`.
- **Images**: put them in `public/assets/images`. `<Img sizes="…">` adds a `srcset` with the
  responsive variants (`name-p-500.jpg`, …) when the original's width is listed in
  `src/data/imageWidths.json`.

### Components

- Write components as React function components (`.tsx`) with `className`. They are rendered to
  static HTML; hooks and event handlers don't run in the browser.
- Use `<Img>` for content images, `<Button>` for the standard button link, `<Icon>` for the inline
  SVG icons in `src/icons`.
- Markdown bodies are rendered by Astro (`entry.rendered.html`, smart quotes off in
  `astro.config.mjs`) and passed to components as an HTML string.
- React adds a `<link rel="preload">` for every image without `loading="lazy"`. The few eager
  images (the logo, the 404 image) are written as HTML strings to avoid that.

### CSS

The CSS follows the original site's class names and is written desktop-first. Each file can hold
`@media (max-width: 991px | 767px | 479px)` blocks; the bundler moves all of them after the base
rules (in that order), so the cascade works the same as the original single stylesheet.

## Tests

The rebuild was developed test-first against a scrape of the original Webflow site (`scraped/`).
Playwright compares the built site (`_site`, port 8080) with the scrape (port 8081) for every page:

- **content**: headings, text, links, images and embeds must match
- **visual**: full-page screenshots at 1440/991/767/479px must differ by less than 0.5% of pixels
- **behaviour**: menu, carousels, lightbox, pop-ups, load more, animations. Each test also runs
  against the original, so the test itself is checked.

```sh
npm test                           # everything (builds the production site first)
npm run test:visual                # one suite
PAGES_FILTER=netwerk npm test      # one page
SITE=candidate npm run test:behaviour
```

CI (`.github/workflows/test.yml`) runs the content and behaviour suites on every push and pull
request. The visual suite is local only: it is slow, and screenshots on CI runners vary too much.

`tests/support/dead-content.mjs` lists markup in the original that is never visible (dead
Webflow leftovers). It is removed from the scrape before comparing.

Once the site has diverged on purpose (new content), the parity tests no longer apply as-is. Re-run
`npm run scrape` to compare against the live site, or retire the content and visual suites.

## Deployment

### Branch previews (current)

Every push to any branch builds the site and publishes it to

    https://<owner>.github.io/<repo>/preview/<branch>/

(`.github/workflows/preview.yml`). The build is committed into `preview/<branch>/` on the
`gh-pages` branch; deleting a branch removes its preview. `https://<owner>.github.io/<repo>/`
lists the published previews.

Previews are public but kept out of search engines: every page has
`<meta name="robots" content="noindex, nofollow">`. (A `robots.txt` in a sub folder has no effect;
crawlers only read it at the root of a host.)

One-time setup: **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**. The branch
is created by the first workflow run.

### Builds

| | `npm run build` (default) | `npm run build:production` |
| --- | --- | --- |
| robots | `noindex` on every page, `robots.txt` disallows all | indexable, `robots.txt` points to the sitemap |
| `sitemap.xml`, `CNAME` | not written | written |

`PATH_PREFIX=/some/folder/` builds the site for a sub folder. After the build, root-relative URLs in
the HTML get the prefix (`src/integrations/path-prefix.ts`), and the CSS uses relative URLs. Pages
and components just write root-relative URLs (`/contact`, `/assets/…`).

### Production (later)

When production moves here: build `main` with `SITE_ENV=production` (no prefix) into the root of
`gh-pages`, leaving `preview/` alone. Add `Disallow: /preview/` to the production `robots.txt`, set
the custom domain in Settings → Pages, and point DNS at GitHub Pages. Pages are written as
`name.html`, which GitHub Pages serves on the clean URLs (`/contact`).

## History

The site was first rebuilt with Eleventy and Nunjucks (branch `eleventy-rewrite`). That branch
also holds the one-off scripts (`scripts/migrate/`) that turned the scraped Webflow HTML into the
content collections.
