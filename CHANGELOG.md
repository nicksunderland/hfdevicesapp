# Changelog

## 2026-10-24 (later) — Key trials: full-text baseline tables and doses

All 50 trial papers and 13 supplementary appendices obtained (RESHAPE-HF2 removed from the page).
Every trial card now shows the baseline characteristics table per arm, transcribed as printed, and
the doses actually reached, each with its table/page source. PICO and results unchanged.
Transcription checks: every number matched against the source text (only OCR misreads in scanned
papers failed, resolved from page images); every "n (%)" checked against arm size to detect swapped
columns (none). Corrections: PARADIGM-HF's achieved sacubitril/valsartan dose is not reported in the
supplement either; CONSENSUS does report a final mean enalapril dose (18.4 mg).

## 2026-10-24 — ESC 2026 HF guideline; new pages: Prevention (stage A/B), Key trials

New source: `esc-hf-2026` (2026 ESC Guidelines for the management of heart failure). `esc-hf-2021`
and `esc-hf-2023-update` are kept and marked `partially_superseded_by: esc-hf-2026`. Reviewed
row-by-row in PROPOSED.md first; the judgement calls made while applying it are listed in
`REVIEW-2026-10-esc-hf.md`.

**Classification** — HFmrEF removed. Recommendation tables are now two columns: HFrEF (LVEF <50%)
and HFpEF (≥50%). Every former HFmrEF grade is kept as a `supersedes` (“was …”) line on the HFrEF
cell. Per-recommendation LVEF thresholds (≤35%, ≤40%, <45%, ≥45%) are shown as an `lvef` tag.
The EF strip, legend and About page are updated to match.

**Evidence levels** — ESC 2026 uses A / B1 / B2 / C and regraded everything. Validator and legend
accept B1/B2; older documents keep plain B.

**Pharmacotherapy** — SGLT2i and MRA I A regardless of LVEF (MRA: steroidal for HFrEF, steroidal or
finerenone for HFpEF); ACE-I or ARNI I A, switch to ARNI I B1, ARB I A; ACE-I/ARB/ARNI IIb C in HFpEF;
loop diuretics I A; ivabradine IIa B1 (+ IIa C if beta-blocker intolerant); vericiguat IIb B1 at
LVEF <45%; hydralazine/ISDN IIa B2 (+ IIb C); digoxin row becomes cardiac glycoside (digoxin or
digitoxin) IIa B1 at LVEF ≤40%. New rows: FMT up-titration (I C); continuation of FMT including
improved LVEF (I C) with gradual withdrawal (IIb C). Doses checked against Table 11 (ramipril,
losartan, spironolactone starts; trandolapril, finerenone, digitoxin added).

**Devices** — ICD ischaemic I B1, non-ischaemic IIa B1; new: secondary prevention I A (any LVEF),
<40 days post-MI III B1, NYHA IV III C, wearable defibrillator IIb C, generator-replacement shared
decision IIa C. CRT strata regraded (LBBB 130–149 and non-LBBB ≥150 IIa C, non-LBBB 130–149 IIb C);
new: CRT rather than RV pacing for high-degree AV block IIa B1 (LVEF <50%), parallel FMT and CRT
planning IIb C, AV-node ablation + CRT IIa B1. New rows: RV-pacing review (IIa C), conduction system
pacing (no recommendation), interatrial shunt (no recommendation).

**Comorbidity** — IV iron I B1 / IIa B1; exercise I B1 / I B2 (+ rehab after DHF IIa B1); HF
management programme I B1 (+ education I A, adherence I B2); rapid up-titration I B2; vaccination
IIa C; NP-guided titration still no recommendation. AF ablation and TEER keep their AF 2024 / Valve
2025 grades with the HF 2026 grades alongside (IIa C; I B1 + IIb C). New rows: semaglutide or
tirzepatide IIa B1 (LVEF ≥45%, BMI ≥30) with bariatric surgery IIb C; PA-pressure monitoring
IIa B1 and non-invasive telemonitoring IIb B1; NSAIDs/COX-2 III B2.

