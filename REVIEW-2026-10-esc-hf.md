# Review: choices made applying ESC 2026 HF (2026-10-24)

You asked me to apply ESC 2026 and finish the site without stopping, guessing where a decision was
needed. This file lists every guess and everything I could not verify, so you can review each one.
Data changes are summarised in `CHANGELOG.md`; the row-by-row verdicts are in `PROPOSED.md`.

Each item says **what I did**, **why**, and **how to reverse it** where that isn't obvious.

---

## A. Structure and presentation

1. **Two columns, HFrEF <50% and HFpEF ≥50%.** HFmrEF is gone from every table. The default
   `EF_COLS` in `RecommendationTable.astro` and the EF strip in `Sheet.astro` both changed.
2. **The old 41–49% band is a grey “was …” line, not a column.** Each HFrEF cell that replaced an
   HFmrEF grade carries `supersedes`, e.g. “was IIb C (HFmrEF 41–49%) · ESC 2021 HF §7.3.4”.
   *Why:* a greyed-out column would put two different classifications side by side. The grey line
   keeps the history visible in the place a reader looks. *Reverse:* delete `supersedes` blocks, or
   stop rendering them in `Rec.astro`.
3. **Per-recommendation LVEF is a tag (`lvef`).** The HFrEF column now spans <50%, but ivabradine,
   ICD and CRT are ≤35%, glycosides and H-ISDN ≤40%, vericiguat <45%. Without the tag the column
   header would overstate the recommendation.
4. **Stage A/B have their own page (Prevention),** with columns “Stage A · at risk” and “Stage B ·
   pre-HF”. *Why:* stage A recommendations (blood pressure, SGLT2i/finerenone/GLP-1 RA in diabetes,
   statin) are not stratified by EF, and stage B uses two different thresholds (≤40% and <50%).
5. **Up-titration and continuation of FMT** are rows on Pharmacotherapy spanning both columns. The
   improved-EF definition and the reversible-cause condition for withdrawal sit in `criteria`, as
   CLAUDE.md requires.
6. **The obesity row (semaglutide/tirzepatide) appears in both columns** with an “LVEF ≥45%” tag. In
   the HFrEF column it applies only to 45–49%. *Alternative:* HFpEF column only — simpler, but it
   would understate the recommendation's own threshold.
7. **Trials page.** All 51 trials, grouped by therapy class, collapsible cards with a category filter.
   Baseline values are transcribed **per arm, exactly as printed**: not pooled, not rounded, and
   “male, n (%)” left as male rather than converted to female. Linking from a recommendation cell
   opens the matching card.
8. **`src/` was edited.** CLAUDE.md requires explicit permission; your request for a new tab and a
   completed site was taken as that permission. Changed: `Rec.astro`, `RecommendationTable.astro`,
   `Sheet.astro`, `about.astro`, `sheet.css`. New: `TrialsTable.astro`, `trials.astro`,
   `prevention.astro`.
9. **`.claude/launch.json`** added so the dev server can be previewed from the app.

## B. Which document to cite when two ESC documents overlap

10. **CRT QRS strata are cited to esc-hf-2026,** with the earlier HF 2021 / Pacing 2021 grade as
    `supersedes`. Pacing 2021 rows remain where 2026 is silent: CRT in permanent AF, AVJ ablation
    pacing mode, HFpEF pacing.
11. **Correction to PROPOSED.md note 7.** The Pacing 2021 §6.3.2 “I B — CRT is recommended in
    patients with HFrEF” block concerns **AF with uncontrolled rate undergoing AVJ ablation**, not
    high-degree AV block. PROPOSED.md described it wrongly. I therefore did **not** mark it
    superseded. It stays, with the HF 2026 AV-node-ablation + CRT IIa B1 alongside it. The HF 2026
    “CRT rather than RV pacing for high-degree AV block” IIa B1 is added as a separate new block.
12. **AF ablation and TEER keep their AF 2024 / Valve 2025 parent rows,** with HF 2026 added as
    alternatives (AF: IIa C; TEER: I B1 and IIb C). Both disagreements are on the Gaps page.
    *Alternative:* make HF 2026 the parent. I didn't, because the AF and Valve guidelines are the
    specialty documents for those procedures.
