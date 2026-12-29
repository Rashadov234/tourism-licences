# Lebanon tourism licences

An interactive look at 137 tourism establishments licensed in Lebanon between 2000 and 2019.
Built with React and Vite. No other runtime dependencies.

Data: [Gherbal Initiative](https://elgherbal.org/en/dashboards/2).

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

The page opens at http://localhost:5173.

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the site and reloads on save   |
| `npm run build`   | Creates the production site in `dist` |
| `npm run preview` | Serves the production build locally   |
| `npm run lint`    | Checks the code for mistakes          |

## Put it on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import the repository.
3. Vercel detects Vite by itself. Keep the settings and press **Deploy**.

Or from the terminal, inside this folder: `npx vercel`.

The site is in English and Arabic, with three pages in each: `/en/` (overview), `/en/years`,
`/en/registry`, and the same under `/ar/`. A bare address such as `/` or `/years` opens the
English page. The pages are drawn in the browser, so `vercel.json` sends every address to
`index.html`. On another host, set up the same fallback, or the pages will give a 404 when
opened directly.

## Where things are

```
src/
  App.jsx        Page layout and the state shared between its parts
  data/          The registry and the map shapes (JSON)
  constants/     Categories, views and pages: most texts are here
  scenes/        One file per view: where the windows go and what is drawn behind them
  components/    The parts of the page
  hooks/         Filters, stage size and the page route
  utils/         Sorting, searching, formatting
  styles/        One CSS file per part of the page; colours are in base.css
```

## How the stage works

Every view has a section of its own, and each section's stage holds its own 137 windows.
They are ordinary buttons that are never re-created. Each scene has a
`computeLayout({ width, height })` function that returns a position for every establishment.
When a stage is resized, the windows get new positions and a CSS transition moves them.
The filters are shared, so the same windows are lit in every section.

- `components/Stage.jsx` puts the layers together.
- `scenes/index.js` describes what a scene file must export.

## Common changes

| To change…                      | Edit                              |
| ------------------------------- | --------------------------------- |
| A title or description of a view | `src/constants/views.js`          |
| The pages and their banner cards | `src/constants/pages.js`          |
| Buttons, labels, other interface text, in both languages | `src/i18n.js` |
| Colours                          | `src/styles/base.css`; window colours in `src/constants/categories.js` |
| An establishment                 | `src/data/establishments.json`    |

Two things are written for exactly today's data. If rows are added or removed, also update:

- `windowPoints` in `lebanonMap.json`, one point per establishment outside Beirut
- the numbers written in the texts in `src/constants` and `src/components/Hero.jsx`
