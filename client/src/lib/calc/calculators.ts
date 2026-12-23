/**
 * Load Calc — pure calculator functions.
 * Every function returns the answer plus human-readable worked steps,
 * because this is a learning app, not just an answer machine.
 * Formulas and constants are documented in content/tables.ts.
 */
import {
  CONDUCTORS,
  K_CONSTANT,
  SMALL_CONDUCTOR_OCPD,
  STANDARD_OCPD,
  conductorById,
  type ConduitType,
  type Material,
  type TempRating,
} from '../../content/tables';
import { CONDUIT_AREAS } from '../../content/tables';

export interface CalcResult<T> {
  value: T;
  steps: string[];
}

const fmt = (n: number, digits = 2) =>
  Number(n.toFixed(digits)).toLocaleString('en-US', {
    maximumFractionDigits: digits,
  });

/* ------------------------------------------------------------------ */
/* 1. Ohm's Law & Power Wheel                                          */
/* ------------------------------------------------------------------ */

export interface OhmsInput {
  volts?: number;
  amps?: number;
  ohms?: number;
  watts?: number;
}

export interface OhmsResult {
  volts: number;
  amps: number;
  ohms: number;
  watts: number;
}

export function ohmsLaw(input: OhmsInput): CalcResult<OhmsResult> {
  const given = Object.entries(input).filter(
    ([, v]) => v !== undefined && Number.isFinite(v) && (v as number) > 0,
  );
  if (given.length !== 2) {
    throw new Error('Enter exactly two of: volts, amps, ohms, watts.');
  }
  const { volts: V, amps: I, ohms: R, watts: P } = input;
  const steps: string[] = [];
  let v = V, i = I, r = R, p = P;

  if (V !== undefined && I !== undefined) {
    r = V / I; p = V * I;
    steps.push(`R = V ÷ I = ${fmt(V)} ÷ ${fmt(I)} = ${fmt(r)} Ω`);
    steps.push(`P = V × I = ${fmt(V)} × ${fmt(I)} = ${fmt(p)} W`);
  } else if (V !== undefined && R !== undefined) {
    i = V / R; p = (V * V) / R;
    steps.push(`I = V ÷ R = ${fmt(V)} ÷ ${fmt(R)} = ${fmt(i)} A`);
    steps.push(`P = V² ÷ R = ${fmt(V)}² ÷ ${fmt(R)} = ${fmt(p)} W`);
  } else if (V !== undefined && P !== undefined) {
    i = P / V; r = (V * V) / P;
    steps.push(`I = P ÷ V = ${fmt(P)} ÷ ${fmt(V)} = ${fmt(i)} A`);
    steps.push(`R = V² ÷ P = ${fmt(V)}² ÷ ${fmt(P)} = ${fmt(r)} Ω`);
  } else if (I !== undefined && R !== undefined) {
    v = I * R; p = I * I * R;
    steps.push(`V = I × R = ${fmt(I)} × ${fmt(R)} = ${fmt(v)} V`);
    steps.push(`P = I² × R = ${fmt(I)}² × ${fmt(R)} = ${fmt(p)} W`);
  } else if (I !== undefined && P !== undefined) {
    v = P / I; r = P / (I * I);
    steps.push(`V = P ÷ I = ${fmt(P)} ÷ ${fmt(I)} = ${fmt(v)} V`);
    steps.push(`R = P ÷ I² = ${fmt(P)} ÷ ${fmt(I)}² = ${fmt(r)} Ω`);
  } else if (R !== undefined && P !== undefined) {
    v = Math.sqrt(P * R); i = Math.sqrt(P / R);
    steps.push(`V = √(P × R) = √(${fmt(P)} × ${fmt(R)}) = ${fmt(v)} V`);
    steps.push(`I = √(P ÷ R) = √(${fmt(P)} ÷ ${fmt(R)}) = ${fmt(i)} A`);
  }

  return {
    value: { volts: v!, amps: i!, ohms: r!, watts: p! },
    steps,
  };
}

/* ------------------------------------------------------------------ */
/* 2. Voltage Drop                                                     */
/* ------------------------------------------------------------------ */

export interface VoltageDropInput {
  material: Material;
  sizeId: string;
  /** One-way length of the run, feet. */
  lengthFt: number;
  amps: number;
  volts: number;
  phase: 1 | 3;
}

export interface VoltageDropResult {
  dropVolts: number;
  dropPercent: number;
  endVolts: number;
  /** NEC informational-note guidance: ≤3% branch/feeder, ≤5% total. */
  within3: boolean;
  within5: boolean;
  /** Smallest size (same material) that keeps drop ≤3%, if one exists. */
  minSizeFor3Percent?: string;
}