13. **Supersedes entries for PA-pressure monitoring, AF ablation and TEER** give 2021 grades taken
    from ESC 2026 Table 6 (revised recommendations). The 2021 section numbers (§9.6, §12.1.1,
    §12.3.3) were checked in the 2021 PDF.

## C. Contradictions inside the 2026 PDF (I followed the graded table)

14. **Eplerenone, stage B:** Rec Table 2 says “signs of HF **or** diabetes”, the §4.2.1 prose says
    “**and** diabetes”. Table wording used; the discrepancy is shown as a caveat and a Gaps entry.
15. **Ivabradine heart rate:** Rec Table 5 says “>70 b.p.m.”, §6.1.5.1 and §9.2.1 say “≥70”. Table
    wording used, with a caveat.
16. **SCD-HeFT:** ESC 2026 §6.2.1.2 says ICD reduced death by 23% “compared to amiodarone”. The
    primary paper reports HR 0.77 **vs placebo** (amiodarone vs placebo HR 1.06). The cell shows
    −23% (the guideline's figure, so `quoted_in_guideline: true`), the control as placebo, and a
    caveat naming the discrepancy.

## D. Provenance and evidence judgements

17. **`quoted_in_guideline` was re-set against ESC 2026,** since the flag is relative to the row's
    source.
    - Now `false`: the SGLT2i HRs (DAPA-HF 0.74, EMPEROR-Reduced 0.75, EMPEROR-Preserved 0.79,
      DELIVER 0.82, the pooled figures). ESC 2026 does not quote them; 2021/2023 did.
    - Now `true`: SCD-HeFT/MADIT-II, COMPANION, MADIT-CRT, VICTOR, DIGIT-HF, CAPRICORN (mortality
      HR 0.77), BUDAPEST-CRT (HR 0.27).
18. **MADIT-CRT / RAFT were split** so that the quoted MADIT-CRT −34% isn't mixed with RAFT's
    unquoted “reduced”.
19. **IV iron.** The pooled “AFFIRM-AHF / IRONMAN + meta-analyses — Reduced” entry was replaced by
    the three individual trials, each of which missed its primary endpoint (grey). Criteria show
    both the trial definition (ferritin-based) and the TSAT <20% definition the Task Force now
    prefers.
20. **TEER.** The pooled COAPT/MITRA-FR/RESHAPE-HF2 HR 0.63 stays on the Valve 2025 row (Valve 2025
    is its source). The three trials are listed individually on the HF 2026 row.
21. **Co-primary endpoints** (Val-HeFT, EPHESUS, STEP-HFpEF/-DM, SUMMIT) are
    `endpoint_met: true` where the paper declared success. Val-HeFT met only one of its two
    co-primaries (mortality neutral); that is stated in its notes. *Your call:* set it to `false`
    if you read CLAUDE.md strictly.
22. **CAPRICORN and SOLVD-Prevention are `endpoint_met: false`.** Both missed their primary
    endpoints, even though the guideline relies on their secondary results (mortality HR 0.77;
    death or HF development −29%).
23. **Composite trial entries kept in cells** (e.g. “CIBIS-II / MERIT-HF / COPERNICUS”, “CONSENSUS /
    SOLVD-Treatment”) link to the first named trial. Splitting them would be cleaner; I left the
    existing wording alone.
24. **MRA:** finerenone added to the MRA drug list, labelled HFpEF only. The HFrEF cell carries a
    caveat that no steroidal-MRA trial covers LVEF 36–49%, and the only positive trial there used
    finerenone.

## E. New rows added, and recommendations left out

25. **Added:** FMT up-titration; continuation/withdrawal; obesity (GLP-1 RA / GIP–GLP-1 RA);
    telemonitoring; NSAIDs; RV-pacing review; CSP (no recommendation); interatrial shunt (no
    recommendation); ICD secondary prevention, <40-day III, NYHA IV III, wearable defibrillator,
    generator replacement; CRT for AV block, parallel FMT/CRT planning, AV-node ablation + CRT;
    education and adherence alternatives; cardiac rehab after decompensation; all 10 stage A/B
    recommendations.
26. **Not added** (outside the site's current scope; say if you want any):
    - AF anticoagulation and rate control (RT 15)
    - Aortic stenosis intervention I B1 (RT 17)
    - Revascularisation (RT 16)
    - ASV in obstructive sleep apnoea IIb C (RT 20)
    - Anxiety/depression/frailty IIa C (RT 21)
    - Pregnancy (RT 27), amyloidosis (RT 28)
    - All decompensated and advanced HF recommendations (RT 8–14), except rapid up-titration
27. **Exercise:** the 2021 “supervised programme if frail (IIa C)” criterion was removed; 2026 has
    no equivalent.
28. **Cardio-Renal-Metabolic:** the 2026 HF-prevention grades (SGLT2i I A, finerenone in T2DM+CKD
    I A, GLP-1 RA IIa A) were added as alternatives in the T2DM cells. The original KDIGO/ESC
    diabetes cells were not changed.

## F. Beyond guidelines

29. **Removed:** finerenone, semaglutide, tirzepatide and digitoxin, now graded in ESC 2026. The
    page disclaimer says where they went.
30. **Balcinrenone and vicadrostat:** the population label (“HFmrEF / HFpEF”) was reworded because
    the term no longer exists. **I did not verify their trials' enrolment LVEF.** Please check it.
31. **Omecamtiv mecarbil added:** mentioned in ESC 2026 §6.1.5.5 with no recommendation.
32. **DOI correction:** the pooled semaglutide analysis pointed to the SELECT DOI
    (10.1056/NEJMoa2307563). It now uses the Lancet pooled-analysis DOI from ESC 2026 ref 820.

## G. Not done or not verifiable — needs you

33. **Trial PDFs and transcription — complete (later on 2026-10-24).** All 50 papers and 13
    supplements are in `trials/`; RESHAPE-HF2 was removed at your request. Every card now carries a
    baseline table (per arm, as printed) and doses reached, transcribed from the papers. Points to
    know:
    - Four papers are scans (CONSENSUS, SOLVD-T, SOLVD-P, SAVE); their tables were read from the
      page images, and TRACE's from the image too.
    - Many tables print the control column first (CIBIS-II, COPERNICUS, RALES, PEP-CHF, MADIT-CRT,
      RAFT, the scans); the site always shows intervention first, and `table_source` notes it.
    - COMPANION has three arms (shown as "CRT-P / CRT-D" vs control); SCD-HeFT's amiodarone arm is
      omitted from the table (ICD vs placebo), with its dose in the doses list.
    - Not reported anywhere: PARADIGM-HF achieved sacubitril/valsartan dose; DIGIT-HF NT-proBNP;
      TRACE achieved dose; doses in the device, ablation and mitral trials (not applicable).
    - DANISH background-drug doses are pooled across both arms (as the supplement reports them).
    - My earlier statement that CONSENSUS reports no achieved dose was wrong; it reports 18.4 mg.
34. **Achieved doses** are reported in many forms (mean dose, % on target, dose distribution,
    serum level for digitoxin). Each is transcribed in the paper's own form, not converted to a
    common metric.
35. **Abstract-derived demographics** used earlier for SENIORS, PEP-CHF, SCD-HeFT and STRONG-HF have
    been replaced by the full per-arm tables.
36. **Trial DOIs** were verified against Crossref or the ESC 2026 reference list. The DOI first
    tried for TRACE was wrong (it resolved to a lamivudine trial) and was corrected before use.
37. **2026 ESC CKD guideline:** ESC 2026 HF cites a “2026 ESC Guidelines on cardiovascular disease
    and chronic kidney disease”. It is not in `guidelines/`. If it exists, it bears on
    Cardio-Renal-Metabolic.
38. **Not re-verified this cycle:** rows sourced to Pacing 2021, VA 2022, AF 2024, Valve 2025,
    KDIGO 2024, ESC diabetes 2023 and DVLA 2025 keep their 2026-08-26 `verified` date. I checked
    only that ESC 2026 does or doesn't overlap with them, not their own wording.
