/**
 * Next-tier Load Calc functions: motors, transformers, dwelling service,
 * conduit offsets, and parallel conductors. Pure functions with worked steps.
 * Table values are NEC 2023 facts; summaries are our own words.
 */
import {
  CONDUCTORS,
  STANDARD_OCPD,
  conductorById,
  type Material,
  type TempRating,
} from '../../content/tables';
import type { CalcResult } from './calculators';

const fmt = (n: number, digits = 2) =>
  Number(n.toFixed(digits)).toLocaleString('en-US', {
    maximumFractionDigits: digits,
  });

export function nextStandardOcpd(amps: number, allowNextHigher = false): number {
  const exact = STANDARD_OCPD.find((b) => b >= amps - 1e-9);
  if (exact !== undefined && Math.abs(exact - amps) < 1e-6) return exact;
  if (exact !== undefined && !allowNextHigher && exact >= amps) return exact;
  if (exact !== undefined) return exact;
  throw new Error('Calculated OCPD exceeds the standard sizes in this tool (600 A).');
}

/** Next standard size at or above `amps`. */
export function standardAtOrAbove(amps: number): number {
  const found = STANDARD_OCPD.find((b) => b + 1e-9 >= amps);
  if (found === undefined) {
    throw new Error('Calculated rating exceeds the standard sizes in this tool (600 A).');
  }
  return found;
}

/** Next standard size at or below `amps`, or next higher if none fits and allowed. */
export function ocpdNotExceeding(amps: number, nextHigherOk: boolean): number {
  const atOrBelow = [...STANDARD_OCPD].reverse().find((b) => b <= amps + 1e-9);
  if (atOrBelow !== undefined) return atOrBelow;
  if (nextHigherOk) return standardAtOrAbove(amps);
  throw new Error('No standard OCPD rating fits that limit.');
}

/* ------------------------------------------------------------------ */
/* Motor FLA & branch-circuit protection                               */
/* ------------------------------------------------------------------ */

/** NEC Table 430.248 — single-phase AC motor FLA. */
export const MOTOR_FLA_1PH: Record<string, Record<number, number>> = {
  '0.5': { 115: 9.8, 200: 5.6, 208: 5.4, 230: 4.9 },
  '0.75': { 115: 13.8, 200: 7.9, 208: 7.6, 230: 6.9 },
  '1': { 115: 16, 200: 9.2, 208: 8.8, 230: 8 },
  '1.5': { 115: 20, 200: 11.5, 208: 11, 230: 10 },
  '2': { 115: 24, 200: 13.8, 208: 13.2, 230: 12 },
  '3': { 115: 34, 200: 19.6, 208: 18.7, 230: 17 },
  '5': { 115: 56, 200: 32.2, 208: 30.8, 230: 28 },
  '7.5': { 115: 80, 200: 46, 208: 44, 230: 40 },
  '10': { 115: 100, 200: 57.5, 208: 55, 230: 50 },
};

/** NEC Table 430.250 — three-phase squirrel-cage / wound-rotor FLA. */
export const MOTOR_FLA_3PH: Record<string, Record<number, number>> = {
  '0.5': { 208: 2.4, 230: 2.2, 460: 1.1, 575: 0.9 },
  '0.75': { 208: 3.5, 230: 3.2, 460: 1.6, 575: 1.3 },
  '1': { 208: 4.6, 230: 4.2, 460: 2.1, 575: 1.7 },
  '1.5': { 208: 6.6, 230: 6, 460: 3, 575: 2.4 },
  '2': { 208: 7.5, 230: 6.8, 460: 3.4, 575: 2.7 },
  '3': { 208: 10.6, 230: 9.6, 460: 4.8, 575: 3.9 },
  '5': { 208: 16.7, 230: 15.2, 460: 7.6, 575: 6.1 },
  '7.5': { 208: 24.2, 230: 22, 460: 11, 575: 9 },
  '10': { 208: 30.8, 230: 28, 460: 14, 575: 11 },
  '15': { 208: 46.2, 230: 42, 460: 21, 575: 17 },
  '20': { 208: 59.4, 230: 54, 460: 27, 575: 22 },
  '25': { 208: 74.8, 230: 68, 460: 34, 575: 27 },
  '30': { 208: 88, 230: 80, 460: 40, 575: 32 },
  '40': { 208: 114, 230: 104, 460: 52, 575: 41 },
  '50': { 208: 143, 230: 130, 460: 65, 575: 52 },
};

