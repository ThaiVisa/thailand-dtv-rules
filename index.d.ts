export type DtvTrackId = 'workcation' | 'thai_soft_power' | 'dependent';

export interface DtvTrack {
  id: DtvTrackId;
  name: string;
  proofRequired: string;
  financialProofThb: number;
  stayPerEntryDays: number;
  extensionPerEntryDays: number;
}

export interface DtvStayPlan {
  /** Entry date (day 1, YYYY-MM-DD). */
  entryDate: string;
  /** First 90-day TM47 report checkpoint (day 90, YYYY-MM-DD). */
  firstTm47Date: string;
  /** 180th inclusive day of initial DTV entry (YYYY-MM-DD). */
  day180: string;
  /** 360th inclusive day if extended once in-country by 180 days (YYYY-MM-DD). */
  extendedDay360: string;
  /** Inclusive length of initial stay (180). */
  initialDays: number;
  /** Inclusive length with one 180-day extension (360). */
  extendedDays: number;
}

export declare const DTV_FINANCIAL_PROOF_THB: number;
export declare const DTV_VALIDITY_YEARS: number;
export declare const dtvTracks: ReadonlyArray<DtvTrack>;
export declare function getDtvTrack(id: DtvTrackId | string): DtvTrack | null;
export declare function dtvStay(entryIso: string): DtvStayPlan;
