# Proposed changes — APPLIED 2026-10-24

> Applied on instruction to complete the site. Judgement calls made while applying, and one
> correction to note 7 below, are in `REVIEW-2026-10-esc-hf.md`. Clear this file at the start of
> the next review cycle.

> Claude writes here. Nothing in `data/` changes until these lines are reviewed.
> Delete the contents of this file once a cycle is complete.

**Reviewing:** `esc-hf-2026` — 2026 ESC Guidelines for the management of heart failure
(Eur Heart J 2026;47:5346–5457, doi 10.1093/eurheartj/ehag100)
**Against:** `hf-pharmacotherapy.json`, `hf-devices.json`, `hf-comorbidity.json`, `hf-pipeline.json`,
`gaps.json`, `hf-cardiorenal.json` (`dvla-driving.json` out of scope: DVLA only)
**Date:** 2026-10-24
**Only change made so far:** `esc-hf-2026` entry added to `data/sources.json` (update-cycle step 1).

Section references for 2026 are written as "RT n" (= Recommendation Table n) plus the text section.
Class/Level were read from column-cropped extracts of the PDF, not the run-together layout text.

---

## 0. Changes that affect every row

1. **HFmrEF no longer exists.** HFrEF = LVEF <50% + symptoms and/or signs. HFpEF = LVEF ≥50% +
   symptoms/signs + objective structural/functional abnormality, supported by raised NPs (§3.3.1,
   Table 4). Every `hfmref` cell below is therefore `superseded`. Where it was graded, the verdict
   says what governs LVEF 41–49% now.
2. **New evidence levels: A / B1 / B2 / C** (Table 2). All recommendations were regraded (§2). A row
   whose class is unchanged may still have a changed level.
3. **"HFrEF" no longer implies a single EF.** Within the HFrEF tables, individual recommendations set
   their own LVEF threshold (≤35%, ≤40%, <45%, <50%). These are listed per row and must not be lost
   when the column header changes to "HFrEF <50%".
4. **Terminology:** FMT (foundational medical therapy) = BB, ACE-I/ARNI/ARB, MRA, SGLT2-I for HFrEF;
   MRA + SGLT2-I for HFpEF. "OMT" in recommendation wording is replaced by "optimal FMT".
5. **Schema blockers (Phase 2, not part of this review):** the validator rejects `B1`/`B2`. Applying
   any row below with a B1/B2 level needs the validator and legend change first.

---

## 1. Pharmacotherapy (`hf-pharmacotherapy.json`)