export const MOTOR_HP_1PH = Object.keys(MOTOR_FLA_1PH);
export const MOTOR_HP_3PH = Object.keys(MOTOR_FLA_3PH);

export type MotorOcpdKind = 'inverse-breaker' | 'dual-element-fuse' | 'nontime-fuse';

const MOTOR_OCPD_PCT: Record<MotorOcpdKind, number> = {
  'inverse-breaker': 2.5,
  'dual-element-fuse': 1.75,
  'nontime-fuse': 3,
};

export interface MotorInput {
  phase: 1 | 3;
  hp: string;
  volts: number;
  ocpdKind: MotorOcpdKind;
  material: Material;
  terminationTemp: 60 | 75;
}

export interface MotorResult {
  fla: number;
  conductorAmps: number;
  sizeLabel: string;
  ampacity: number;
  ocpdAmps: number;
  ocpdRaw: number;
}

export function motorFlaOcpd(input: MotorInput): CalcResult<MotorResult> {
  const table = input.phase === 1 ? MOTOR_FLA_1PH : MOTOR_FLA_3PH;
  const row = table[input.hp];
  const fla = row?.[input.volts];
  if (fla === undefined) {
    throw new Error('That horsepower and voltage combination is not in the FLA table used here.');
  }
  const tableName = input.phase === 1 ? '430.248' : '430.250';
  const conductorAmps = fla * 1.25;
  const pct = MOTOR_OCPD_PCT[input.ocpdKind];
  const ocpdRaw = fla * pct;
  const ocpdAmps = standardAtOrAbove(ocpdRaw);
  const temp: TempRating = input.terminationTemp;

  const steps: string[] = [
    `Table FLA (NEC Table ${tableName}): ${input.hp} hp, ${input.phase === 1 ? 'single' : 'three'}-phase, ${input.volts} V = ${fmt(fla)} A`,
    `Branch-circuit conductor: 125% × ${fmt(fla)} A = ${fmt(conductorAmps)} A (NEC 430.22)`,
  ];

  let sizeLabel = '';
  let ampacity = 0;
  for (const size of CONDUCTORS) {
    const a = size.ampacity[input.material][temp];
    if (a === undefined || a < conductorAmps) continue;
    sizeLabel = size.label;
    ampacity = a;
    steps.push(
      `${size.label} ${input.material} ampacity @ ${temp} °C = ${a} A ≥ ${fmt(conductorAmps)} A ✓ (Table 310.16)`,
    );
    break;
  }
  if (!sizeLabel) {
    throw new Error('Motor conductor load exceeds the sizes in this table.');
  }

  const kindLabel =
    input.ocpdKind === 'inverse-breaker'
      ? 'inverse-time breaker 250%'
      : input.ocpdKind === 'dual-element-fuse'
        ? 'dual-element fuse 175%'
        : 'nontime-delay fuse 300%';
  steps.push(
    `Branch-circuit OCPD (NEC 430.52): ${kindLabel} × ${fmt(fla)} A = ${fmt(ocpdRaw)} A`,
  );
  if (ocpdAmps > ocpdRaw + 1e-9) {
    steps.push(
      `Next standard size up = ${ocpdAmps} A (NEC 430.52(C)(1) Exception 1 / 240.6(A))`,
    );
  } else {
    steps.push(`Standard OCPD = ${ocpdAmps} A (NEC 240.6(A))`);
  }
  steps.push(
    'Overload protection is separate (NEC 430.32) and is not the same as this branch-circuit OCPD.',
  );

  return {
    value: { fla, conductorAmps, sizeLabel, ampacity, ocpdAmps, ocpdRaw },
    steps,
  };
}

/* ------------------------------------------------------------------ */
/* Transformer sizing                                                  */
/* ------------------------------------------------------------------ */

export interface TransformerInput {
  kva: number;
  phase: 1 | 3;
  primaryVolts: number;
  secondaryVolts: number;
  /** Primary-only vs primary-and-secondary protection, NEC 450.3(B). */
  protection: 'primary-only' | 'primary-and-secondary';
}

export interface TransformerResult {
  primaryFla: number;
  secondaryFla: number;
  primaryOcpd: number;
  secondaryOcpd: number | null;
}

