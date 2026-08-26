# Changelog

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