**New page: Prevention (stage A/B)** — `data/hf-prevention.json`: Rec Tables 1–2 (BP <130, lifestyle,
SGLT2i and finerenone in T2DM/CKD, GLP-1 RA, statin; stage B ACE-I/ARB ≤40%, beta-blocker <50%,
post-MI eplerenone).

**New page: Key trials** — `data/hf-trials.json`, 51 trials: PICO, design, primary result,
`endpoint_met`, secondary results, ESC 2026 reference number. Full text was obtainable for 9
(baseline table per arm and achieved doses transcribed); the other 42 are from PubMed abstracts and
are labelled as such, with empty baseline tables. PDFs in `trials/` (git-ignored); `trials/README.md`
lists the naming scheme and the 42 still to download. Trial names in recommendation cells link to
their card (`trial_id`).

**Beyond guidelines** — finerenone, semaglutide, tirzepatide and digitoxin moved into graded rows;
omecamtiv mecarbil added (no recommendation). Corrected a wrong DOI on the pooled semaglutide analysis
(pointed to SELECT; now 10.1016/S0140-6736(24)01643-X).

**Gaps** — rewritten: 12 entries, all new or rewritten (LVEF 41–49% reclassification, MRA
population mismatch, improved EF, device thresholds vs the wider HFrEF band, ESC-vs-ESC grading
differences, CSP, GLP-1 outcomes, iron-deficiency definition, stage B evidence, vericiguat).

**Cardio-Renal-Metabolic** — ESC 2026 HF-prevention grades added as alternatives in the T2DM cells.

**Corrections found while verifying** — `quoted_in_guideline` re-set against the new source (the
2026 text does not quote the SGLT2i HRs; it does quote SCD-HeFT, MADIT-II, MADIT-CRT, COMPANION,
VICTOR, DIGIT-HF, CAPRICORN figures). ESC 2026 describes the SCD-HeFT 23% as “vs amiodarone”; the
paper reports it vs placebo — shown as a caveat.

`verified` set to 2026-10-24 on every row checked against ESC 2026. Rows sourced to Pacing 2021,
VA 2022, AF 2024, Valve 2025, KDIGO and DVLA were not re-read against their own documents and keep
their earlier date.

## 2026-08-26 — new tab: Cardio-Renal-Metabolic

New sources: `esc-dmvcd-2023` (2023 ESC Guidelines on cardiovascular disease in patients with
diabetes), `kdigo-ckd-2024` (KDIGO 2024 CKD guideline), `nice-ckd-2021` (NG203), `nice-t2dm-2026`
(NG28, last updated Feb 2026).