export function transformerSizing(input: TransformerInput): CalcResult<TransformerResult> {
  if (input.kva <= 0 || input.primaryVolts <= 0 || input.secondaryVolts <= 0) {
    throw new Error('kVA and voltages must be greater than zero.');
  }
  const va = input.kva * 1000;
  const primaryFla =
    input.phase === 1 ? va / input.primaryVolts : va / (input.primaryVolts * Math.sqrt(3));
  const secondaryFla =
    input.phase === 1 ? va / input.secondaryVolts : va / (input.secondaryVolts * Math.sqrt(3));

  const steps: string[] = [
    input.phase === 1
      ? `Single-phase FLA = (${fmt(input.kva)} kVA × 1000) / V`
      : `Three-phase FLA = (${fmt(input.kva)} kVA × 1000) / (V × √3)`,
    `Primary FLA = ${fmt(primaryFla)} A at ${fmt(input.primaryVolts, 0)} V`,
    `Secondary FLA = ${fmt(secondaryFla)} A at ${fmt(input.secondaryVolts, 0)} V`,
  ];

  const pickOcpd = (raw: number) => {
    const exact = STANDARD_OCPD.find((b) => Math.abs(b - raw) < 0.05);
    return exact ?? standardAtOrAbove(raw);
  };

  let primaryOcpd: number;
  let secondaryOcpd: number | null = null;
  if (input.protection === 'primary-only') {
    const raw = primaryFla * 1.25;
    primaryOcpd = pickOcpd(raw);
    steps.push(
      `Primary-only protection: 125% × ${fmt(primaryFla)} A = ${fmt(raw)} A → ${primaryOcpd} A` +
        (primaryOcpd > raw + 1e-9
          ? ' (next higher standard permitted, NEC 450.3(B))'
          : ' (NEC 450.3(B))'),
    );
  } else {
    const pRaw = primaryFla * 2.5;
    primaryOcpd = pickOcpd(pRaw);
    const sPct = secondaryFla < 9 ? 1.67 : 1.25;
    const sRaw = secondaryFla * sPct;
    secondaryOcpd = pickOcpd(sRaw);
    steps.push(
      `Primary + secondary protection: primary 250% × ${fmt(primaryFla)} A = ${fmt(pRaw)} A → ${primaryOcpd} A (NEC 450.3(B))`,
    );
    steps.push(
      `Secondary ${Math.round(sPct * 100)}% × ${fmt(secondaryFla)} A = ${fmt(sRaw)} A → ${secondaryOcpd} A (NEC 450.3(B); 167% applies when secondary current is under 9 A)`,
    );
  }

  return {
    value: { primaryFla, secondaryFla, primaryOcpd, secondaryOcpd },
    steps,
  };
}

/* ------------------------------------------------------------------ */
/* Dwelling service load (NEC 220)                                     */
/* ------------------------------------------------------------------ */

export interface DwellingLoadInput {
  sqft: number;
  smallApplianceCircuits: number;
  laundry: boolean;
  /** Fastened-in-place appliances other than range, dryer, HVAC. */
  fixedApplianceVa: number;
  fixedApplianceCount: number;
  rangeVa: number;
  dryerVa: number;
  heatVa: number;
  coolVa: number;
  volts?: number;
}

export interface DwellingLoadResult {
  totalVa: number;
  amps: number;
  serviceAmps: number;
}

function rangeDemandVa(rangeVa: number): number {
  if (rangeVa <= 0) return 0;
  if (rangeVa <= 12000) return 8000;
  const extraKw = Math.ceil((rangeVa - 12000) / 1000);
  return 8000 + extraKw * 400;
}

