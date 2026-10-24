# Trial PDFs

Primary publications behind `data/hf-trials.json` (the Key trials page). PDFs are not committed
(publisher copyright) — `trials/*.pdf` is git-ignored, like `guidelines/*.pdf`.

## Naming

`YYYY-<trial-id>-<first-author-surname>-<journal>.pdf`, e.g. `2019-dapa-hf-mcmurray-nejm.pdf`.
Group-authored papers use `group`, `investigators` or `anon`. The `<trial-id>` is the `id` in
`data/hf-trials.json`. Supplementary appendices, if added, use the same stem with `-supp`:
`2014-paradigm-hf-mcmurray-nejm-supp.pdf`.

## Status (2026-10-24)

All 50 main papers and 13 supplements are present, and every trial's baseline table and achieved
doses are transcribed into `data/hf-trials.json` (`extracted_from: full_text`). RESHAPE-HF2 was
dropped from the trials page.

Checks run on the transcription: every number was matched against the paper's own text (main
paper, supplement, or OCR); the only misses were OCR misreads in the scanned papers, where the
value was taken from the page image. Every "n (%)" value was checked against its arm size to catch
swapped columns (none found). Where a paper prints the control column first, `table_source` says so.

Four papers are image-only scans with no text layer — CONSENSUS, SOLVD-Treatment,
SOLVD-Prevention, SAVE. They were OCR'd for checking; transcribe their tables from the page
image, not from OCR text.

## Supplementary appendices needed

Checked by reading each paper's Table 1 and Results. A supplement is listed only where the main
paper lacks something the Key trials card shows: baseline background therapy, natriuretic
peptides, core comorbidities, or achieved dose for a titrated drug.

| Save as | Trial | What the main paper is missing | Where the paper points |
|---|---|---|---|
| `2014-paradigm-hf-mcmurray-nejm-supp.pdf` | PARADIGM-HF | Mean achieved sacubitril/valsartan dose — **not in the supplement either** (it gives pre-trial ACE-I/ARB doses only) | Supplementary Appendix |
| `2020-victoria-armstrong-nejm-supp.pdf` | VICTORIA | Background therapy (ACE-I/ARB/ARNI, BB, MRA), diabetes, AF, eGFR | Table S1 |
| `2014-topcat-pitt-nejm-supp.pdf` | TOPCAT | Diabetes, AF, eGFR, background therapy ("selected" Table 1 only) | Table S1 |
| `2021-emperor-preserved-anker-nejm-supp.pdf` | EMPEROR-Preserved | Background therapy (RAS inhibitor, BB, MRA) | Supplementary Appendix |
| `2022-deliver-solomon-nejm-supp.pdf` | DELIVER | NT-proBNP, AF, background therapy | Supplementary Appendix |
| `2025-digit-hf-bavendiek-nejm-supp.pdf` | DIGIT-HF | NT-proBNP; achieved digitoxin dose / serum concentration | Supplementary Appendix |
| `2023-heart-fid-mentz-nejm-supp.pdf` | HEART-FID | LVEF and NT-proBNP rows; number of FCM doses given | Supplementary Appendix |
| `2018-castle-af-marrouche-nejm-supp.pdf` | CASTLE-AF | Age, LVEF, diabetes, renal function, all background therapy | Tables S1–S3 |
| `2018-coapt-stone-nejm-supp.pdf` | COAPT | GDMT use and doses (central to interpreting COAPT vs MITRA-FR) | Tables S6–S7 |
| `2018-mitra-fr-obadia-nejm-supp.pdf` | MITRA-FR | Background medical therapy | Table S2 |

Optional — useful but not needed for the card:

| Save as | Trial | Adds |
|---|---|---|
| `2016-danish-ber-nejm-supp.pdf` | DANISH | Proportion at target doses of HF drugs (Table S1) |
| `2022-strong-hf-mebazaa-lancet-supp.pdf` | STRONG-HF | Definition of "optimal" doses (appendix p 5); doses by LVEF (pp 10–14) |
| `2025-victor-butler-lancet-supp.pdf` | VICTOR | Full baseline table (appendix p 26) |

## Main paper is enough

Everything the card needs is in the main paper (Table 1 plus an achieved-dose or
on-target statement in the Results) for:

Val-HeFT, CHARM-Alternative, HEAAL, CIBIS-II, MERIT-HF, COPERNICUS, SENIORS, RALES, EMPHASIS-HF,
DAPA-HF, EMPEROR-Reduced, DIG, A-HeFT (baseline is Table 2), SHIFT, CHARM-Preserved, PEP-CHF,
PARAGON-HF, FINEARTS-HF, STEP-HFpEF, STEP-HFpEF DM, SUMMIT, SOLVD-Treatment, SOLVD-Prevention,
SAVE, CAPRICORN, EPHESUS, MADIT-II, SCD-HeFT, COMPANION, CARE-HF, MADIT-CRT, RAFT, BUDAPEST-CRT,
AFFIRM-AHF, IRONMAN, VICTOR, STRONG-HF.

Device, ablation and mitral trials have no "dose reached"; the card will say so.

## No supplement exists, and the gap stays

- **CONSENSUS (1987):** Table 1 has no LVEF (enrolment was NYHA IV, not EF-based) and no
  natriuretic peptides (pre-dates routine use). The final mean enalapril dose (18.4 mg) is reported.
- **PARADIGM-HF:** the mean achieved sacubitril/valsartan dose is in neither the paper nor its
  appendix.
- **DIGIT-HF:** NT-proBNP is not reported in the paper or appendix.
- **TRACE (1995):** no achieved trandolapril dose reported.
- **Pre-2000 trials generally:** no natriuretic peptides; no MRA or SGLT2i background (pre-dates
  them). These cells will read "not reported", not "pending".