| Row | Verdict | Old | New | Section |
|---|---|---|---|---|
| SGLT2 inhibitor / hfref | changed | I A, esc-hf-2021 §5.3.5; outcome "HFH and death" | I A, symptomatic HF independent of LVEF; outcome "HFH **or** CV death" | RT 5, §6.1.2.1 |
| SGLT2 inhibitor / hfmref | superseded | I A, esc-hf-2023-update Table 1 | Covered by HFrEF (<50%) cell, I A | RT 5, §6.1.2.1 |
| SGLT2 inhibitor / hfpef | changed (source only) | I A, esc-hf-2023-update Table 2 | I A, same recommendation as HFrEF | RT 5, §6.1.2.1 |
| ARNI / hfref | changed | I B, "replacement for an ACE-I" | I A "ACE-I **or** ARNI" + new alt: switching ACE-I/ARB → ARNI **I B1** | RT 5, §6.1.4.1 |
| ARNI / hfmref | superseded | IIb C, esc-hf-2021 §7.3.5 | Covered by HFrEF cell (I A / I B1). See note 4 | RT 5 footnote e |
| ARNI / hfpef | changed | null (no rec), esc-hf-2021 §8.4 | **IIb C** "ACE-I/ARB/ARNI may be considered … to reduce the risk of HFH". Move PARAGON-HF trial here | RT 5, §6.1.7.1 |
| ACE inhibitor / hfref | changed (wording, source) | I A, esc-hf-2021 §5.3.1 | I A, "An ACE-I or ARNI is recommended …" | RT 5, §6.1.4.1 |
| ACE inhibitor / hfmref | superseded | IIb C, esc-hf-2021 §7.3.1 | Covered by HFrEF cell, I A. See note 4 | RT 5 footnote e |
| ACE inhibitor / hfpef | changed | null, esc-hf-2021 §8.4 | **IIb C** (shared ACE-I/ARB/ARNI recommendation) | RT 5, §6.1.7 |
| ARB / hfref | changed | I B, esc-hf-2021 §5.4.2 | **I A**, if unable to tolerate an ACE-I **or ARNI**; outcome HFH and CV death | RT 5, §6.1.4.2 |
| ARB / hfmref | superseded | IIb C, esc-hf-2021 §7.3.2 | Covered by HFrEF cell, I A. CHARM-Preserved 40–49% retrospective finding still cited in §6.1.4.2 | RT 5 footnote e |
| ARB / hfpef | changed | null, esc-hf-2021 §8.4 | **IIb C** (shared ACE-I/ARB/ARNI recommendation) | RT 5, §6.1.7 |
| Beta-blocker / hfref | changed (wording, source) | I A, esc-hf-2021 §5.3.2 | I A, "stable patients with symptomatic HFrEF". AF caveat still supported (§6.1.4.3) | RT 5, §6.1.4.3 |
| Beta-blocker / hfmref | superseded | IIb C, esc-hf-2021 §7.3.3 | Covered by HFrEF cell, I A. IPD meta-analysis (LVEF 40–50%) cited in §6.1.4.3 | RT 5 footnote e |
| Beta-blocker / hfpef | unchanged (re-source) | null, esc-hf-2021 §8.4 | null. §6.1.7 says BB "may be used particularly for comorbidities", with no graded recommendation | §6.1.7 |
| MRA / hfref | changed (wording, source) | I A, esc-hf-2021 §5.3.3 | I A, MRA (sMRA for HFrEF) independent of LVEF; outcome "HFH or CV death" | RT 5, §6.1.2.2 |
| MRA / hfmref | superseded | IIb C, esc-hf-2021 §7.3.4 | Covered by HFrEF cell, I A, **sMRA only** (footnote c). See note 3 | RT 5 footnote c |
| MRA / hfpef | changed | null, esc-hf-2021 §8.4 | **I A**, sMRA **or nsMRA** (finerenone) | RT 5, §6.1.2.2 |
| MRA / drugs | changed | spironolactone 25 → 50 mg; K⁺ caution >5.0 | Spironolactone **12.5–25** → 50 mg. **Add finerenone**: 10–20 → 20–40 mg od, dose depends on eGFR, HFpEF only. Caution at K⁺ **≥5.0**, untested below eGFR 25 | Table 11, §6.1.2.2 |
| Loop diuretic / hfref | changed | I C, esc-hf-2021 §5.4.1 | **I A**, dynamic individualised dosing, all HF with congestion. Footnote d: level A by Task Force consensus, no adequately powered RCT | RT 5, §6.1.3.1 |
| Loop diuretic / hfmref | superseded | I C, esc-hf-2021 §7.3 | Covered by HFrEF cell, I A | RT 5 |
| Loop diuretic / hfpef | changed | I C, esc-hf-2021 §8.4 | **I A** (same recommendation, independent of LVEF) | RT 5 |
| Ivabradine / hfref | changed | IIa B; LVEF ≤35%, SR, HR ≥70 | **IIa B1**; LVEF ≤35%, SR, resting HR **>70**, on highest tolerated ACE-I/ARNI, MRA, SGLT2-I, BB. **New alt IIa C**: unable to tolerate BB. See note 9 | RT 5, §6.1.5.1 |
| Vericiguat / hfref | changed | IIb B; NYHA II–IV with worsening HF | **IIb B1**; symptomatic HFrEF, **LVEF <45%**, despite optimal FMT. Worsening-HF qualifier dropped. Add VICTOR (neutral) trial. See note 8 | RT 5, §6.1.5.2 |
| Hydralazine / nitrate / hfref | changed | IIa B; self-identified black, LVEF ≤35% or <45% + dilated LV, NYHA III–IV | **IIa B2**; self-identified black, **LVEF ≤40%**, on top of optimal FMT. **New alt IIb C**: LVEF ≤40%, cannot tolerate ARNI, ACE-I or ARB | RT 5, §6.1.5.3 |
| Digoxin / hfref | changed | IIb B; digoxin; sinus rhythm; on ACE-I/BB/MRA | **IIa B1** "cardiac glycoside (digoxin or digitoxin)"; **LVEF ≤40%**; sinus-rhythm restriction removed; despite optimal FMT; outcome HFH only. Rename the row and add digitoxin 0.07 → 0.1 mg od (titrate to plasma levels). Add DIGIT-HF trial | RT 5, §6.1.5.4, Table 11 |

