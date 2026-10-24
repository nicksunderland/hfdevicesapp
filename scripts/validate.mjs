// Schema guard. Run with `npm run check` before every commit.
// Catches the failure modes that matter: a recommendation with no source,
// an unknown source key, an invalid class, a stale verification date.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DATA = 'data';
const sources = JSON.parse(readFileSync(join(DATA, 'sources.json'), 'utf8'));
const VALID_CLASS = ['I', 'IIa', 'IIb', 'III', null];
// ESC 2026 split B into B1/B2; older documents keep plain B.
const VALID_LEVEL = ['A', 'B', 'B1', 'B2', 'C', null];
const VALID_CHIP_STYLE = ['k1', 'k2a', 'k2b', 'k3', 'k0'];
const STALE_DAYS = 365;
const trials = JSON.parse(readFileSync(join(DATA, 'hf-trials.json'), 'utf8'));
const trialIds = new Set(trials.trials.map(t => t.id));

let errors = 0, warnings = 0;
const err = m => { console.error(`  ERROR  ${m}`); errors++; };
const warn = m => { console.warn(`  warn   ${m}`); warnings++; };

function checkRec(file, therapy, key, rec, parent = null) {
  if (!rec) return;
  const where = `${file} › ${therapy} › ${key}`;

  // Alternatives (e.g. CRT stratified by QRS) inherit the parent's provenance
  // unless they override it. Duplicating the field would mean two places to update.
  if (parent) {
    rec.source ??= parent.source;
    rec.verified ??= parent.verified;
  }

  // chip_label carries a non-ESC guideline's own grading verbatim (KDIGO "1A", NICE
  // "Offer") — those systems don't map onto Class I-III / Level A-C, so skip that check
  // and instead require an explicit chip_style so the chip still gets a real colour.
  if (rec.chip_label) {
    if (!VALID_CHIP_STYLE.includes(rec.chip_style)) err(`${where}: chip_label "${rec.chip_label}" needs a valid chip_style`);
  } else {
    if (!VALID_CLASS.includes(rec.class ?? null)) err(`${where}: invalid class "${rec.class}"`);
    if (!VALID_LEVEL.includes(rec.level ?? null)) err(`${where}: invalid level "${rec.level}"`);
    if (rec.class && !rec.level) err(`${where}: class "${rec.class}" with no level`);
  }

  if (!rec.source?.doc) err(`${where}: no source.doc`);
  else if (!sources[rec.source.doc]) err(`${where}: unknown source "${rec.source.doc}"`);
  if (rec.source?.doc && !rec.source.section) err(`${where}: no source.section`);

  for (const o of rec.supersedes || []) {
    if (!sources[o.doc]) err(`${where}: supersedes unknown source "${o.doc}"`);
    if (!o.section) err(`${where}: supersedes entry with no section`);
    if (!VALID_CLASS.includes(o.class ?? null)) err(`${where}: supersedes invalid class "${o.class}"`);
  }

  for (const t of rec.trials || []) {
    if (t.trial_id && !trialIds.has(t.trial_id))
      err(`${where}: trial "${t.name}" links to unknown trial_id "${t.trial_id}"`);
    if (t.quoted_in_guideline === undefined)
      err(`${where}: trial "${t.name}" missing quoted_in_guideline`);
    if (t.quoted_in_guideline === null)
      warn(`${where}: trial "${t.name}" provenance unresolved`);
  }

  if (rec.quote && rec.quote.split(/\s+/).length >= 15)
    err(`${where}: quote is ${rec.quote.split(/\s+/).length} words — keep under 15`);

  if (!rec.verified) warn(`${where}: never verified`);
  else if ((Date.now() - new Date(rec.verified)) / 86400000 > STALE_DAYS)
    warn(`${where}: last verified ${rec.verified}`);

  for (const alt of rec.alternatives || []) checkRec(file, therapy, `${key}/alt`, alt, rec);
}

for (const file of readdirSync(DATA).filter(f => f.endsWith('.json'))) {
  if (file === 'sources.json' || file === 'gaps.json' || file === 'hf-trials.json') continue;
  const ds = JSON.parse(readFileSync(join(DATA, file), 'utf8'));
  if (!ds.rows) continue;
  for (const row of ds.rows) {
    if (!row.recommendations) continue;          // pipeline rows carry no class
    for (const [key, rec] of Object.entries(row.recommendations))
      checkRec(file, row.therapy, key, rec);
  }
}

// Key-trials dataset: every figure needs provenance, and a cited PDF must actually be on disk.
const VALID_DIR = ['improvement', 'neutral', 'detrimental'];
const seenIds = new Set();
for (const t of trials.trials) {
  const where = `hf-trials.json › ${t.id}`;
  if (seenIds.has(t.id)) err(`${where}: duplicate id`);
  seenIds.add(t.id);
  for (const f of ['name', 'doi', 'year', 'population', 'intervention', 'control', 'primary_outcome', 'result'])
    if (!t[f]) err(`${where}: missing ${f}`);
  if (!VALID_DIR.includes(t.direction)) err(`${where}: invalid direction "${t.direction}"`);
  if (typeof t.endpoint_met !== 'boolean') err(`${where}: endpoint_met must be true/false`);
  if (!['full_text', 'abstract'].includes(t.extracted_from)) err(`${where}: extracted_from must be full_text or abstract`);
  if (t.pdf && !existsSync(join('trials', t.pdf))) warn(`${where}: pdf "${t.pdf}" not present in trials/ (PDFs are not committed)`);
  if (t.extracted_from === 'full_text' && !t.pdf) err(`${where}: full_text extraction with no pdf`);
  if ((t.demographics || t.doses) && !t.table_source) err(`${where}: demographics/doses with no table_source`);
  if (!t.demographics) warn(`${where}: demographics pending — paper not downloaded`);
  if (t.guideline_refs) for (const r of t.guideline_refs)
    if (!sources[r.doc]) err(`${where}: guideline_ref unknown source "${r.doc}"`);
}

console.log(`\n${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
