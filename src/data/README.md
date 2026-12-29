# Site data

Everything the site shows, apart from the code that draws it, is in the JSON files in this
folder. A CMS can edit these files directly; the site reads them when it is built.

## Conventions

- **Translatable text** is always an object with one value per language:
  `{ "en": "By type", "ar": "حسب النوع" }`. Every text needs both `en` and `ar`.
- **Lists** are arrays of objects in display order. Each object has an `id`: a short, lowercase
  name in English with hyphens (`mount-lebanon`, `ski-school`). Other files and the
  establishments refer to items by this `id`, so do not change an `id` once it is in use.
- **Colours** are hex codes (`"#0c9fc1"`).
- **Numbers in texts** (137, 68, 15…) are written by hand. If the establishments change,
  update the texts that quote them.

## Files

### `establishments.json`

The registry: an array with one object per establishment.

| Key | Value |
| --- | --- |
| `id` | Unique id, e.g. `"te-001"` |
| `licenceNumber` | Licence number as written, or `""` when not legible |
| `nameEn`, `nameAr` | Name in English and in Arabic |
| `investor` | Investor, in Arabic as written, or `""` |
| `street`, `city` | Address parts, in Arabic as written. `"العام"` means blank |
| `type` | Detailed type: an `id` from `establishmentTypes` in `categories.json` |
| `typeGroup` | Broad type: an `id` from `typeGroups` |
| `classification` | Official grade: an `id` from `classifications` |
| `classificationAr` | The grade as written in the Arabic registry |
| `stars` | Number of stars, or `null` |
| `governorate` | An `id` from `governorates` |
| `licenceDate` | `"YYYY-MM-DD"`, or `null` when not legible |
| `year` | Licence year, a number |
| `legibility` | How readable the row was in the scan: an `id` from `legibilityLevels` |

### `categories.json`

The values establishments are grouped and filtered by.

| Key | Value |
| --- | --- |
| `typeGroups[]` | `id`, `label`, `shortLabel` (for narrow charts), `color` (the window colour) |
| `governorates[]` | `id`, `label`, `shortLabel` |
| `classifications[]` | `id`, `label`, `shortLabel`. Listed top floor first |
| `legibilityLevels[]` | `id`, `label` (on filter chips), `shortLabel` (badges) |
| `establishmentTypes[]` | `id`, `label` |
| `licenceYears` | `first` and `last` year shown on the year chart |

### `views.json`

The charts. `views[]`: `id` (also the section's anchor, e.g. `#map`), `title`, `description`,
`dimension`: the establishment key the chart groups by (`governorate`, `classification`,
`typeGroup` or `year`).

### `pages.json`

The pages. `pages[]`:

| Key | Value |
| --- | --- |
| `id` | Page name |
| `path` | Address after the language: `"/"`, `"/years"`. The full address is `/en/years`, `/ar/years` |
| `title` | Browser tab title |
| `sections` | `id`s from `views.json`, in order |
| `bannerCard` | `null`, or `{ "caption": {…}, "accentColor": "#…" }` to list the page on the overview's banner |

The overview lays its sections out by hand (the map, then two charts side by side), so
changing its `sections` needs a code change in `src/App.jsx`.

### `site.json`

| Key | Value |
| --- | --- |
| `defaultLanguage` | Language for addresses without one, e.g. `/` |
| `languages[]` | `code` (first part of every address), `name` (in that language, for the switch), `direction` (`"ltr"` or `"rtl"`), `dateLocale` (how dates are written) |
| `text` | Every button, label and message: `{ "key": { "en": …, "ar": … } }`. Words in braces, such as `{count}`, are filled in by the site: keep them as they are |

### `lebanonMap.json`

The map's shapes and the point where each window sits. Drawn for today's data: if
establishments outside Beirut are added or removed, `windowPoints` needs one point more or
fewer for that governorate.