**Drug-dose cross-check against Table 11** (rows above not otherwise noted):
- Ramipril start is **1.25–2.5 mg bd** (site: 2.5 mg bd) → changed.
- Losartan start is **(12.5) 25–50 mg od** (site: 50 mg od) → changed.
- Trandolapril 0.5 → 4 mg od is in Table 11 but absent from the site → new, optional (post-MI dosing).
- Sacubitril/valsartan, all beta-blockers, eplerenone, SGLT2-Is, ivabradine, vericiguat, H-ISDN and digoxin are unchanged.

**New rows proposed for Pharmacotherapy**:

| Row | Verdict | Class / Level | Section |
|---|---|---|---|
| Up-titration of FMT at least every 1–2 weeks to RCT target doses (all HF) | new | I C | RT 5, §6.1.6 |
| Continue FMT at highest tolerated dose, including after LVEF improvement (all HF) | new | I C | RT 5, §6.1.8 |
| ↳ alt: gradual FMT withdrawal in highly selected patients with complete normalisation, **after treatment of a reversible cause** | new | IIb C | RT 5, §6.1.8 |

The last two are where CLAUDE.md wants recovered EF captured: improved LVEF = ≥10% absolute rise **and**
>40% (§3.3.1). The reversible-cause condition belongs in `criteria`, not a footnote.

---

## 2. Devices (`hf-devices.json`)

| Row | Verdict | Old | New | Section |
|---|---|---|---|---|
| ICD / hfref (parent) | changed | I A, ischaemic, esc-hf-2021 §6.1.2 | **I B1**. Wording otherwise the same ("despite ≥3 months of optimal FMT") | RT 6, §6.2.1.2–3 |
| ICD / hfref / alt non-ischaemic | changed | IIa A (inherits esc-hf-2021) | **IIa B1** | RT 6 |
| ICD / hfref / alt NYHA I, LVEF ≤30% | unchanged | IIa B, esc-va-2022 Table 24 | No change; 2026 does not address NYHA I | — |
| ICD / new alts | new | — | Secondary prevention **I A**, applies regardless of LVEF; primary prevention <40 days post-MI **III B1**; NYHA IV non-candidates **III C**; wearable cardioverter-defibrillator **IIb C**; shared decision-making before generator replacement **IIa C** | RT 6 |
| ICD / hfmref | superseded | null, esc-hf-2021 §7.3.7 | LVEF 41–49% is now HFrEF. All primary-prevention ICD recommendations require LVEF ≤35%, so **36–49% has no primary-prevention recommendation**: record as null against RT 6. Secondary prevention I A still applies | RT 6 |
| ICD / hfpef | changed | null, note "Not indicated." | Primary prevention: null (2026 silent). **The note "Not indicated" overstates the source:** secondary-prevention ICD (I A) is not LVEF-restricted. Replace the note | RT 6 |
| ICD / criteria | changed | "≥3 months of optimal medical therapy" | "≥3 months of optimal FMT"; NYHA II–III unchanged | RT 6 |
| CRT / hfref (parent) | unchanged (re-source) | I A, LBBB ≥150, LVEF ≤35%, esc-hf-2021 §6.2 | I A, same population, "despite optimal FMT" | RT 7, §6.2.2.1 |
| CRT / alt LBBB 130–149 | changed | IIa B (inherits esc-hf-2021) | **IIa C** | RT 7 |
| CRT / alt non-LBBB ≥150 | changed | IIa B (inherits esc-hf-2021) | **IIa C** | RT 7 |
| CRT / alt non-LBBB 130–149 | changed | IIb B, esc-pace-2021 §6.2 | **IIb C** in esc-hf-2026. See note 6 for which document to cite | RT 7 |
| CRT / alt QRS <130, no pacing indication | unchanged (grade) | III A, esc-pace-2021 §6.2 | III A in esc-hf-2026 as well. Propose citing 2026, with pace-2021 kept as `supersedes` | RT 7 |
| CRT / alt AF, QRS ≥130, NYHA III–IV | unchanged | IIa C, esc-pace-2021 §6.3.1 | 2026 makes no equivalent recommendation (only AVN ablation + CRT); "efficacy of CRT in AF" is listed as an evidence gap (§14). Keep pace-2021 | §14 |
| CRT / alt "CRT is recommended in patients with HFrEF" (high-degree AVB context) | superseded | I B, esc-pace-2021 §6.3.2 | **IIa B1**: CRT rather than RV pacing for high-degree AVB, HFrEF regardless of NYHA or QRS. **A downgrade.** Table 6 lists the 2021 HF version as I A. See note 7 | RT 7, Table 6 |
| CRT / alt upgrade with significant RV pacing | changed | IIa B, esc-hf-2021 §6.2 | **IIa B1**, LVEF ≤35%, optimal FMT | RT 7, §6.2.2.2 |
| CRT / new alt | new | — | FMT initiation and CRT planning simultaneously: LBBB ≥150, LVEF ≤35%, with LVEF reassessment before implant, **IIb C** | RT 7, §6.2.2 |
| CRT / hfmref (null) | superseded | null, esc-hf-2021 §7.3.7 | LVEF 41–49% is now HFrEF. Sinus-rhythm CRT recommendations all need LVEF ≤35%, so null for 36–49% | RT 7 |
| CRT / hfmref / alt CRT rather than RV pacing | superseded | IIa C, esc-pace-2021 §6.3.2 | Now covered by the HFrEF (<50%) AVB recommendation, **IIa B1** | RT 7 |
| CRT / hfpef (null + 2 pace-2021 alts) | unchanged | null; RV pacing IIa B; CRT IIb C (esc-pace-2021) | 2026 makes no HFpEF pacing recommendation; keep pace-2021 | — |
| CRT / criteria | changed | "despite optimal medical therapy" | "despite optimal FMT" | RT 7 |