export function voltageDrop(input: VoltageDropInput): CalcResult<VoltageDropResult> {
  const size = conductorById(input.sizeId);
  if (!size) throw new Error(`Unknown conductor size: ${input.sizeId}`);
  if (input.lengthFt <= 0 || input.amps <= 0 || input.volts <= 0) {
    throw new Error('Length, amps, and volts must all be greater than zero.');
  }
  const K = K_CONSTANT[input.material];
  const factor = input.phase === 1 ? 2 : Math.sqrt(3);
  const dropFor = (cm: number) => (factor * K * input.amps * input.lengthFt) / cm;

  const dropVolts = dropFor(size.circularMils);
  const dropPercent = (dropVolts / input.volts) * 100;

  const steps = [
    input.phase === 1
      ? `Single-phase: VD = 2 × K × I × L ÷ CM`
      : `Three-phase: VD = √3 × K × I × L ÷ CM`,
    `K = ${K} for ${input.material} (at 75 °C), CM = ${size.circularMils.toLocaleString()} for ${size.label}`,
    `VD = ${input.phase === 1 ? '2' : '1.732'} × ${K} × ${fmt(input.amps)} A × ${fmt(input.lengthFt, 0)} ft ÷ ${size.circularMils.toLocaleString()} = ${fmt(dropVolts)} V`,
    `% drop = ${fmt(dropVolts)} ÷ ${fmt(input.volts, 0)} V × 100 = ${fmt(dropPercent)}%`,
    `Voltage at the load ≈ ${fmt(input.volts, 0)} − ${fmt(dropVolts)} = ${fmt(input.volts - dropVolts)} V`,
    dropPercent <= 3
      ? `✓ Within the 3% guidance for a branch circuit or feeder (NEC 210.19(A) / 215.2(A) informational notes).`
      : dropPercent <= 5
        ? `⚠ Over 3% for this run alone, but within 5% total (feeder + branch) guidance. Consider upsizing.`
        : `✗ Over the 5% total guidance — upsize the conductor.`,
  ];

  const minSize = CONDUCTORS.find(
    (c) =>
      c.ampacity[input.material][75] !== undefined &&
      (dropFor(c.circularMils) / input.volts) * 100 <= 3,
  );
  if (minSize && minSize.id !== size.id) {
    steps.push(
      `Smallest ${input.material} size that holds this run to ≤3%: ${minSize.label}.`,
    );
  }

  return {
    value: {
      dropVolts,
      dropPercent,
      endVolts: input.volts - dropVolts,
      within3: dropPercent <= 3,
      within5: dropPercent <= 5,
      minSizeFor3Percent: minSize?.label,
    },
    steps,
  };
}

/* ------------------------------------------------------------------ */
/* 3. Conduit Fill                                                     */
/* ------------------------------------------------------------------ */

export interface ConduitFillInput {
  conduitType: ConduitType;
  conduitSize: string;
  conductors: { sizeId: string; count: number }[];
}

export interface ConduitFillResult {
  conductorArea: number;
  conduitArea: number;
  fillPercent: number;
  /** Allowed % by conductor count: 1 → 53%, 2 → 31%, 3+ → 40%. */
  allowedPercent: number;
  totalConductors: number;
  pass: boolean;
  /** Smallest conduit of the same type that passes, if this one fails. */
  minConduitSize?: string;
}

