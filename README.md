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
| Colours, layout, dark mode | `assets/site.css` |
| Menus, dark mode switch, filing-date checker, dated lists, the brief form | `assets/site.js` |

Then rebuild (needs Node.js, no packages to install):

```
node tools/build/build.js
```

Pages have addresses without `.html`, for example `/esg-reporting`. The old `/home` address forwards to `/`.

## Facts and sources

Pages that state a rule, a rate or a date link to the official source they came from. The date the facts were last checked is the `CHECKED` value at the top of `tools/build/build.js`. Check the sources again before changing it.

## Things that keep themselves up to date

- The filing-date checker offers last year, this year and next year, worked out from today's date.
- A dated item (`data-on="YYYY-MM-DD"`) is marked "Passed" or "In force" once its day has gone by.
- The build stops if a page title is longer than 60 characters or a description longer than 160, the lengths search results show.

## Contact routes

Each service page ends with an "Ask Albero about…" box. Its prompts are in the `ASK` list in `tools/build/build.js`. "Send a brief" opens the form on the contact page, which writes the message and hands it to the visitor's own email or WhatsApp. The site itself sends and stores nothing.

## Fonts

Outfit and Albert Sans are served from `assets/fonts`. Both are under the SIL Open Font License. The licence texts are in the same folder.