**New rows proposed for Devices**:

| Row | Verdict | Class / Level | Section |
|---|---|---|---|
| Conduction system pacing | new | null, explicit statement of absent evidence: no RCT with patient-centred outcomes | §6.2.3 |
| Review RV-pacing proportion in all CIED patients with de novo or worsening HFrEF | new | IIa C | Table 5, §5.3.3 (diagnosis section) |
| Interatrial shunt | new (optional) | null; RELIEVE-HF and REDUCE LAP-HF II discussed, no recommendation | §6.2.6 |

---

## 3. Comorbidity (`hf-comorbidity.json`)

| Row | Verdict | Old | New | Section |
|---|---|---|---|---|
| IV iron / hfref | changed | I A, esc-hf-2023-update Table 5 (HFrEF **and HFmrEF**) | **I B1**, symptomatic HFrEF + ID, for symptoms and QoL | RT 19, §10.4 |
| IV iron / hfref / alt | changed | IIa A, FCM or FDI named | **IIa B1**, to reduce HFH. Agents no longer named in the recommendation | RT 19 |
| IV iron / hfmref | superseded | I A / IIa A | Covered by HFrEF cell. The 2023 "most evidence LVEF ≤45%" caveat should migrate to the HFrEF cell | RT 19 |
| IV iron / hfpef | unchanged (re-source) | null, esc-hf-2023-update | null; recommendation restricted to HFrEF | RT 19 |
| IV iron / criteria | changed | Ferritin <100, or 100–299 with TSAT <20% | The Task Force **endorses a TSAT <20% definition**, while the trials used the ferritin definition. See note 10 | §10.4 |
| Exercise / hfref | changed | I A, esc-hf-2021 §9.4 | **I B1**: personalised training within exercise-based cardiac rehab. **New alt I B2**: training outside cardiac rehab, long term | RT 24, §11.4 |
| Exercise / hfmref | superseded | I A + quote "No data on HFmrEF are available" | Covered by HFrEF cell. Drop the quote | RT 24 |
| Exercise / hfpef | changed | I A | **I B1** / **I B2**: recommendation covers "all stable patients" | RT 24 |
| Exercise / criteria | changed | Supervised programme IIa C if frail | No equivalent supervised-programme recommendation in 2026. Remove the criterion, or keep it citing esc-hf-2021 as superseded | RT 24 |
| HF management programme / hfref, hfpef | changed | I A, esc-hf-2021 §9.2 | **I B1** | RT 23, §11.1 |
| HF management programme / hfmref | superseded | I A | Covered by HFrEF cell | RT 23 |
| HF management programme / new alts | new | — | Education and self-management **I A**; adherence interventions (health literacy, polypharmacy review) **I B2** | RT 23 |
| Rapid up-titration / hfref, hfpef | changed | I B, esc-hf-2023-update Table 3 | **I B2**, "rapid initiation and uptitration of FMT" in the first 6 weeks after HFH | RT 8, §7.4.3 |
| Rapid up-titration / hfmref | superseded | I B | Covered by HFrEF cell | RT 8 |
| Vaccination / hfref, hfpef | changed | IIa B; "to prevent HF hospitalizations" | **IIa C**; "to reduce the risk of pneumonia complications, hospitalization, and death" | RT 22, §10.9 |
| Vaccination / hfmref | superseded | IIa B | Covered by HFrEF cell | RT 22 |
| NP-guided titration / all | unchanged (re-source) | null, esc-hf-2021 §9.5.2 | null; trials inconsistent, routine biomarker-guided diuretic dosing "not currently supported" | §11.6.1 |
| AF catheter ablation / hfref | unchanged + new alt | I B and IIa B, esc-af-2024 | esc-af-2024 rows unchanged. **Add HF-2026 alt IIa C**: selected patients (high AF burden, <1 yr continuous persistent AF, clear AF→HF relationship), to improve QoL and reduce HFH or death. **ESC documents disagree.** See note 11 | RT 15, §9.1.1.5 |
| AF catheter ablation / hfmref | superseded | null, esc-af-2024 | LVEF 41–49% falls under the HF-2026 HFrEF IIa C | RT 15 |
| AF catheter ablation / hfpef | unchanged | null, esc-af-2024 | 2026 silent; §14 lists HFpEF ablation selection as a gap | §14 |
| TEER / hfref | unchanged + new alt | I A, esc-valve-2025 §9.2 | Valve 2025 row unchanged. **Add HF-2026 I B1** (criteria in Table 19) and **IIb C** for those not meeting the criteria, after excluding LVAD/HTx, for symptoms. See note 11 | RT 17, §9.3.3.2 |
| TEER / hfmref | superseded | I A, esc-valve-2025 | Both documents now use LVEF <50% for this population, so the HFrEF cell covers it | RT 17 |
| TEER / hfpef | unchanged | null | null | RT 17 |

