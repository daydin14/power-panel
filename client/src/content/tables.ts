/**
 * NEC reference data used by the calculators.
 *
 * Values are the published table values (facts) from the NEC 2023:
 *  - Ampacities: Table 310.16 (30 °C ambient, not more than 3
 *    current-carrying conductors in a raceway/cable).
 *  - Conductor areas incl. THHN/THWN-2 insulation: Chapter 9, Table 5.
 *  - Conduit internal areas: Chapter 9, Table 4.
 *  - Box-fill volume allowances: Table 314.16(B); box volumes:
 *    Table 314.16(A) for common metal boxes.
 *  - Circular mils: Chapter 9, Table 8.
 *
 * NJ note: New Jersey's Uniform Construction Code adopted the NEC 2020
 * (effective 2022); whether NJ has since moved to the 2023 edition should
 * be verified against the current NJ UCC before relying on edition-specific
 * rules. The table values below are materially the same in 2020 and 2023
 * for the sizes listed. Always verify against your local AHJ.
 */

export const NEC_EDITION = '2023';

export type Material = 'copper' | 'aluminum';
export type TempRating = 60 | 75 | 90;

export interface ConductorSize {
  /** Display label, e.g. "12 AWG" or "2/0 AWG" or "250 kcmil". */
  label: string;
  /** Short id used in selects, e.g. "12", "2/0", "250". */
  id: string;
  circularMils: number;
  /** THHN/THWN-2 area incl. insulation, in² (Ch. 9 Table 5). */
  areaThhn: number;
  ampacity: Record<Material, Partial<Record<TempRating, number>>>;
  /** Box-fill volume allowance per conductor, in³ (Table 314.16(B)). */
  boxFillAllowance?: number;
}

export const CONDUCTORS: ConductorSize[] = [
  { id: '14', label: '14 AWG', circularMils: 4110, areaThhn: 0.0097, boxFillAllowance: 2.0,
    ampacity: { copper: { 60: 20, 75: 20, 90: 25 }, aluminum: {} } },
  { id: '12', label: '12 AWG', circularMils: 6530, areaThhn: 0.0133, boxFillAllowance: 2.25,
    ampacity: { copper: { 60: 20, 75: 25, 90: 30 }, aluminum: { 60: 15, 75: 20, 90: 25 } } },
  { id: '10', label: '10 AWG', circularMils: 10380, areaThhn: 0.0211, boxFillAllowance: 2.5,
    ampacity: { copper: { 60: 30, 75: 35, 90: 40 }, aluminum: { 60: 25, 75: 30, 90: 35 } } },
  { id: '8', label: '8 AWG', circularMils: 16510, areaThhn: 0.0366, boxFillAllowance: 3.0,
    ampacity: { copper: { 60: 40, 75: 50, 90: 55 }, aluminum: { 60: 30, 75: 40, 90: 45 } } },
  { id: '6', label: '6 AWG', circularMils: 26240, areaThhn: 0.0507, boxFillAllowance: 5.0,
    ampacity: { copper: { 60: 55, 75: 65, 90: 75 }, aluminum: { 60: 40, 75: 50, 90: 60 } } },
  { id: '4', label: '4 AWG', circularMils: 41740, areaThhn: 0.0824,
    ampacity: { copper: { 60: 70, 75: 85, 90: 95 }, aluminum: { 60: 55, 75: 65, 90: 75 } } },
  { id: '3', label: '3 AWG', circularMils: 52620, areaThhn: 0.0973,
    ampacity: { copper: { 60: 85, 75: 100, 90: 110 }, aluminum: { 60: 65, 75: 75, 90: 85 } } },
  { id: '2', label: '2 AWG', circularMils: 66360, areaThhn: 0.1158,
    ampacity: { copper: { 60: 95, 75: 115, 90: 130 }, aluminum: { 60: 75, 75: 90, 90: 100 } } },
  { id: '1', label: '1 AWG', circularMils: 83690, areaThhn: 0.1562,
    ampacity: { copper: { 60: 110, 75: 130, 90: 145 }, aluminum: { 60: 85, 75: 100, 90: 115 } } },
  { id: '1/0', label: '1/0 AWG', circularMils: 105600, areaThhn: 0.1855,
    ampacity: { copper: { 60: 125, 75: 150, 90: 170 }, aluminum: { 60: 100, 75: 120, 90: 135 } } },
  { id: '2/0', label: '2/0 AWG', circularMils: 133100, areaThhn: 0.2223,
    ampacity: { copper: { 60: 145, 75: 175, 90: 195 }, aluminum: { 60: 115, 75: 135, 90: 150 } } },
  { id: '3/0', label: '3/0 AWG', circularMils: 167800, areaThhn: 0.2679,
    ampacity: { copper: { 60: 165, 75: 200, 90: 225 }, aluminum: { 60: 130, 75: 155, 90: 175 } } },
  { id: '4/0', label: '4/0 AWG', circularMils: 211600, areaThhn: 0.3237,
    ampacity: { copper: { 60: 195, 75: 230, 90: 260 }, aluminum: { 60: 150, 75: 180, 90: 205 } } },
  { id: '250', label: '250 kcmil', circularMils: 250000, areaThhn: 0.397,
    ampacity: { copper: { 60: 215, 75: 255, 90: 290 }, aluminum: { 60: 170, 75: 205, 90: 230 } } },
  { id: '300', label: '300 kcmil', circularMils: 300000, areaThhn: 0.4608,
    ampacity: { copper: { 60: 240, 75: 285, 90: 320 }, aluminum: { 60: 195, 75: 230, 90: 260 } } },
  { id: '350', label: '350 kcmil', circularMils: 350000, areaThhn: 0.5242,
    ampacity: { copper: { 60: 260, 75: 310, 90: 350 }, aluminum: { 60: 210, 75: 250, 90: 280 } } },
  { id: '400', label: '400 kcmil', circularMils: 400000, areaThhn: 0.5863,
    ampacity: { copper: { 60: 280, 75: 335, 90: 380 }, aluminum: { 60: 225, 75: 270, 90: 305 } } },
  { id: '500', label: '500 kcmil', circularMils: 500000, areaThhn: 0.7073,
    ampacity: { copper: { 60: 320, 75: 380, 90: 430 }, aluminum: { 60: 260, 75: 310, 90: 350 } } },
];

