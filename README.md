# João Ferreira’s portfolio

Static HTML, CSS and JavaScript. No framework, runtime packages, database, or build service is required to edit the site.

## Preview and check

Requires Node 22+ for checks/build and Python 3 for the local server.

```sh
npm run dev
npm test
npm run build
```

Open http://127.0.0.1:4173. The build writes the public website to `dist/` and excludes development documents, tests, native-app sources, presentation source files, and large source archives.

## Add a project

1. Put the project’s screenshots or other media in `assets/projects/<project-name>/`. Prefer real UI screenshots and compressed WebP images.
2. Add an entry to the `projects` array in [projects.json](./projects.json). Use this shape:

```json
{
  "title": "Project name",
  "badge": "Project category",
  "status": "in-progress",
  "accent": "purple",
  "primaryTechnology": "Python",
  "highlights": ["First key capability", "Second key capability"],
  "latestUpdate": "2026-12-02",
  "description": "One or two sentences explaining what it does.",
  "tags": ["Python", "Simulation"],
  "tagsData": ["python"],
  "viewHref": "/projects/project-name/",
  "cover": {
    "image": "/assets/projects/project-name/thumbnail.png",
    "ariaLabel": "What the screenshot shows"
  },
  "modal": {
    "sub": "A short project category",
    "desc": "A slightly longer introduction for the preview."
  }
}
```

3. If there is a case study, copy [the case-study template](./docs/project-template.html) to `projects/<project-name>/index.html`, then replace the content. Give every project its own page and set `viewHref` to that route. Cards link directly to the page; there are no quick-preview dialogs.
4. Run `npm test` and preview the result. Technology filters and status options are generated from the catalogue automatically; newest updates appear first. Existing tags are `python`, `c-cpp`, `plc`, `arduino`, `php`, and `js`; additional tag values work too.

The grid uses three columns above 1100px, two on tablets and one through 600px. Set `primaryTechnology` to the actual main technology (for example `Python`, `C`, `C++`, `Arduino` or `PHP`): its brand colour and local logo identify the card. `accent` (`purple`, `green`, `peach`, or `sand`) is the fallback for technologies without a registered brand. Add two short, factual `highlights` to emphasize what the project does. These also appear in search.

Statuses: `complete`, `in-progress`, `paused`, `incomplete`, `to-be-started`. The existing date-object format `{ "date": "2026-12-02", "label": "Optional display label" }` also works.

The shared navigation/footer live in [partials](./partials/). Palette tokens are in [theme.css](./styles/base/theme.css); homepage and case-study visual refinements are in [portfolio.css](./styles/portfolio.css). [DESIGN.md](./DESIGN.md) records the design system.

## Cloudflare Pages

Cloudflare Pages is the selected host. The site uses static hosting only; there are no paid runtime dependencies.

Connect this repository in Cloudflare Workers & Pages → Create → Pages → Import a Git repository:

- Framework preset: **None**
- Build command: **npm run build**
- Build output directory: **dist**
- Node version: **22 or newer**

Choose the production branch in Cloudflare. Subsequent pushes rebuild the site automatically. Alternatively, after signing in to your account:

```sh
npm run build
npx wrangler pages deploy dist --project-name=joao-ferreira-portfolio
```

[wrangler.toml](./wrangler.toml) declares the Pages output. [_headers](./_headers) sets basic security headers, cache revalidation for code/project data, and the HTML MIME type for fetched partials. [404.html](./404.html) prevents Pages’ SPA fallback from returning the homepage for missing routes.

The original flight-demo video is over Pages’ 25 MiB limit. Its smaller H.264 delivery version is [flight-demo.mp4](./assets/site/flight-demo.mp4); the original stays in the repository and is excluded from deployment. The 43 MB shop source archive remains in the repository and is linked on GitHub instead of being copied to Pages. Existing demos keep their independent interfaces.

No deployment has been made from this session. A Cloudflare account and production domain are still needed. After selecting the domain, add a canonical URL and change the Open Graph image URL in [index.html](./index.html) to its absolute production URL. No analytics, invented testimonials, or stock photography were added.

## Asset sources

Homepage imagery comes from existing project screenshots, actual browser demos, or an existing generated puzzle PDF. The conveyor and planner covers are small SVG diagrams; the planner graphic is explicitly illustrative. Source information for the new raster derivatives is stored beside each image. Manrope is self-hosted under its SIL Open Font License.

## Technology marks

Local SVG marks appear in project badges, technology tags, filters, the About skill list and individual project pages. The shared registry is [technology-icons.js](./scripts/components/technology-icons.js); add mappings there rather than drawing substitutes. Concepts without a brand stay as text. Combined C/C++ and HTML/CSS labels show both marks. The full-colour assets and their pinned sources/licences are recorded in [icons-credits.json](./assets/icons/icons-credits.json). There are no runtime icon-CDN requests.