**New rows proposed for Comorbidity**:

| Row | Verdict | Class / Level | Section |
|---|---|---|---|
| Semaglutide or tirzepatide: symptomatic HF, **LVEF ≥45%**, BMI ≥30, regardless of diabetes; to reduce weight and improve exercise capacity and QoL (no outcome claim) | new | IIa B1 | RT 18, §10.1 |
| ↳ alt: bariatric surgery, BMI ≥35, when lifestyle + drugs fail | new | IIb C | RT 18 |
| AV node ablation + CRT: permanent AF, poor rate control, ≥1 HFH | new | IIa B1 | RT 15 |
| Remote PA-pressure monitoring: NYHA III + HFH in past 12 months | new | IIa B1 | RT 25, §11.5 |
| ↳ alt: non-invasive telemonitoring | new | IIb B1 | RT 25 |
| NSAIDs / COX-2 inhibitors | new | III B2 | RT 22 |

Found but **not proposed** (outside the site's current scope; say if you want any):
- AF anticoagulation and rate control (RT 15)
- Aortic stenosis intervention, I B1 (RT 17)
- Revascularisation (RT 16)
- ASV in predominantly obstructive sleep apnoea, IIb C (RT 20)
- Anxiety/depression/frailty assessment, IIa C (RT 21)
- Decompensated HF (RT 8–10), advanced HF (RT 11–14), pregnancy (RT 27), amyloidosis (RT 28)

---

## 4. New: Stage A / Stage B (where these go depends on the Phase 2 page decision)

| Recommendation | Verdict | Class / Level | Section |
|---|---|---|---|
| Strict BP control (SBP <130) in hypertension or stage B | new | I A | RT 1, §4.1 |
| SGLT2-I in T2DM at risk of HF (multiple ASCVD risk factors or ASCVD) | new | I A | RT 1 |
| SGLT2-I in T2DM + CKD (CKD as defined by DAPA-CKD / EMPA-KIDNEY / CREDENCE entry criteria) | new | I A | RT 1, footnote c |
| Finerenone in T2DM + CKD (FIDELIO/FIGARO entry criteria) | new | I A | RT 1, footnote d |
| Lifestyle counselling, stage A or B | new | I C | RT 1 |
| Statin, high risk of or established ASCVD | new | IIa A | RT 1 |
| GLP-1 RA in T2DM + ≥1 additional CV risk factor | new | IIa A | RT 1 |
| ACE-I (ARB if intolerant), stage B, **LVEF ≤40%** | new | I A | RT 2, §4.2.1 |
| Beta-blocker, stage B, **LVEF <50%** | new | I B1 | RT 2, §4.2.1 |
| Eplerenone post-MI, **LVEF ≤40%**, signs of HF or diabetes | new | I B1 | RT 2, §4.2.1. See note 5 |

Trial vs recommendation population for stage B (from the §4.2.1 prose):
- ACE-I: SOLVD-Prevention enrolled LVEF ≤35%; TRACE and SAVE enrolled post-MI LVEF ≤35–40%. Recommendation is ≤40%.
- Beta-blocker: CAPRICORN (post-MI LV dysfunction; allowed IV diuretics, so not all participants were asymptomatic); REVERT (LVEF <40%); BETAMI–DANBLOCK + REBOOT-CNIC meta-analysis (post-MI, mildly reduced LVEF). The 41–49% band is described as "not well studied", yet the recommendation runs to <50%.

---

## 5. Beyond guidelines (`hf-pipeline.json`)

| Row | Verdict | Old | New | Section |
|---|---|---|---|---|
| Non-steroidal MRA (finerenone) | superseded | "licensed", status detail "ESC unchanged at IIb C", population "LVEF ≥40% (HFmrEF and HFpEF)" | Now inside the MRA I A recommendation **for HFpEF only** (RT 5 footnote c). Move to the MRA row's drug list and remove from pipeline. The "IIb C" status text is now wrong. See note 3 | RT 5, §6.1.2.2 |
| GLP-1 receptor agonist (semaglutide) | superseded | "obesity indication only" | IIa B1 (RT 18). Move to the new Comorbidity obesity row | RT 18 |
| GIP/GLP-1 dual agonist (tirzepatide) | superseded | "no HF indication" | IIa B1 (RT 18). Move as above | RT 18 |
| Cardiac glycoside (digitoxin) | superseded | "not in guidelines", "Advanced HFrEF" | Inside the glycoside IIa B1 recommendation (LVEF ≤40%); dosing in Table 11. Move to the Pharmacotherapy glycoside row | RT 5, §6.1.5.4 |
| Selective MR modulator (balcinrenone) | unchanged | phase III; population "HFmrEF / HFpEF" | Not mentioned in 2026. Population label must be reworded (HFmrEF no longer exists). Needs the trial's actual enrolment LVEF, which I have not verified | — |
| Aldosterone synthase inhibitor (vicadrostat) | unchanged | phase III; "HFmrEF / HFpEF" | As above | — |
| Omecamtiv mecarbil | new (optional) | — | Mentioned (GALACTIC-HF, modest HF-event reduction, no mortality benefit, not approved); no recommendation | §6.1.5.5 |

---

## 6. Gaps (`gaps.json`)

| Entry | Verdict | New position | Section |
|---|---|---|---|
| "The HFmrEF block is one Class I and five Class IIb" | superseded | Every FMT class is now Class I across LVEF <50%. Replace with: **LVEF 41–49% received Class I FMT without a dedicated RCT.** Footnote e and §6.1.4 say so explicitly | RT 5 fn e, §6.1.4 |
| "No prospective RCT has enrolled HFmrEF exclusively" | changed | Still true, and now restated by 2026 itself. Merge into the entry above and re-source | §6.1.4 |
| "Most HFmrEF patients are on an ACE-I and BB for a different reason" | changed | 2026 §6.1.4 repeats the observation. The "IIb present, Class I missing" inversion is obsolete. Rewrite or drop | §6.1.4 |
| "Recovered EF is not the same disease" | changed | 2026 defines improved LVEF (≥10% absolute and >40%); continuation of FMT I C; withdrawal IIb C only after a reversible cause, citing TRED-HF relapse in 40% within 6 months | §3.3.1, §6.1.8, RT 5 |
| "Codified CRT-upgrade trigger … stops at LVEF 35%" | changed | Upgrade is still LVEF ≤35% (IIa B1). New: CRT rather than RV pacing for AVB now spans HFrEF <50% (IIa B1), and RV-pacing review is IIa C. Residual gap: LVEF 36–49% with high RV-pacing burden and no new AVB indication | RT 7, Table 5 |
| "Finerenone is licensed and absent from ESC" | superseded | Closed for HFpEF (I A as nsMRA). **New narrower gap:** at LVEF 41–49%, now HFrEF, the recommendation names sMRA only, although FINEARTS-HF enrolled LVEF ≥40% | RT 5 fn c, §6.1.2.2 |
| "NICE and ESC disagree on MRA in HFpEF" | changed | Now both recommend it. ESC I A; NICE "consider" (still nice-hf-2025 1.5.4). The difference is now strength, not direction | RT 5 |
| "NICE and ESC use different QRS floors for CRT" | changed | ESC floor is still 130 ms. Update ESC grades: non-LBBB 130–149 is now IIb C (esc-hf-2026) vs IIb B (esc-pace-2021). The NICE side is unchanged | RT 7 |

**New gap entries proposed** (prose, per house style):
1. ESC disagrees with itself on AF ablation (AF 2024 I B / IIa B vs HF 2026 IIa C) and on TEER (Valve 2025 I A vs HF 2026 I B1). The TEER difference may reflect the new grading system rather than the evidence.
2. Conduction system pacing: no recommendation possible; no RCT with patient-centred outcomes (§6.2.3).
3. GLP-1 RA / tirzepatide in HF: recommended for weight, exercise capacity and QoL only. Effect on morbidity and mortality is listed as a gap (§14). The LVEF ≥45% threshold comes from the trials and does not match the 50% phenotype boundary.
4. Iron-deficiency definition: the Task Force prefers TSAT <20%, but every outcome trial enrolled on the ferritin-based definition (§10.4).
5. Stage B evidence (ACE-I trials) predates contemporary therapy (1990s), as the guideline notes (§4.2.1).
6. Vericiguat: recommended at LVEF <45%, while VICTOR (LVEF ≤40%, no recent worsening) was neutral on its primary endpoint (§6.1.5.2).

---

## 7. Cardio-Renal-Metabolic (`hf-cardiorenal.json`)

| Row | Verdict | Note |
|---|---|---|
| ACE-I/ARB, SGLT2-I, MRA (ns), GLP-1/GIP; ckd + t2dm cells (8) | unchanged | All graded by kdigo-ckd-2024 / esc-dmvcd-2023, which esc-hf-2026 does not supersede |
| ACE-I/ARB caveat (cites ESC HF footnote naming candesartan/losartan/valsartan) | unchanged | 2026 Table 11 lists the same three ARBs. The caveat could add that citation |
| t2dm cells | new (optional) | RT 1 adds a third, HF-prevention grade in T2DM: SGLT2-I I A ×2, finerenone in T2DM+CKD I A, GLP-1 RA IIa A. Add as `alternatives` here, or keep only on the stage A page? |

2026 refers to a "2026 ESC Guidelines on cardiovascular disease and chronic kidney disease" (§4.1.4.3), which is not in `guidelines/`. If it exists, it would bear on this page.

---

## Notes

1. **`quoted_in_guideline` must be re-checked when `source.doc` changes.** The flag is relative to the
   row's source. The 2026 text does **not** quote the SGLT2 HRs that are currently `true` (DAPA-HF 0.74,
   EMPEROR-Reduced 0.75, EMPEROR-Preserved 0.79, DELIVER 0.82, the pooled 0.80/0.74). Moving those rows
   to esc-hf-2026 flips them to `false` unless the 2021/2023 citation is kept as `supersedes`.
   - 2026 **does** quote: SCD-HeFT −23% and MADIT-II −31% (§6.2.1.2); PARADIGM-HF −20% (§6.1.4.1);
     COMPANION −20% and MADIT-CRT −34% (§6.2.2); DIGIT-HF HR 0.82 (0.69–0.98) (§6.1.5.4); VICTOR HR 0.93
     (0.83–1.04) (§6.1.5.2).
   - The site's PARADIGM-HF result is written as "HR 0.80 (0.73–0.87)", but 2026 states "20%". Choose
     which form to show; the CI is not in the guideline.
   - TEER pooled HR 0.63 is not in 2026 (the 0.63 there is a CRT registry figure). Keep it sourced to
     esc-valve-2025.
