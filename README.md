# HoppyBrew website

The website for [HoppyBrew](https://github.com/hoppybrew/hoppybrew),
published with GitHub Pages for <https://hoppybrew.eu/>.

The [shared recipes](https://github.com/hoppybrew/recipes) stay at
<https://hoppybrew.github.io/recipes/>. Do not set a custom domain on the
`hoppybrew.github.io` repository: GitHub would then redirect the recipes too,
and the app refuses redirects when it fetches them.

- `index.html`: the front page
- `install/`, `install/sk/` and `install/cs/`: the installation guide in English, Slovak and
  Czech. The three have the same parts in the same order: change them together. The words
  of buttons and pages are the app's own (its `public/locales/`)
- `assets/theme.js` and `assets/page.js`: the light and dark button and the copy buttons,
  for all pages
- `assets/style.css`: all styling (no web fonts, no external requests)
- `assets/dark.css`: the dark colours. The page follows the computer's setting; the
  button at the top changes it, and the browser remembers the choice
- `images/`: logo, brand SVGs and screenshots (from the app repo's
  `documents/images/`)
- `images/install-*.webp`: the guide's pictures, for each language in light and dark
- `images/social-preview.png`: the picture shown when someone shares a link
- `video/plan.mp4` and `video/brew.mp4`: the two films, made from the app's demo data
- `.nojekyll`: tells GitHub Pages to serve the files as they are

Brand assets come from the app repo's `documents/images/brand/`:
`icon.svg`, `wordmark.svg`, `emblem.svg` and variants. The logo is
`logo.png` (the hop mug on dark green).

Preview locally:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```
