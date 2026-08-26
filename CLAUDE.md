# Working rules for this repository

This site renders clinical guideline recommendations. Accuracy and traceability matter more
than completeness, and far more than speed. Read this file fully before changing anything.

## The one rule everything else follows from 

**Never state a recommendation that you cannot point to in a source document.**
If a guideline is silent on something, that silence is the finding. Record it. Do not
extrapolate from an adjacent EF band, a related drug class, or another society's position.

## What you may and may not edit

| Path | Permission |
|---|---|
| `data/*.json` | Edit freely, subject to the rules below |
| `guidelines/` | Read only. Never delete or overwrite a PDF |
| `src/` | Do not edit unless explicitly asked to change the site's presentation |
| `CHANGELOG.md` | Append only |
| `PROPOSED.md` | Overwrite each review cycle |

Content and presentation are deliberately separated. If a recommendation needs a new field
to render correctly, say so and propose the schema change — do not work around it by putting
markup inside a data value.

## Required fields

Every recommendation object must carry:

- `class` — one of `I`, `IIa`, `IIb`, `III`, or `null`
- `level` — one of `A`, `B`, `C`, or `null`
- `source.doc` — a key present in `data/sources.json`
- `source.section` — the section or recommendation-table number in that document

A recommendation with no `source.section` does not go in. Leave it out and note the gap.

`class: null` means the guideline makes no recommendation. This is different from a Class III
(not recommended / harm), and different again from "we haven't checked yet". Use `verified: null`
for the last case.

## Effect sizes and provenance

Each trial entry has `quoted_in_guideline`:

- `true` — the percentage or hazard ratio appears in the guideline's own text
- `false` — the guideline cites the trial but not the figure; the number comes from the
  primary publication

Both are acceptable. Silently mixing them is not — the site renders them differently and the
provenance footer is generated from this field. If you cannot establish which applies, set
`quoted_in_guideline: null` and flag it in PROPOSED.md.

Effect sizes are written as they were reported. Do not convert a hazard ratio into a percentage,
do not round, and do not restate a relative reduction as an absolute one. If a trial missed its
primary endpoint, `endpoint_met: false` — even when a subgroup was positive.

## Quotation

Guideline text may be quoted in a `quote` field only where the exact wording carries meaning
that paraphrase would lose (a defined threshold, an explicit statement of absent evidence).
Keep quotes under 15 words and no more than one per source document per page. Everything else
is paraphrased.

## The update cycle

When a new guideline arrives:

1. The PDF goes in `guidelines/` with a matching entry in `data/sources.json`. Do not remove
   the superseded document — recommendations are replaced in parts, not wholesale, and rows
   may need to render "2021 §7.3.4, superseded 2026 §x".
2. Work through every existing row. For each, write one line to `PROPOSED.md`:
   `unchanged` / `changed` / `new` / `superseded`, with the section reference in the new
   document and, for `changed`, the old and new values.
3. Stop there. Do not touch `data/` until the proposal has been reviewed.
4. On approval, apply the changes, set `verified` to today's date on every row you checked
   — including the unchanged ones — and append a dated entry to `CHANGELOG.md`.

Rows you did not check keep their old `verified` date. Never update `verified` in bulk.

## Things that have caused errors before

- **EF thresholds are exact.** `≤35%`, `<40%`, `41–49%`, `≥45%`. Never round or approximate,
  and never assume a trial's enrolment threshold matches the guideline's recommendation threshold.
- **Trial population ≠ recommendation population.** TOPCAT enrolled EF ≥45%; the signal was in
  EF <55%; the ESC recommendation is for HFmrEF. Record all three where they differ.
- **Symptoms are part of the definition.** All HF phenotype definitions require symptoms ± signs.
  An EF value alone is not heart failure and rows should not read as though it were.
- **Recovered EF is a different clinical situation** from de-novo disease at the same EF.
  Where a guideline says so, capture it in `notes`.
- **Reversible causes gate several pacing indications.** Where a recommendation is conditional
  on excluding a correctable cause, that condition belongs in `criteria`, not in a footnote.

## Tone of the rendered site

Terse. Clinical shorthand is expected — the audience reads guidelines for a living. No
patient-facing explanation, no motivational framing, no advice to consult a specialist.
The gaps sections are the exception: those are written in prose because they carry judgement
rather than data, and they should say plainly where the evidence runs out.