2. **SGLT2-I and MRA are now one recommendation each, regardless of LVEF.** Show them as a single spanning
   cell (`span_all`)? MRA cannot simply span: the agent differs by phenotype (sMRA for HFrEF,
   sMRA/nsMRA for HFpEF). This is a Phase 2 presentation decision.
3. **MRA population chain (trial ≠ recommendation):**
   - Eplerenone was studied only to LVEF 35%. Spironolactone was studied across EF ranges: RALES ≤35%,
     TOPCAT ≥45% with the signal at <55%. Finerenone was studied only at LVEF >40% (§6.1.2.2).
   - The HFpEF I A rests on a meta-analysis of FINEARTS-HF + TOPCAT in LVEF >40%, but the recommendation
     applies to ≥50%.
   - LVEF 41–49% is now HFrEF, where the recommendation says sMRA. Yet the only dedicated positive trial
     there is finerenone. All three populations should be recorded on the MRA row.
4. **The EF band where the evidence is thinnest is now Class I.** The 2021 IIb C rows for ACE-I, ARB,
   ARNI, BB and MRA at 41–49% become I A by reclassification, not by a new trial (RT 5 footnote e). I
   propose a `supersedes` annotation on each HFrEF cell so the change remains visible, rather than
   silently overwriting. This depends on the Phase 2 decision on the old 41–49% band.
