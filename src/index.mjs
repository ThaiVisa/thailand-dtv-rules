// @ts-self-types="../index.d.ts"
const MS_PER_DAY = 86_400_000;

export const DTV_FINANCIAL_PROOF_THB = 500_000;
export const DTV_VALIDITY_YEARS = 5;

export const dtvTracks = Object.freeze([
  Object.freeze({
    id: 'workcation',
    name: 'Workcation (Remote Worker / Digital Nomad / Freelancer)',
    proofRequired: 'Employment contract or certificate outside Thailand, or professional freelancer portfolio',
    financialProofThb: 500_000,
    stayPerEntryDays: 180,
    extensionPerEntryDays: 180,
  }),
  Object.freeze({
    id: 'thai_soft_power',
    name: 'Thai Soft Power Activities',
    proofRequired: 'Confirmation letter from certified Muay Thai school, Thai culinary school, medical facility, or seminar/music/sports organizer',
    financialProofThb: 500_000,
    stayPerEntryDays: 180,
    extensionPerEntryDays: 180,
  }),
  Object.freeze({
    id: 'dependent',
    name: 'Spouse and Dependent Children of DTV Holder',
    proofRequired: "Proof of relationship (marriage certificate, birth certificate, or adoption certificate) plus principal DTV holder's visa copy",
    financialProofThb: 500_000,
    stayPerEntryDays: 180,
    extensionPerEntryDays: 180,
  }),
]);

function isoToDay(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new RangeError(`Invalid ISO date: ${iso}`);
  }
  const [y, m, d] = iso.split('-').map(Number);
  if (y < 2000 || y > 2099) throw new RangeError(`Year out of range (2000-2099): ${iso}`);
  const ms = Date.UTC(y, m - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    throw new RangeError(`Non-existent calendar date: ${iso}`);
  }
  return ms / MS_PER_DAY;
}

function dayToIso(day) {
  return new Date(day * MS_PER_DAY).toISOString().slice(0, 10);
}

/** Look up an official DTV eligibility track by ID. */
export function getDtvTrack(id) {
  return dtvTracks.find((t) => t.id === id) ?? null;
}

/**
 * Compute inclusive DTV stay milestones from an entry date (arrival counts as day 1).
 * Day 90 (TM47): entry + 89, Day 180: entry + 179, Extended Day 360: entry + 359.
 */
export function dtvStay(entryIso) {
  const start = isoToDay(entryIso);
  return {
    entryDate: entryIso,
    firstTm47Date: dayToIso(start + 89),
    day180: dayToIso(start + 179),
    extendedDay360: dayToIso(start + 359),
    initialDays: 180,
    extendedDays: 360,
  };
}