export function dwellingServiceLoad(input: DwellingLoadInput): CalcResult<DwellingLoadResult> {
  if (input.sqft <= 0) throw new Error('Floor area must be greater than zero.');
  const volts = input.volts ?? 240;
  const lighting = input.sqft * 3;
  const saCircuits = Math.max(2, input.smallApplianceCircuits);
  const smallAppliance = saCircuits * 1500;
  const laundry = input.laundry ? 1500 : 0;
  const general = lighting + smallAppliance + laundry;
  const first = Math.min(3000, general);
  const rest = Math.max(0, general - 3000);
  const generalDemand = first + rest * 0.35;

  const rangeDemand = rangeDemandVa(input.rangeVa);
  const dryerDemand = input.dryerVa > 0 ? Math.max(input.dryerVa, 5000) : 0;
  const hvac = Math.max(input.heatVa, input.coolVa);
  const fixed =
    input.fixedApplianceCount >= 4 ? input.fixedApplianceVa * 0.75 : input.fixedApplianceVa;

  const totalVa = generalDemand + rangeDemand + dryerDemand + hvac + fixed;
  const amps = totalVa / volts;
  const serviceAmps = standardAtOrAbove(amps);

  const steps = [
    `General lighting: ${fmt(input.sqft, 0)} ft² × 3 VA = ${fmt(lighting, 0)} VA (NEC 220.12)`,
    `Small-appliance circuits: ${saCircuits} × 1500 VA = ${fmt(smallAppliance, 0)} VA (NEC 220.52(A); minimum two)`,
    input.laundry
      ? `Laundry circuit: 1500 VA (NEC 220.52(B))`
      : 'Laundry circuit: not included',
    `General lighting + SA + laundry = ${fmt(general, 0)} VA`,
    `Demand (NEC 220.42): first 3000 VA at 100% + ${fmt(rest, 0)} VA × 35% = ${fmt(generalDemand, 0)} VA`,
    input.rangeVa > 0
      ? `Range demand (NEC Table 220.55, one range): ${fmt(rangeDemand, 0)} VA`
      : 'Range: not included',
    dryerDemand > 0
      ? `Dryer: ${fmt(dryerDemand, 0)} VA (NEC 220.54; 5000 VA minimum when a dryer is included)`
      : 'Dryer: not included',
    input.fixedApplianceVa > 0
      ? `Fixed appliances: ${fmt(input.fixedApplianceVa, 0)} VA` +
        (input.fixedApplianceCount >= 4 ? ' × 75% (NEC 220.53, four or more)' : '') +
        ` = ${fmt(fixed, 0)} VA`
      : 'Fixed appliances: none entered',
    `HVAC: larger of heating ${fmt(input.heatVa, 0)} VA and cooling ${fmt(input.coolVa, 0)} VA = ${fmt(hvac, 0)} VA (NEC 220.60)`,
    `Total = ${fmt(totalVa, 0)} VA / ${volts} V = ${fmt(amps)} A`,
    `Recommended service: next standard size ≥ ${fmt(amps)} A = ${serviceAmps} A`,
  ];

  return { value: { totalVa, amps, serviceAmps }, steps };
}

/* ------------------------------------------------------------------ */
/* Conduit bending offsets                                             */
/* ------------------------------------------------------------------ */

export const BEND_ANGLES = [10, 22.5, 30, 45, 60] as const;
export type BendAngle = (typeof BEND_ANGLES)[number];

/** Field multipliers and shrink-per-inch of offset depth. */
export const BEND_DATA: Record<BendAngle, { multiplier: number; shrinkPerInch: number }> = {
  10: { multiplier: 6.0, shrinkPerInch: 1 / 16 },
  22.5: { multiplier: 2.6, shrinkPerInch: 3 / 16 },
  30: { multiplier: 2.0, shrinkPerInch: 1 / 4 },
  45: { multiplier: 1.4, shrinkPerInch: 3 / 8 },
  60: { multiplier: 1.2, shrinkPerInch: 1 / 2 },
};

export interface OffsetBendInput {
  angle: BendAngle;
  offsetDepth: number;
  /** Distance from the end of the conduit to the first mark. */
  firstMark?: number;
}

export interface OffsetBendResult {
  multiplier: number;
  distanceBetweenBends: number;
  shrinkPerInch: number;
  totalShrink: number;
  firstMark: number;
  secondMark: number;
}

export function conduitOffset(input: OffsetBendInput): CalcResult<OffsetBendResult> {
  if (input.offsetDepth <= 0) throw new Error('Offset depth must be greater than zero.');
  const data = BEND_DATA[input.angle];
  if (!data) throw new Error('Use a common bend angle: 10, 22.5, 30, 45, or 60 degrees.');
  const distance = input.offsetDepth * data.multiplier;
  const totalShrink = input.offsetDepth * data.shrinkPerInch;
  const firstMark = input.firstMark ?? 0;
  const secondMark = firstMark + distance;
  const steps = [
    `${input.angle}° offset: multiplier ${data.multiplier}, shrink ${fmt(data.shrinkPerInch, 4)} in per inch of depth`,
    `Distance between bends = ${fmt(input.offsetDepth)} in × ${data.multiplier} = ${fmt(distance)} in`,
    `Total shrink = ${fmt(input.offsetDepth)} in × ${fmt(data.shrinkPerInch, 4)} = ${fmt(totalShrink)} in`,
    `Mark layout: first mark at ${fmt(firstMark)} in, second mark at ${fmt(secondMark)} in`,
    `Cut or travel length grows by the shrink — account for ${fmt(totalShrink)} in when the run must finish at a fixed point.`,
  ];
  return {
    value: {
      multiplier: data.multiplier,
      distanceBetweenBends: distance,
      shrinkPerInch: data.shrinkPerInch,
      totalShrink,
      firstMark,
      secondMark,
    },
    steps,
  };
}

