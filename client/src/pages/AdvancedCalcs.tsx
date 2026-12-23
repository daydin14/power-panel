import { useState, type ReactNode } from 'react';
import { CalcToolbar } from '../components/CalcToolbar';
import { CONDUCTORS, type Material } from '../content/tables';
import {
  BEND_ANGLES,
  MOTOR_HP_1PH,
  MOTOR_HP_3PH,
  conduitOffset,
  dwellingServiceLoad,
  motorFlaOcpd,
  parallelConductors,
  transformerSizing,
  type BendAngle,
  type MotorOcpdKind,
} from '../lib/calc/field';
import type { CalcResult } from '../lib/calc/calculators';
import { sharedOr, useSharedInputs } from '../lib/useSharedInputs';

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="form-control w-full">
      <span className="label-text mb-1 font-semibold">{label}</span>
      {children}
      {hint && <span className="text-base-content/50 mt-1 text-xs">{hint}</span>}
    </label>
  );
}

function Num({ value, onChange, step = 'any' }: { value: string; onChange: (v: string) => void; step?: string }) {
  return (
    <input
      type="number"
      inputMode="decimal"
      min="0"
      step={step}
      className="input input-bordered w-full"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function Sel({ value, onChange, children }: { value: string; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <select className="select select-bordered w-full" value={value} onChange={(e) => onChange(e.target.value)}>
      {children}
    </select>
  );
}

function Result<T>({
  result,
  error,
  headline,
}: {
  result: CalcResult<T> | null;
  error: string | null;
  headline: (value: T) => ReactNode;
}) {
  if (error) {
    return (
      <div className="alert alert-warning" role="alert">
        <span>{error}</span>
      </div>
    );
  }
  if (!result) {
    return (
      <div className="bg-base-200 text-base-content/60 rounded-2xl p-5 text-center">
        Fill in the inputs and the worked solution appears here.
      </div>
    );
  }
  return (
    <div className="bg-base-200 space-y-3 rounded-2xl p-5">
      <div className="text-xl font-black">{headline(result.value)}</div>
      <div>
        <h3 className="mb-1.5 text-sm font-bold tracking-wide uppercase opacity-60">Worked solution</h3>
        <ol className="list-inside list-decimal space-y-1 text-sm leading-relaxed">
          {result.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function run<T>(fn: () => CalcResult<T>): { result: CalcResult<T> | null; error: string | null } {
  try {
    return { result: fn(), error: null };
  } catch (err) {
    return { result: null, error: err instanceof Error ? err.message : 'Check your inputs.' };
  }
}

const num = (s: string) => (s.trim() === '' ? 0 : Number(s));

export function MotorCalc() {
  const shared = useSharedInputs();
  const [phase, setPhase] = useState<'1' | '3'>(sharedOr(shared, 'phase', '3') as '1' | '3');
  const [hp, setHp] = useState(sharedOr(shared, 'hp', '10'));
  const [volts, setVolts] = useState(sharedOr(shared, 'volts', phase === '1' ? '230' : '460'));
  const [ocpdKind, setOcpdKind] = useState<MotorOcpdKind>(
    (sharedOr(shared, 'ocpdKind', 'inverse-breaker') as MotorOcpdKind),
  );
  const [material, setMaterial] = useState<Material>((sharedOr(shared, 'material', 'copper') as Material));
  const [temp, setTemp] = useState<'60' | '75'>((sharedOr(shared, 'temp', '75') as '60' | '75'));
  const hpOptions = phase === '1' ? MOTOR_HP_1PH : MOTOR_HP_3PH;
  const voltOptions = phase === '1' ? [115, 200, 208, 230] : [208, 230, 460, 575];
  const { result, error } = run(() =>
    motorFlaOcpd({
      phase: phase === '1' ? 1 : 3,
      hp,
      volts: Number(volts),
      ocpdKind,
      material,
      terminationTemp: temp === '60' ? 60 : 75,
    }),
  );
  const inputs = { phase, hp, volts, ocpdKind, material, temp };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Phase">
          <Sel value={phase} onChange={(v) => { setPhase(v as '1' | '3'); setVolts(v === '1' ? '230' : '460'); setHp(v === '1' ? '1' : '5'); }}>
            <option value="1">Single-phase</option>
            <option value="3">Three-phase</option>
          </Sel>
        </Field>
        <Field label="Horsepower">
          <Sel value={hp} onChange={setHp}>
            {hpOptions.map((h) => <option key={h} value={h}>{h} hp</option>)}
          </Sel>
        </Field>
        <Field label="Voltage">
          <Sel value={volts} onChange={setVolts}>
            {voltOptions.map((v) => <option key={v} value={v}>{v} V</option>)}
          </Sel>
        </Field>
        <Field label="Branch OCPD type">
          <Sel value={ocpdKind} onChange={(v) => setOcpdKind(v as MotorOcpdKind)}>
            <option value="inverse-breaker">Inverse-time breaker (250%)</option>
            <option value="dual-element-fuse">Dual-element fuse (175%)</option>
            <option value="nontime-fuse">Nontime-delay fuse (300%)</option>
          </Sel>
        </Field>
        <Field label="Conductor material">
          <Sel value={material} onChange={(v) => setMaterial(v as Material)}>
            <option value="copper">Copper</option>
            <option value="aluminum">Aluminum</option>
          </Sel>
        </Field>
        <Field label="Termination rating">
          <Sel value={temp} onChange={(v) => setTemp(v as '60' | '75')}>
            <option value="75">75 °C</option>
            <option value="60">60 °C</option>
          </Sel>
        </Field>
      </div>
      <Result
        result={result}
        error={error}
        headline={(x) => `${fmt(x.fla)} A FLA · ${x.sizeLabel} · ${x.ocpdAmps} A OCPD`}
      />
      <CalcToolbar calculatorId="motor-fla" inputs={inputs} summary={result ? `${fmt(result.value.fla)} A FLA` : ''} />
    </div>
  );
}

function fmt(n: number) {
  return Number(n.toFixed(2)).toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function TransformerCalc() {
  const shared = useSharedInputs();
  const [kva, setKva] = useState(sharedOr(shared, 'kva', '75'));
  const [phase, setPhase] = useState<'1' | '3'>(sharedOr(shared, 'phase', '3') as '1' | '3');
  const [primaryVolts, setPrimaryVolts] = useState(sharedOr(shared, 'primaryVolts', '480'));
  const [secondaryVolts, setSecondaryVolts] = useState(sharedOr(shared, 'secondaryVolts', '208'));
  const [protection, setProtection] = useState<'primary-only' | 'primary-and-secondary'>(
    sharedOr(shared, 'protection', 'primary-only') as 'primary-only' | 'primary-and-secondary',
  );
  const { result, error } = run(() =>
    transformerSizing({
      kva: num(kva),
      phase: phase === '1' ? 1 : 3,
      primaryVolts: num(primaryVolts),
      secondaryVolts: num(secondaryVolts),
      protection,
    }),
  );
  const inputs = { kva, phase, primaryVolts, secondaryVolts, protection };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="kVA"><Num value={kva} onChange={setKva} /></Field>
        <Field label="Phase">
          <Sel value={phase} onChange={(v) => setPhase(v as '1' | '3')}>
            <option value="1">Single-phase</option>
            <option value="3">Three-phase</option>
          </Sel>
        </Field>
        <Field label="Primary volts"><Num value={primaryVolts} onChange={setPrimaryVolts} /></Field>
        <Field label="Secondary volts"><Num value={secondaryVolts} onChange={setSecondaryVolts} /></Field>
        <Field label="Protection">
          <Sel value={protection} onChange={(v) => setProtection(v as typeof protection)}>
            <option value="primary-only">Primary only</option>
            <option value="primary-and-secondary">Primary and secondary</option>
          </Sel>
        </Field>
      </div>
      <Result
        result={result}
        error={error}
        headline={(x) =>
          `${fmt(x.primaryFla)} A primary · ${fmt(x.secondaryFla)} A secondary · ${x.primaryOcpd} A primary OCPD` +
          (x.secondaryOcpd ? ` · ${x.secondaryOcpd} A secondary OCPD` : '')
        }
      />
      <CalcToolbar calculatorId="transformer" inputs={inputs} summary={result ? `${fmt(result.value.primaryFla)} A primary` : ''} />
    </div>
  );
}

export function DwellingCalc() {
  const shared = useSharedInputs();
  const [sqft, setSqft] = useState(sharedOr(shared, 'sqft', '2000'));
  const [sa, setSa] = useState(sharedOr(shared, 'sa', '2'));
  const [laundry, setLaundry] = useState(sharedOr(shared, 'laundry', '1') !== '0');
  const [fixedVa, setFixedVa] = useState(sharedOr(shared, 'fixedVa', '0'));
  const [fixedCount, setFixedCount] = useState(sharedOr(shared, 'fixedCount', '0'));
  const [rangeVa, setRangeVa] = useState(sharedOr(shared, 'rangeVa', '12000'));
  const [dryerVa, setDryerVa] = useState(sharedOr(shared, 'dryerVa', '5000'));
  const [heatVa, setHeatVa] = useState(sharedOr(shared, 'heatVa', '0'));
  const [coolVa, setCoolVa] = useState(sharedOr(shared, 'coolVa', '5000'));
  const { result, error } = run(() =>
    dwellingServiceLoad({
      sqft: num(sqft),
      smallApplianceCircuits: num(sa),
      laundry,
      fixedApplianceVa: num(fixedVa),
      fixedApplianceCount: num(fixedCount),
      rangeVa: num(rangeVa),
      dryerVa: num(dryerVa),
      heatVa: num(heatVa),
      coolVa: num(coolVa),
    }),
  );
  const inputs = {
    sqft, sa, laundry: laundry ? '1' : '0', fixedVa, fixedCount, rangeVa, dryerVa, heatVa, coolVa,
  };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Floor area (ft²)"><Num value={sqft} onChange={setSqft} /></Field>
        <Field label="Small-appliance circuits"><Num value={sa} onChange={setSa} step="1" /></Field>
        <Field label="Fixed appliance VA"><Num value={fixedVa} onChange={setFixedVa} /></Field>
        <Field label="Fixed appliance count"><Num value={fixedCount} onChange={setFixedCount} step="1" /></Field>
        <Field label="Range nameplate VA"><Num value={rangeVa} onChange={setRangeVa} /></Field>
        <Field label="Dryer nameplate VA"><Num value={dryerVa} onChange={setDryerVa} /></Field>
        <Field label="Heating VA"><Num value={heatVa} onChange={setHeatVa} /></Field>
        <Field label="Cooling VA"><Num value={coolVa} onChange={setCoolVa} /></Field>
      </div>
      <label className="label cursor-pointer justify-start gap-3">
        <input type="checkbox" className="checkbox checkbox-primary" checked={laundry} onChange={(e) => setLaundry(e.target.checked)} />
        <span>Include laundry circuit (1500 VA)</span>
      </label>
      <Result
        result={result}
        error={error}
        headline={(x) => `${fmt(x.totalVa)} VA · ${fmt(x.amps)} A → ${x.serviceAmps} A service`}
      />
      <CalcToolbar calculatorId="dwelling-load" inputs={inputs} summary={result ? `${result.value.serviceAmps} A service` : ''} />
    </div>
  );
}

export function OffsetBendCalc() {
  const shared = useSharedInputs();
  const [angle, setAngle] = useState(sharedOr(shared, 'angle', '30'));
  const [depth, setDepth] = useState(sharedOr(shared, 'depth', '6'));
  const [firstMark, setFirstMark] = useState(sharedOr(shared, 'firstMark', '0'));
  const { result, error } = run(() =>
    conduitOffset({
      angle: Number(angle) as BendAngle,
      offsetDepth: num(depth),
      firstMark: num(firstMark),
    }),
  );
  const inputs = { angle, depth, firstMark };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Bend angle">
          <Sel value={angle} onChange={setAngle}>
            {BEND_ANGLES.map((a) => <option key={a} value={a}>{a}°</option>)}
          </Sel>
        </Field>
        <Field label="Offset depth (in)"><Num value={depth} onChange={setDepth} /></Field>
        <Field label="First mark (in from end)"><Num value={firstMark} onChange={setFirstMark} /></Field>
      </div>
      <Result
        result={result}
        error={error}
        headline={(x) =>
          `${fmt(x.distanceBetweenBends)} in between bends · shrink ${fmt(x.totalShrink)} in · marks ${fmt(x.firstMark)} / ${fmt(x.secondMark)}`
        }
      />
      <CalcToolbar calculatorId="conduit-offset" inputs={inputs} summary={result ? `${fmt(result.value.distanceBetweenBends)} in between bends` : ''} />
    </div>
  );
}

export function ParallelCalc() {
  const shared = useSharedInputs();
  const parallelSizes = CONDUCTORS.filter((c) => c.circularMils >= 105600);
  const [sizeId, setSizeId] = useState(sharedOr(shared, 'sizeId', '3/0'));
  const [sets, setSets] = useState(sharedOr(shared, 'sets', '2'));
  const [material, setMaterial] = useState<Material>(sharedOr(shared, 'material', 'copper') as Material);
  const [temp, setTemp] = useState<'60' | '75'>(sharedOr(shared, 'temp', '75') as '60' | '75');
  const [factor, setFactor] = useState(sharedOr(shared, 'factor', '1'));
  const [ocpd, setOcpd] = useState(sharedOr(shared, 'ocpd', '400'));
  const { result, error } = run(() =>
    parallelConductors({
      sizeId,
      sets: num(sets),
      material,
      terminationTemp: temp === '60' ? 60 : 75,
      adjustmentFactor: num(factor),
      ocpdAmps: num(ocpd),
    }),
  );
  const inputs = { sizeId, sets, material, temp, factor, ocpd };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Conductor size">
          <Sel value={sizeId} onChange={setSizeId}>
            {parallelSizes.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </Sel>
        </Field>
        <Field label="Sets per phase"><Num value={sets} onChange={setSets} step="1" /></Field>
        <Field label="Material">
          <Sel value={material} onChange={(v) => setMaterial(v as Material)}>
            <option value="copper">Copper</option>
            <option value="aluminum">Aluminum</option>
          </Sel>
        </Field>
        <Field label="Termination rating">
          <Sel value={temp} onChange={(v) => setTemp(v as '60' | '75')}>
            <option value="75">75 °C</option>
            <option value="60">60 °C</option>
          </Sel>
        </Field>
        <Field label="Adjustment factor" hint="1.00 = no derate"><Num value={factor} onChange={setFactor} /></Field>
        <Field label="OCPD (A)"><Num value={ocpd} onChange={setOcpd} /></Field>
      </div>
      <Result
        result={result}
        error={error}
        headline={(x) => (
          <span className={x.pass ? 'text-success' : 'text-error'}>
            {fmt(x.totalAmpacity)} A total — {x.pass ? '✓ PASS' : '✗ short of OCPD'} · EGC {x.egcSize}
          </span>
        )}
      />
      <CalcToolbar calculatorId="parallel-conductors" inputs={inputs} summary={result ? `${fmt(result.value.totalAmpacity)} A` : ''} />
    </div>
  );
}