**New page** — Cardio-Renal-Metabolic: HF drugs (plus finerenone and GLP-1/GIP agonists, which
carry HF trial evidence but aren't yet ESC/NICE-graded for HF) cross-referenced against their
independent grading in CKD and T2DM/ASCVD guidelines. Structured as drug × domain (CKD, T2DM)
rather than drug × EF band — a new `columns` override on `RecommendationTable.astro` makes that
possible without a second component. Scope was deliberately narrowed to drugs that actually
overlap with something already on this site (ACE-I/ARB, SGLT2i, MRA, GLP-1/GIP) — ARNI and
beta-blockers were checked and dropped because neither guideline grades them independently for
CKD/T2DM outcomes beyond restating the HF recommendation.

**Non-ESC grading, carried verbatim, not translated** — KDIGO ("1A"/"2B", strength 1/2 + evidence
A–D) and NICE ("Offer"/"Consider", no letter grade at all) don't map onto ESC's Class/Level, so
forcing them into "I A" notation would misrepresent the source. Added `chip_label` (the literal
text to display) and `chip_style` (colour bucket, independent of `class`) to `Rec.astro`; the
verbatim popout switches to a single "Grade" column instead of separate Class/Level ones when
`chip_label` is set. `validate.mjs` checks `chip_style` validity for these rows instead of
enforcing the ESC class/level pairing rule that doesn't apply to them.

**Caught mid-build**: the first draft cited SELECT (semaglutide, CV outcomes) for the "GLP-1 RA
in T2DM+ASCVD" cell — but SELECT specifically excluded diabetics, exactly the trial-population-
mismatch error the house rules warn about. Replaced with LEADER (liraglutide, T2DM + high CV
risk) before publishing.

**Agent-specific evidence within a class** — added caveats (Cardio-Renal-Metabolic's ACE-I/ARB
row, and a shorter cross-reference on Pharmacotherapy's ARB row) documenting that ESC's own
HFrEF-evidence footnote names candesartan/losartan/valsartan, while its renal-outcome-trial
citations name captopril (ACE-I) and irbesartan/losartan/telmisartan (ARB). Losartan is the only
agent named on both lists — candesartan/valsartan aren't cited for renal outcomes, irbesartan/
telmisartan aren't cited for HFrEF outcomes. Previously the site said "ACE-I or ARB" as if
evidence transferred uniformly across every agent in the class.

## 2026-08-26 — presentation overhaul: PICO(R), DOI links, source popouts, About page

**Pharmacotherapy page restructuring**
- Merged the standalone "HFrEF only" tab into the bottom of the Pharmacotherapy table
  (Ivabradine, Vericiguat, Hydralazine/nitrate, Digoxin now sit there with empty HFmrEF/HFpEF
  cells) rather than a separate page; removed `data/hf-hfref-only.json`, `hfref-only.astro`,
  and its nav entry.
- Merged the two "IV iron" rows (symptoms/QoL and hospitalisation-reduction) into one row with
  the second as an alternative, matching how CRT and ICD already model multiple graded
  recommendations per therapy.

**Trial evidence — PICO(R) format**
- Every trial across Pharmacotherapy, Devices, Comorbidity, and Pipeline (~55 entries) rewritten
  from the old free-text `endpoint`/`effect` pair to structured Population / Intervention /
  Control / Outcome / Result fields, rendered as a labelled block with a faint dotted rule
  between multiple trials in one cell.
- Result colour is now driven by an explicit `direction` field (`improvement` / `neutral` /
  `detrimental` → green / grey / red) instead of regex-sniffing the old free-text effect string,
  which had been misclassifying neutral results (e.g. DANISH) as harmful.
- Added a DOI link (superscript ↗, hover shows the DOI, opens in a new tab) to every trial whose
  primary publication could be verified against a real journal/DOI-resolver page — 41 trials on
  first pass, all independently checked rather than taken from memory.

**Source verification — "as it appears in the source" popout**
- Recommendations with confirmed verbatim guideline text (54 across Pharmacotherapy, Devices,
  and Comorbidity) now show a small dropdown table, styled like the guideline's own recommendation
  tables, when the Class/Level chip is clicked — reproducing the exact wording, class, and level
  as published, with the original reference-number superscripts. Every string was grep-confirmed
  against the extracted PDF text before being written; none were reconstructed from memory.
- Click-away closes the popout; clicking a different chip closes the previous one first.

**Layout and legend fixes**
- Driving tab moved to the end of the nav.
- Citation footer shortened ("Recommendation Table 1" → "Table 1", "HF Focused Update" → "HF
  update") and now wraps correctly.
- PICO lines use a hanging indent so a wrapped second line aligns with the text, not the P/I/C/O/R
  label.
- Multiple recommendations in one cell (e.g. CRT's alternatives) now get a full separating rule
  instead of running together.
- Class/Level legend: Level now renders as its own row with A/B/C shown as grey tiles (matching
  the Class row's chip style) instead of one run-on sentence sharing a line with Class.

**New page**
- About (`/about/`): what the site is, how content is sourced and verified, how trial evidence
  is presented, how the site is kept current, how it was built, and contact details.

## 2026-08-26 — guideline refresh: pacing, VA, AF, valve; citation corrections

New guidelines added: esc-af-2024, esc-cm-2023, esc-csp-2023, esc-myocarditis-2025,
esc-syncope-2018, esc-va-2022, esc-valve-2025, nice-hf-2025, nice-crt-2014, nice-ahf-2021,
nice-af-2021, dvla-driving-2025 — plus full text of esc-pace-2021 and esc-hf-2023-update,
previously cited without the underlying PDF.

**Source registry**
- Registered the missing `esc-af-2024` entry; corrected `esc-csp-2023` (was mis-registered as
  NICE 2021, is actually EHRA 2023) and `dvla-driving-2025` (title had been copy-pasted from
  NICE AF); fixed `esc-hf-2023-update`'s file pointer.
- Added a `short` tag to every source (e.g. "HF" vs "Pacing") — several sources share the same
  society + year and were rendering identical, ambiguous citations (e.g. esc-hf-2021 and
  esc-pace-2021 both "ESC 2021").

**Citation corrections (first-ever page verification against the PDFs — flagged as an open
task since seeding)**
- 9 `source.section` corrections: esc-hf-2021's "other drugs" subsections and device chapter
  were all cited one section off (e.g. ICD/CRT cited §5.5.1/§5.5.2, an overview figure, instead
  of §6.1.2/§6.2); STRONG-HF cited the wrong Recommendation Table in esc-hf-2023-update (Table 4
  is finerenone/CKD, unrelated). Class/Level unchanged in every case.
- CRT's non-LBBB 130–149ms alternative was citing esc-hf-2021, which doesn't contain that row —
  corrected to esc-pace-2021, which does.

**Devices** — added: a Class III exclusion (QRS <130ms, no RV pacing indication); an ICD
alternative for asymptomatic (NYHA I) ischaemic patients (esc-va-2022); the full CRT-in-AF
branch across all three EF bands (esc-pace-2021 §6.3).

**Gaps** — rewrote the pacing-induced-cardiomyopathy entry: esc-hf-2021/esc-pace-2021 already
codify a IIa B CRT-upgrade trigger at LVEF ≤35%; the real gap is narrower than previously
stated (the 36–49% band only). Added two NICE-vs-ESC divergence entries: MRA in HFpEF, and the
QRS floor for CRT.

**Comorbidity** — added AF catheter ablation in HFrEF (esc-af-2024) and TEER for severe
ventricular secondary MR (esc-valve-2025).

**New page** — Driving (`data/dvla-driving.json`): DVLA restrictions for pacemaker/ICD/CRT-P/
CRT-D by Group 1 vs Group 2 licence.

**Presentation** — `Rec.astro` previously rendered only the parent row's source for every
alternative underneath it; alternatives can now carry (and display) their own source, which
several of the additions above require. Site masthead simplified (title, removed source list
and disclaimer line from the header).

Verified set to 2026-08-26 on every row touched or re-checked this cycle. Rows not checked
keep their prior verified date.

## 2026-08-26 — initial

Seeded from ESC 2021 HF, ESC 2023 Focused Update and ESC 2021 Pacing/CRT.

- Pharmacotherapy: 7 rows across HFrEF / HFmrEF / HFpEF
- Devices: ICD and CRT
- Comorbidity: IV iron, exercise, HF management programme, rapid up-titration, vaccination, NP-guided titration
- HFrEF-only: ivabradine, vericiguat, hydralazine/ISDN, digoxin
- Beyond guidelines: finerenone, semaglutide, tirzepatide, digitoxin, balcinrenone, vicadrostat

Section references are populated but have **not** been page-verified against the PDFs.
First task on setup: confirm each `source.section` and correct any that are wrong.