/* ------------------------------------------------------------------ */
/* Parallel conductor check                                            */
/* ------------------------------------------------------------------ */

const PARALLEL_MIN_CMIL = 105600; // 1/0 AWG

/** Copper EGC sizes from NEC Table 250.122 (abridged). */
const EGC_CU: { maxOcpd: number; size: string }[] = [
  { maxOcpd: 15, size: '14 AWG' },
  { maxOcpd: 20, size: '12 AWG' },
  { maxOcpd: 60, size: '10 AWG' },
  { maxOcpd: 100, size: '8 AWG' },
  { maxOcpd: 200, size: '6 AWG' },
  { maxOcpd: 300, size: '4 AWG' },
  { maxOcpd: 400, size: '3 AWG' },
  { maxOcpd: 500, size: '2 AWG' },
  { maxOcpd: 600, size: '1 AWG' },
  { maxOcpd: 800, size: '1/0 AWG' },
  { maxOcpd: 1000, size: '2/0 AWG' },
  { maxOcpd: 1200, size: '3/0 AWG' },
  { maxOcpd: 1600, size: '4/0 AWG' },
  { maxOcpd: 2000, size: '250 kcmil' },
];

export function egcForOcpd(ocpd: number): string {
  const row = EGC_CU.find((r) => ocpd <= r.maxOcpd);
  return row?.size ?? 'larger than 250 kcmil — see Table 250.122';
}

export interface ParallelInput {
  sizeId: string;
  sets: number;
  material: Material;
  terminationTemp: 60 | 75;
  /** Combined adjustment/correction factor, 1 = no derate. */
  adjustmentFactor: number;
  ocpdAmps: number;
}

export interface ParallelResult {
  perConductorAmpacity: number;
  totalAmpacity: number;
  pass: boolean;
  egcSize: string;
}

export function parallelConductors(input: ParallelInput): CalcResult<ParallelResult> {
  const size = conductorById(input.sizeId);
  if (!size) throw new Error('Unknown conductor size.');
  if (size.circularMils < PARALLEL_MIN_CMIL) {
    throw new Error('Parallel conductors must be 1/0 AWG or larger (NEC 310.10(G)).');
  }
  if (input.sets < 2) throw new Error('Parallel means two or more sets per phase.');
  if (input.adjustmentFactor <= 0 || input.adjustmentFactor > 1) {
    throw new Error('Adjustment factor must be greater than 0 and at most 1.');
  }
  const base = size.ampacity[input.material][input.terminationTemp];
  if (base === undefined) {
    throw new Error(`No ${input.terminationTemp} °C ampacity listed for ${size.label} ${input.material}.`);
  }
  const per = base * input.adjustmentFactor;
  const total = per * input.sets;
  const pass = input.ocpdAmps <= 0 ? true : total + 1e-9 >= input.ocpdAmps;
  const egcSize = input.ocpdAmps > 0 ? egcForOcpd(input.ocpdAmps) : egcForOcpd(Math.ceil(total));

  const steps = [
    `${size.label} is ${size.circularMils >= PARALLEL_MIN_CMIL ? '✓' : '✗'} 1/0 AWG minimum for paralleling (NEC 310.10(G))`,
    `Table 310.16 ampacity: ${size.label} ${input.material} @ ${input.terminationTemp} °C = ${base} A`,
    `After adjustment/correction × ${fmt(input.adjustmentFactor)} = ${fmt(per)} A per conductor`,
    `${input.sets} sets × ${fmt(per)} A = ${fmt(total)} A total ampacity`,
  ];
  if (input.ocpdAmps > 0) {
    steps.push(
      pass
        ? `OCPD ${input.ocpdAmps} A ≤ ${fmt(total)} A ✓`
        : `OCPD ${input.ocpdAmps} A > ${fmt(total)} A ✗ — add sets or upsize`,
    );
  }
  steps.push(
    `EGC note: size equipment grounding conductors from Table 250.122 for the OCPD. For ${input.ocpdAmps || Math.ceil(total)} A that is ${egcSize} copper. When ungrounded conductors are paralleled, EGCs are paralleled too and each parallel EGC is full size (NEC 250.122(F)).`,
  );
  steps.push(
    'Each parallel set must be the same length, material, size, and insulation, and terminated the same way (NEC 310.10(G)).',
  );

  return {
    value: { perConductorAmpacity: per, totalAmpacity: total, pass, egcSize },
    steps,
  };
}