export const conductorById = (id: string) => CONDUCTORS.find((c) => c.id === id);

/**
 * Small-conductor overcurrent limits, NEC 240.4(D): even though the
 * ampacity table may show more, the breaker may not exceed these.
 */
export const SMALL_CONDUCTOR_OCPD: Record<string, Partial<Record<Material, number>>> = {
  '14': { copper: 15 },
  '12': { copper: 20, aluminum: 15 },
  '10': { copper: 30, aluminum: 25 },
};

/** Standard breaker/fuse ratings, NEC 240.6(A) (through 600 A). */
export const STANDARD_OCPD = [
  15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175,
  200, 225, 250, 300, 350, 400, 450, 500, 600,
];

export type ConduitType = 'EMT' | 'PVC40' | 'RMC';

export const CONDUIT_LABELS: Record<ConduitType, string> = {
  EMT: 'EMT (thin-wall)',
  PVC40: 'PVC Schedule 40',
  RMC: 'Rigid metal (RMC)',
};

/** Internal cross-sectional area, in² — NEC Ch. 9, Table 4 (1/2"–2"). */
export const CONDUIT_AREAS: Record<ConduitType, { size: string; area: number }[]> = {
  EMT: [
    { size: '1/2"', area: 0.304 },
    { size: '3/4"', area: 0.533 },
    { size: '1"', area: 0.864 },
    { size: '1-1/4"', area: 1.496 },
    { size: '1-1/2"', area: 2.036 },
    { size: '2"', area: 3.356 },
  ],
  PVC40: [
    { size: '1/2"', area: 0.285 },
    { size: '3/4"', area: 0.508 },
    { size: '1"', area: 0.832 },
    { size: '1-1/4"', area: 1.453 },
    { size: '1-1/2"', area: 1.986 },
    { size: '2"', area: 3.291 },
  ],
  RMC: [
    { size: '1/2"', area: 0.314 },
    { size: '3/4"', area: 0.549 },
    { size: '1"', area: 0.887 },
    { size: '1-1/4"', area: 1.526 },
    { size: '1-1/2"', area: 2.071 },
    { size: '2"', area: 3.408 },
  ],
};

/** Common metal box volumes, in³ — NEC Table 314.16(A). */
export const COMMON_BOXES = [
  { label: 'Device box 3×2×2" deep', volume: 12.5 },
  { label: 'Device box 3×2×2-1/2" deep', volume: 14.0 },
  { label: 'Device box 3×2×3-1/2" deep', volume: 18.0 },
  { label: '4" square × 1-1/2" deep', volume: 21.0 },
  { label: '4" square × 2-1/8" deep', volume: 30.3 },
  { label: '4-11/16" square × 1-1/2" deep', volume: 29.5 },
  { label: '4-11/16" square × 2-1/8" deep', volume: 42.0 },
  { label: '4" octagon × 1-1/2" deep', volume: 15.5 },
  { label: '4" octagon × 2-1/8" deep', volume: 21.5 },
];

/** Resistivity constant K (ohm·cmil/ft at 75 °C) for voltage drop. */
export const K_CONSTANT: Record<Material, number> = {
  copper: 12.9,
  aluminum: 21.2,
};