export function conduitFill(input: ConduitFillInput): CalcResult<ConduitFillResult> {
  const conduit = CONDUIT_AREAS[input.conduitType].find(
    (c) => c.size === input.conduitSize,
  );
  if (!conduit) throw new Error(`Unknown conduit size: ${input.conduitSize}`);

  let conductorArea = 0;
  let totalConductors = 0;
  const steps: string[] = [];
  for (const entry of input.conductors) {
    if (entry.count <= 0) continue;
    const size = conductorById(entry.sizeId);
    if (!size) throw new Error(`Unknown conductor size: ${entry.sizeId}`);
    const area = size.areaThhn * entry.count;
    conductorArea += area;
    totalConductors += entry.count;
    steps.push(
      `${entry.count} × ${size.label} THHN @ ${size.areaThhn} in² = ${fmt(area, 4)} in²`,
    );
  }
  if (totalConductors === 0) throw new Error('Add at least one conductor.');

  const allowedPercent =
    totalConductors === 1 ? 53 : totalConductors === 2 ? 31 : 40;
  const fillPercent = (conductorArea / conduit.area) * 100;
  const pass = fillPercent <= allowedPercent;

  steps.push(`Total conductor area = ${fmt(conductorArea, 4)} in²`);
  steps.push(
    `${input.conduitSize} conduit internal area = ${conduit.area} in² (NEC Ch. 9, Table 4)`,
  );
  steps.push(
    `Fill = ${fmt(conductorArea, 4)} ÷ ${conduit.area} × 100 = ${fmt(fillPercent, 1)}%`,
  );
  steps.push(
    `Allowed fill for ${totalConductors} conductor${totalConductors === 1 ? '' : 's'}: ${allowedPercent}% (NEC Ch. 9, Table 1) — ${pass ? '✓ PASS' : '✗ OVERFILLED'}`,
  );

  let minConduitSize: string | undefined;
  if (!pass) {
    const bigger = CONDUIT_AREAS[input.conduitType].find(
      (c) => (conductorArea / c.area) * 100 <= allowedPercent,
    );
    minConduitSize = bigger?.size;
    steps.push(
      bigger
        ? `Smallest ${input.conduitType} that passes: ${bigger.size}.`
        : `No conduit up to 2" in this table passes — split the run or use larger conduit (see NEC Ch. 9, Table 4).`,
    );
  }

  return {
    value: {
      conductorArea,
      conduitArea: conduit.area,
      fillPercent,
      allowedPercent,
      totalConductors,
      pass,
      minConduitSize,
    },
    steps,
  };
}

/* ------------------------------------------------------------------ */
/* 4. Box Fill (NEC 314.16)                                            */
/* ------------------------------------------------------------------ */

export interface BoxFillInput {
  /** Conductors entering the box, grouped by size. Pigtails don't count. */
  conductors: { sizeId: string; count: number }[];
  /** Equipment grounding conductors entering the box. */
  groundCount: number;
  /** Size of the largest ground (allowance is based on it). */
  groundSizeId: string;
  /** Device yokes (receptacles/switches). Each counts 2 allowances. */
  deviceCount: number;
  /** Largest conductor connected to a device. */
  deviceSizeId: string;
  /** Internal cable clamps present? Counts 1 allowance (largest conductor). */
  internalClamps: boolean;
  /** Fixture studs/hickeys. Each counts 1 allowance (largest conductor). */
  fixtureSupports: number;
  /** Box volume available, in³ (from Table 314.16(A) or stamped on box). */
  boxVolume: number;
}

export interface BoxFillResult {
  requiredVolume: number;
  boxVolume: number;
  remaining: number;
  pass: boolean;
}

function allowance(sizeId: string): number {
  const size = conductorById(sizeId);
  if (!size?.boxFillAllowance) {
    throw new Error(
      `Box-fill allowances in this calculator cover 14–6 AWG (NEC Table 314.16(B)); got ${sizeId}.`,
    );
  }
  return size.boxFillAllowance;
}

/**
 * Largest conductor size among rows that actually enter the box.
 * Used as the default EGC / device size when the UI has mixed sizes.
 */
export function largestBoxFillSizeId(
  conductors: { sizeId: string; count: number }[],
  fallback = '12',
): string {
  let bestId = fallback;
  let bestAllowance = -1;
  for (const entry of conductors) {
    if (entry.count <= 0) continue;
    const size = conductorById(entry.sizeId);
    const a = size?.boxFillAllowance;
    if (a !== undefined && a > bestAllowance) {
      bestAllowance = a;
      bestId = entry.sizeId;
    }
  }
  return bestAllowance >= 0 ? bestId : fallback;
}

