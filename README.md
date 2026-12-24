# alberoconsultancy.com

The Albero Consultancy website. It is a static site served by GitHub Pages: every push to `main` publishes it.

## How the pages are made

The `.html` files, `sitemap.xml`, `robots.txt` and `llms.txt` in the root are generated. Do not edit them by hand, because the next build overwrites them.

| To change | Edit |
| --- | --- |
| Text on the homepage, the three lead ESG pages, the tax, accounting, advisory and contact pages, the menu and the footer | `tools/build/build.js` |
| Text on the eight reporting and communications pages | `tools/build/services.js` |
| The tree on the homepage | `tools/build/scene.js` |
| The small illustrations | `tools/build/art.js` |
| Colours, layout, Eco mode | `assets/site.css` |
| Menus, Eco toggle, filing-date checker | `assets/site.js` |

Then rebuild (needs Node.js, no packages to install):

```
node tools/build/build.js
```

Pages have addresses without `.html`, for example `/esg-reporting`. The old `/home` address forwards to `/`.

## Facts and sources

Pages that state a rule, a rate or a date link to the official source they came from. The date the facts were last checked is the `CHECKED` value at the top of `tools/build/build.js`. Check the sources again before changing it.

## Fonts

Outfit and Albert Sans are served from `assets/fonts`. Both are under the SIL Open Font License. The licence texts are in the same folder.
