# Glen Ryan — Portfolio

A single-page portfolio rebuilt with semantic HTML and **Tailwind CSS v4**. The design, copy, interactions, metadata, and deployment setup match the original site; the hand-written stylesheet is replaced by Tailwind utilities plus a small set of documented custom rules.

## Stack

- **HTML** — `index.html` and `404.html`, no templating.
- **Tailwind CSS v4** — compiled with the official CLI from `src/input.css`.
- **Vanilla JavaScript** — theme switching, custom video controls, and the project carousel in `js/`.
- **No runtime dependencies**, no framework, no tracking.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page content and Tailwind classes. |
| `404.html` | Static not-found page. |
| `src/input.css` | Tailwind import, design tokens, base styles, reusable components, custom marquee/slider CSS. |
| `styles.css` | Compiled from `src/input.css` and committed, so the site runs without a build step. |
| `js/theme.js` | Applies the saved or system theme before paint. Loaded before the stylesheet to avoid a flash. |
| `js/app.js` | Theme buttons, video player, and carousel. Progressive enhancement only. |
| `assets/` | Profile image, logos, project thumbnails, intro video and poster. |
| `scripts/build.mjs` | Copies the public files into `dist/`. |
| `dist/` | Build output. Generated and gitignored. |

## Commands

```sh
npm install        # Tailwind CLI only
npm run dev        # rebuild styles.css on change
npm run build      # minified styles.css + dist/
npm run preview    # serve dist/ at http://localhost:8765
```

During `npm run dev`, serve the project root (`python3 -m http.server`) so `index.html` can load `styles.css`.

## Editing

- **Content** lives in `index.html`. Project cards are plain list items; duplicate one to add a project.
- **Design tokens** (`canvas`, `ink`, `muted`, `tile`, `line`, `accent`, `body`) are CSS variables in `src/input.css`, with a `[data-theme="dark"]` override. Tailwind exposes them as `bg-canvas`, `text-ink`, `border-line`, and so on.
- **Repeated patterns** — section pills, video buttons, carousel controls, and the marquee — are small component classes in `src/input.css`. Everything else is a utility in the markup.
- **Class lists** stay readable: layout, spacing, type, color, then states, where practical.
- **Theme** is stored under the `portfolio-theme` key; without JavaScript the page stays in the light theme.
- **Images** use 512px/768px WebP variants; keep both when replacing a screenshot.

## Accessibility and behavior

- Skip link, visible focus rings, labelled controls, and an `aria-pressed` theme toggle.
- Custom video controls replace the native bar only after `app.js` runs; without JavaScript the native controls remain.
- The carousel is keyboard scrollable, keeps endpoint buttons in the tab order with `aria-disabled`, and hides its arrows when everything fits.
- `prefers-reduced-motion` disables the marquee animation (logos wrap into a static row), smooth scrolling, and transitions.

## Deployment

`npm run build` produces `dist/`, which is the publish directory.

- **Netlify** — `netlify.toml` already builds `dist/`.
- **Vercel** — `vercel.json` already builds `dist/` and sets the same headers.
- **GitHub Pages** — build locally or in CI, then publish `dist/`. Add a `CNAME` with `grgallosa.com` and keep `.nojekyll`.
- `_headers` contains the CSP and cache policy. It applies on Netlify; translate it for other hosts. The CSP allows only same-origin scripts and styles, so keep scripts external and avoid inline `style` attributes.

Update the canonical URL, Open Graph/Twitter metadata, Person JSON-LD, `robots.txt`, and `sitemap.xml` together if the production domain changes.
