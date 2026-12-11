# flock.community

Source of [www.flock.community](https://www.flock.community): a static site built with
[Eleventy](https://www.11ty.dev/) (Nunjucks + Markdown), plain CSS and vanilla JS, hosted on
GitHub Pages.

## Getting started

```sh
npm install
npm run dev     # rebuilds on change, serves _site on http://localhost:8080
npm run build   # one-off build into _site
```

## Where things live

| What | Where |
| --- | --- |
| Pages | `src/*.njk`, `src/*.md` (blog overview pages) |
| Case pages | `src/cases/*.md` (one Markdown file per case, layout `case.njk`) |
| List items (people, posts, videos, events, speakers, …) | `src/_collections/<name>/*.md`, Markdown front matter (no pages of their own) |
| Lookup tables | `src/_data/*.json` (navigation, technologies, image widths, …) |
| Layouts / partials / components (macros) | `src/_includes/layouts`, `partials`, `components` |
| CSS | `src/_includes/css/*.css`, bundled into `/assets/css/site.css` by `src/assets/css/site.11ty.js` |
| JS | `src/assets/js/main.js` + `modules/` (nav, carousel, team shuffle, lightbox, pop-ups, load more, scroll reveal) |
| Images, fonts | `src/assets/images`, `src/assets/fonts` |
| Files copied to the site root (CNAME, robots.txt) | `src/static` |

### Content

- **Add a blog post, video, event, …**: copy an existing file in `src/_collections/<name>/` and edit
  the front matter. Lists are sorted by `date` (posts, videos) or `order` (events, cases, people).
- **Add a case**: add `src/cases/<slug>.md`. The body is the case story in Markdown. Set `order` to
  position it on /cases.
- **Images**: put them in `src/assets/images`. Responsive variants (`name-p-500.jpg`, …) are picked
  up automatically by the `{% image %}` shortcode when their width is listed in
  `src/_data/imageWidths.json`.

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
npm run build && npm test          # everything
npm run test:visual                # one suite
PAGES_FILTER=netwerk npm test      # one page
SITE=candidate npm run test:behaviour
```

`tests/support/dead-content.mjs` lists markup in the original that is never visible (dead
Webflow leftovers). It is removed from the scrape before comparing.

Once the site has diverged on purpose (new content), the parity tests no longer apply as-is. Re-run
`npm run scrape` to compare against the live site, or retire the content and visual suites.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages
(`.github/workflows/deploy.yml`). Pages are written as `name.html`; GitHub Pages serves them
on the clean URLs (`/contact`). The custom domain comes from `src/static/CNAME`.

One-time setup in the GitHub repository: **Settings → Pages → Source: GitHub Actions**, set the
custom domain, then point DNS at GitHub Pages (`www` CNAME to `<owner>.github.io`).

## Migration scripts

`scripts/migrate/` holds the one-off scripts that turned the scraped Webflow HTML into collections
and page templates. They are kept for reference. Don't re-run them on edited content: they
overwrite files.
