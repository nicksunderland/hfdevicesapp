# HF guideline reference

A static site that renders clinical guideline recommendations from structured data.
Content lives in `data/*.json`; the site is generated from it. Nobody edits HTML.

Pages: Pharmacotherapy, Prevention (stage A/B), Devices, Comorbidity, Cardio-Renal-Metabolic
(HF drugs with independent grading in CKD/T2DM guidelines), Key trials (PICO, baseline
characteristics and achieved doses), Beyond guidelines (pipeline drugs), Gaps (where the
evidence, or agreement between societies, runs out), Driving (DVLA restrictions), About.

Recommendation tables follow the ESC 2026 phenotypes: HFrEF (LVEF <50%) and HFpEF (≥50%).
HFmrEF no longer exists; former HFmrEF grades are carried as `supersedes` on the HFrEF cell.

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

Register it in the `nav` array in `src/layouts/Sheet.astro`. `RecommendationTable` +
`Rec.astro` is for anything with a Class/Level (it already handles multi-strata
recommendations via `alternatives`, each of which can carry its own `source`, `verbatim`,
`notes`, `caveat`, or `quote`). For content that doesn't carry a class/level — Driving is
the example — write a dedicated table component instead (see `DrivingTable.astro`) rather
than forcing it through the chip/legend machinery.

The column set defaults to the two ESC 2026 phenotypes (`hfref`, `hfpef`), but a dataset can override it with its own
`columns: [{ key, label }]` (see `data/hf-cardiorenal.json`, which uses `ckd`/`t2dm` instead
of `hfref`/`hfmref`/`hfpef`) for tables organised on a different axis entirely.

## Fields added for ESC 2026

- `level` may be `B1` or `B2` (ESC 2026 split Level B). Older documents keep plain `B`.
- `lvef` — the recommendation's own threshold, verbatim (`"≤35%"`, `"<45%"`). The HFrEF column
  now spans LVEF <50%, so any narrower threshold must be stated here, not left implied by the column.
- `supersedes` — `[{doc, section, class, level, population}]`: the grade(s) this recommendation
  replaced. Rendered as a grey “was …” line. Use it whenever a row moves to a newer document, so
  “2021 §7.3.4 IIb C → 2026 Rec Table 5 I A” stays visible.
- `trial_id` on a trial entry links it to the Key trials page; the validator checks the id exists.
- `intro` on a dataset renders a short definitions note above the table (used on Prevention).

## Key trials (`data/hf-trials.json`)

One entry per landmark trial: PICO, design, n, follow-up, primary result as reported,
`endpoint_met`, `direction`, secondary results, and — from the full paper only — `demographics`
(per arm, transcribed exactly as printed, never pooled or converted) and `doses` (achieved doses,
discontinuation). `extracted_from` is `full_text` or `abstract`; abstract-only trials show empty
baseline tables rather than numbers from a secondary source. PDFs live in `trials/` (see
`trials/README.md` for naming and the list still to download); `guideline_refs` gives the ESC 2026
reference number.

## Non-ESC grading (KDIGO, NICE, ...)

Not every source uses ESC's Class I–III / Level A–C. KDIGO grades 1/2 (strength) + A–D
(evidence quality); NICE uses plain-language strength ("Offer", "Consider") with no letter
at all. Never translate one system into another's notation — a KDIGO "1A" is not an ESC
"I A", and displaying it as one misrepresents the source. Instead set `chip_label` (the
literal text to show, e.g. `"1A"` or `"Offer"`) and `chip_style` (one of `k1`/`k2a`/`k2b`/`k3`/`k0`,
picked for strength — strong/green, weaker/amber, against/red — not for a false ESC
equivalence). `class`/`level` can still be set for internal bucketing, but `chip_label` always
wins for display, and the verbatim popout switches to a single "Grade" column instead of
separate Class/Level ones when `chip_label` is present. Set `dataset.mixedGrading = true` on
a page that uses this so the legend explains it.

## Trial evidence: PICO(R)

Each entry in a `trials` array is structured, not free text:

```json
{
  "name": "DAPA-HF",
  "doi": "10.1056/NEJMoa1911303",
  "population": "NYHA II-IV, elevated NT-proBNP, eGFR ≥30",
  "intervention": "Dapagliflozin 10 mg od + OMT",
  "control": "Placebo + OMT",
  "outcome": "CV death or worsening HF",
  "result": "HR 0.74 (0.65-0.85) — 26% relative risk reduction",
  "direction": "improvement",
  "quoted_in_guideline": true
}
```

`population` is omitted where there's nothing notable beyond the EF stratum already implied
by the row — don't pad it. `direction` is `improvement` / `neutral` / `detrimental` and
drives the colour of the result line (green / grey / red) — set it from the trial's actual
finding, not from whether the number looks big. `doi`, if present, renders as a small
superscript link on the trial name; only add one you've verified against the actual journal
page or a DOI resolver, never from memory.

## Verbatim source popouts

A recommendation can carry `verbatim` (and optionally `verbatim_refs` for the guideline's own
reference-number superscripts): the guideline's exact wording for that specific graded
recommendation. If present, the Class/Level chip becomes clickable and opens a small table
styled to resemble the source guideline's own recommendation tables. This exists so a reader
can check the site's claim against the original wording without opening the PDF — which means
`verbatim` text must be copied exactly from the source, confirmed by grep or direct reading of
the extracted PDF text, never reconstructed from memory or paraphrased. Leave it out entirely
rather than approximate it. `class: null` rows don't get one — there's no table row to quote.

## What the validator catches

- A recommendation with no `source.doc` or `source.section`
- A source key not present in `sources.json`
- An invalid class or level, or a class with no level (skipped in favour of a `chip_style`
  check when `chip_label` is set — see Non-ESC grading above)
- A trial missing `quoted_in_guideline`, or a `trial_id` with no Key-trials entry
- A `supersedes` entry with an unknown source or no section
- Key-trials entries missing PICO fields, `endpoint_met`, a valid `direction`, or `table_source`
  for any transcribed baseline data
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

**A drug class isn't one drug.** "ACE-I or ARB" hides that the HFrEF trials and the renal
outcome trials often used different named agents (candesartan/valsartan for HF, losartan/
irbesartan for CKD) — evidence for one molecule doesn't automatically transfer to another
in the same class. Where this matters, say which agent the trial actually used, in a
`caveat`, rather than letting the class-level recommendation imply uniform evidence.
