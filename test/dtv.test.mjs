import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { dtvStay, dtvTracks, getDtvTrack, DTV_FINANCIAL_PROOF_THB } from '../src/index.mjs';

test('dtvStay calculates inclusive day 90, day 180, and extended day 360', () => {
  assert.deepEqual(dtvStay('2026-01-01'), {
    entryDate: '2026-01-01',
    firstTm47Date: '2026-03-31',
    day180: '2026-06-29',
    extendedDay360: '2026-12-26',
    initialDays: 180,
    extendedDays: 360,
  });
});

test('dtvStay handles leap years accurately', () => {
  assert.equal(dtvStay('2024-01-01').day180, '2024-06-28');
});

test('tracks match structured JSON dataset', () => {
  const json = JSON.parse(fs.readFileSync(new URL('../data/dtv-rules.json', import.meta.url), 'utf8'));
  assert.equal(dtvTracks.length, 3);
  assert.equal(json.tracks.length, 3);
  assert.equal(getDtvTrack('workcation')?.financialProofThb, DTV_FINANCIAL_PROOF_THB);
  assert.equal(getDtvTrack('unknown'), null);
});

test('rejects invalid dates', () => {
  assert.throws(() => dtvStay('2026-02-29'), RangeError);
});