5. **Eplerenone stage B wording is inconsistent within the PDF.** RT 2 says "signs of HF **or**
   diabetes"; the §4.2.1 prose says "LVEF ≤40% **and** diabetes". EPHESUS enrolled post-MI LVEF ≤40%
   with HF signs, or with diabetes without signs. Propose recording RT 2 (the graded text) and noting the
   prose discrepancy.
6. **Which document to cite for CRT strata that both 2026 HF and 2021 Pacing cover.** The grades differ
   only in level:
   - LBBB 130–149: 2021 HF IIa B → 2026 IIa C.
   - Non-LBBB ≥150: 2021 HF IIa B → 2026 IIa C.
   - Non-LBBB 130–149: 2021 Pacing IIb B → 2026 IIb C.
   - QRS <130: III A in both.

   Proposal: cite esc-hf-2026 as the newer HF-specific document, with the earlier grade in `supersedes`.
   Keep pace-2021 where 2026 is silent (AF strata, HFpEF pacing).
7. **CRT instead of RV pacing for high-degree AVB has been downgraded** (I A in 2021 HF / I B in the
   site's pace-2021 alt → IIa B1). Its population also widened to all HFrEF <50%, which absorbs the old
   HFmrEF IIa C. Confirm you want pace-2021's I B marked superseded, since pace-2021 is still the current
   pacing guideline.
8. **Vericiguat:** the recommendation threshold (<45%) comes from VICTORIA's enrolment criterion, and the
   2021 "worsening HF" qualifier has gone. VICTOR (ambulatory, LVEF ≤40%) was neutral on its primary
   endpoint. Record `endpoint_met: false` for VICTOR.
9. **Ivabradine heart-rate threshold is inconsistent within the PDF.** RT 5 says ">70 b.p.m."; §6.1.5.1
   says "≥70"; the 2021 recommendation said "≥70". Propose following RT 5 and noting the discrepancy.
10. **Iron-deficiency definition.** RT 19 does not define ID. The §10.4 prose supports TSAT <20% but
    notes the trials used ferritin <100, or 100–299 with TSAT <20%. Propose that `criteria` show the
    trial definition, with a note that the Task Force now prefers TSAT <20%. Showing only one would
    misstate either the evidence or the guideline.
11. **Same-society disagreement.** These rows will render two different ESC grades for the same
    intervention. Both are correct citations; the difference is the finding (see the new gap 1).
12. **Not checked this cycle:** trial `doi` values (none added or changed); the balcinrenone and
    vicadrostat enrolment criteria; Supplementary Tables S4–S10 (not in the PDF). The supplementary
    landmark-CRT-trials table (S10) would be the guideline's own source for the trials page.
13. **`sources.json` follow-up for approval:** add `"partially_superseded_by": ["esc-hf-2026"]` to
    `esc-hf-2021` (extending its existing list) and to `esc-hf-2023-update`. Not done yet, because it
    edits existing entries.
