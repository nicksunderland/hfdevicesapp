# HF guideline reference

A static site that renders clinical guideline recommendations from structured data.
Content lives in `data/*.json`; the site is generated from it. Nobody edits HTML.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # schema + provenance validation
npm run build    # static output to dist/
```

## Deploy

Push to GitHub, enable Pages, point it at the Actions build. Set `site` and `base`
in `astro.config.mjs` first. Netlify and Cloudflare Pages work with zero config.

## Add a guideline

1. PDF into `guidelines/`, entry into `data/sources.json`.
2. Ask Claude to review every row against it and write findings to `PROPOSED.md`.
3. Read the proposal. Approve or push back.
4. Claude applies to `data/`, bumps `verified` dates, appends to `CHANGELOG.md`.
5. `npm run check`, review `git diff`, commit.

Step 3 is the one that matters. Everything else is mechanical.

## Add a new table

Copy the shape of an existing dataset into `data/your-topic.json`, then add a page:

```astro
---
import Sheet from '../layouts/Sheet.astro';
import RecommendationTable from '../components/RecommendationTable.astro';
import data from '../../data/your-topic.json';
---
<Sheet title="Your topic" currentPath="/your-topic/">
  <RecommendationTable dataset={data} />
</Sheet>
```

Register it in the `nav` array in `src/layouts/Sheet.astro`. Pacing indications,
ICD indications and AF rate/rhythm control are the obvious next sheets — the
component already handles multi-strata recommendations via `alternatives`.

## What the validator catches

- A recommendation with no `source.doc` or `source.section`
- A source key not present in `sources.json`
- An invalid class or level, or a class with no level
- A trial missing `quoted_in_guideline`
- A quote of 15 words or more
- Rows not verified in over 12 months

It exits non-zero on errors, so it works as a pre-commit hook or CI step.

## Deliberate design choices

**`class: null` is not the same as Class III.** Null means the guideline is silent;
III means it recommends against. The site renders them differently because they mean
different things at the bedside.

**Effect sizes carry provenance.** `quoted_in_guideline: false` renders with a dotted
underline — the guideline cites the trial but not the number. Mixing the two silently
is how a cheatsheet becomes untrustworthy.

**Superseded guidelines stay.** Recommendations are replaced in parts, not wholesale.

**`verified` is per row, never bulk-updated.** A row nobody has checked since 2023
should look different from one checked last week.
