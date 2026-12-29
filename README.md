# HoppyBrew website

The website for [HoppyBrew](https://github.com/boroylab/hoppybrew),
published with GitHub Pages for <https://hoppybrew.eu/>.

The [shared recipes](https://github.com/boroylab/recipes) stay at
<https://boroylab.github.io/recipes/>. Never set a custom domain on a
repository called `boroylab.github.io`: GitHub would then redirect the recipes too,
and the app refuses redirects when it fetches them.

- `index.html`, `sk/index.html` and `cs/index.html`: the front page in English, Slovak and
  Czech. The three have the same parts in the same order: change them together
- `install/`, `install/sk/` and `install/cs/`: the installation guide in English, Slovak and
  Czech. The three have the same parts in the same order: change them together. The words
  of buttons and pages are the app's own (its `public/locales/`)
- The bar on top is the same on all six pages: menu, language, light and dark. Its language
  menu goes to the same page in the other language
- `assets/theme.js` and `assets/page.js`: the light and dark button, the language menu and the
  copy buttons, for all pages
- `assets/front.js`: the films, the chart of steps above each film and the large screenshots of the
  front pages. When a film is cut again, change `data-from` and `data-to` of its steps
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

## Licence

The pages' own code (HTML, CSS and scripts) is under the same licence as HoppyBrew: the GNU AGPL,
version 3 or later. The texts, screenshots, films, logo and the name HoppyBrew are
© 2024–2026 Asbjorn Bordoy, all rights reserved.

## Ideas and corrections

A wrong word, a broken link or a better translation: tell us in an
[issue](https://github.com/boroylab/hoppybrew/issues). Changes to the pages are made by the
maintainer; pull requests from others are not taken for now.

Preview locally:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```