export function boxFill(input: BoxFillInput): CalcResult<BoxFillResult> {
  const steps: string[] = [];
  let required = 0;
  let largestSizeId: string | undefined;
  let largestAllowance = 0;

  for (const entry of input.conductors) {
    if (entry.count <= 0) continue;
    const a = allowance(entry.sizeId);
    const size = conductorById(entry.sizeId)!;
    required += a * entry.count;
    if (a > largestAllowance) {
      largestAllowance = a;
      largestSizeId = entry.sizeId;
    }
    steps.push(
      `${entry.count} × ${size.label} conductor @ ${fmt(a)} in³ = ${fmt(a * entry.count)} in³`,
    );
  }
  if (largestSizeId === undefined) {
    throw new Error('Add at least one conductor entering the box.');
  }

  if (input.groundCount > 0) {
    const a = allowance(input.groundSizeId);
    // 314.16(B)(5): one allowance for up to 4 EGCs; each additional EGC
    // adds 1/4 allowance.
    const extra = Math.max(0, input.groundCount - 4);
    const groundVolume = a + extra * 0.25 * a;
    required += groundVolume;
    steps.push(
      `Grounds: ${input.groundCount} EGC(s) = 1 allowance @ ${fmt(a)} in³` +
        (extra > 0 ? ` + ${extra} extra × ¼ allowance` : '') +
        ` = ${fmt(groundVolume)} in³`,
    );
  }

  if (input.deviceCount > 0) {
    const a = allowance(input.deviceSizeId);
    const deviceVolume = input.deviceCount * 2 * a;
    required += deviceVolume;
    steps.push(
      `Devices: ${input.deviceCount} yoke(s) × 2 allowances @ ${fmt(a)} in³ = ${fmt(deviceVolume)} in³`,
    );
  }

  if (input.internalClamps) {
    required += largestAllowance;
    steps.push(
      `Internal clamps: 1 allowance @ ${fmt(largestAllowance)} in³ (largest conductor)`,
    );
  }

  if (input.fixtureSupports > 0) {
    const v = input.fixtureSupports * largestAllowance;
    required += v;
    steps.push(
      `Fixture supports: ${input.fixtureSupports} × 1 allowance @ ${fmt(largestAllowance)} in³ = ${fmt(v)} in³`,
    );
  }

  const pass = required <= input.boxVolume;
  steps.push(
    `Required ${fmt(required)} in³ vs box ${fmt(input.boxVolume, 1)} in³ — ${pass ? `✓ PASS (${fmt(input.boxVolume - required)} in³ to spare)` : `✗ OVER by ${fmt(required - input.boxVolume)} in³ — use a bigger box or extension ring`}`,
  );

  return {
    value: {
      requiredVolume: required,
      boxVolume: input.boxVolume,
      remaining: input.boxVolume - required,
      pass,
    },
    steps,
  };
}

/* ------------------------------------------------------------------ */
/* 5. Wire & Breaker Sizing                                            */
/* ------------------------------------------------------------------ */

export interface WireSizingInput {
  loadAmps: number;
  /** Continuous load = runs 3+ hours; sized at 125% (NEC 210.20(A)). */
  continuous: boolean;
  material: Material;
  /** Termination temperature rating (110.14(C)); most modern gear is 75 °C. */
  terminationTemp: 60 | 75;
}

export interface WireSizingResult {
  designAmps: number;
  sizeLabel: string;
  ampacity: number;
  breakerAmps: number;
}

export function wireSizing(input: WireSizingInput): CalcResult<WireSizingResult> {
  if (input.loadAmps <= 0) throw new Error('Load amps must be greater than zero.');
  const designAmps = input.continuous ? input.loadAmps * 1.25 : input.loadAmps;
  const temp: TempRating = input.terminationTemp;

  const steps: string[] = [
    input.continuous
      ? `Continuous load: design amps = ${fmt(input.loadAmps)} × 1.25 = ${fmt(designAmps)} A (NEC 210.20(A))`
      : `Non-continuous load: design amps = ${fmt(designAmps)} A`,
    `Using the ${temp} °C column of NEC Table 310.16 for ${input.material} (termination rating, 110.14(C))`,
  ];

  for (const size of CONDUCTORS) {
    const ampacity = size.ampacity[input.material][temp];
    if (ampacity === undefined || ampacity < designAmps) continue;
    const smallCap = SMALL_CONDUCTOR_OCPD[size.id]?.[input.material];
    const maxBreaker = smallCap ?? ampacity;
    // Breaker must carry the design load and not exceed conductor limits.
    const breaker = STANDARD_OCPD.find(
      (b) => b >= designAmps && b <= Math.max(maxBreaker, designAmps),
    );
    if (breaker === undefined) continue;
    // If the only breaker that carries the load exceeds the small-conductor
    // cap, this size doesn't work — move up.
    if (smallCap !== undefined && breaker > smallCap) continue;

    steps.push(
      `${size.label} ${input.material} ampacity @ ${temp} °C = ${ampacity} A ≥ ${fmt(designAmps)} A ✓`,
    );
    if (smallCap !== undefined) {
      steps.push(
        `Small-conductor rule (NEC 240.4(D)): breaker for ${size.label} ${input.material} may not exceed ${smallCap} A, even though ampacity is ${ampacity} A`,
      );
    }
    steps.push(`Breaker: next standard size ≥ ${fmt(designAmps)} A = ${breaker} A (NEC 240.6(A))`);
    steps.push(
      `Note: ampacity assumes ≤3 current-carrying conductors and 30 °C ambient. Derating for conduit fill, ambient temperature, or voltage drop may require upsizing.`,
    );
    return {
      value: { designAmps, sizeLabel: size.label, ampacity, breakerAmps: breaker },
      steps,
    };
  }

  throw new Error(
    'Load exceeds the sizes in this table (500 kcmil). Parallel conductors or a larger service design are needed.',
  );
}
