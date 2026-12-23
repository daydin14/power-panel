import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CalcToolbar } from '../components/CalcToolbar';
import { Disclaimer } from '../components/Logo';
import { CALCULATORS, calculatorById } from '../content/calculators';
import {
  DwellingCalc,
  MotorCalc,
  OffsetBendCalc,
  ParallelCalc,
  TransformerCalc,
} from './AdvancedCalcs';
import { sharedOr, useSharedInputs } from '../lib/useSharedInputs';
import {
  COMMON_BOXES,
  CONDUCTORS,
  CONDUIT_AREAS,
  CONDUIT_LABELS,
  type ConduitType,
  type Material,
} from '../content/tables';
import {
  boxFill,
  conduitFill,
  largestBoxFillSizeId,
  ohmsLaw,
  voltageDrop,
  wireSizing,
  type CalcResult,
} from '../lib/calc/calculators';
import { useAppStore } from '../stores/appStore';

/* ---------------- shared UI kit ---------------- */

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="form-control w-full">
      <span className="label-text mb-1 font-semibold">{label}</span>
      {children}
      {hint && <span className="text-base-content/50 mt-1 text-xs">{hint}</span>}
    </label>
  );
}

function Num({
  value,
  onChange,
  placeholder,
  step = 'any',
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  step?: string;
}) {
  return (
    <input
      type="number"
      inputMode="decimal"
      min="0"
      step={step}
      className="input input-bordered w-full"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function Sel({
  value,
  onChange,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  children: ReactNode;
}) {
  return (
    <select
      className="select select-bordered w-full"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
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
        <h3 className="mb-1.5 text-sm font-bold tracking-wide uppercase opacity-60">
          Worked solution
        </h3>
        <ol className="list-inside list-decimal space-y-1 text-sm leading-relaxed">
          {result.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function useCalc<T>(fn: () => CalcResult<T> | null, deps: unknown[]) {
  return useMemo(() => {
    try {
      return { result: fn(), error: null as string | null };
    } catch (err) {
      return {
        result: null,
        error: err instanceof Error ? err.message : 'Check your inputs.',
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

const num = (s: string) => (s.trim() === '' ? undefined : Number(s));

/* ---------------- individual calculators ---------------- */

function OhmsCalc() {
  const shared = useSharedInputs();
  const [v, setV] = useState(sharedOr(shared, 'v', '120'));
  const [i, setI] = useState(sharedOr(shared, 'i', ''));
  const [r, setR] = useState(sharedOr(shared, 'r', ''));
  const [p, setP] = useState(sharedOr(shared, 'p', '1500'));
  const { result, error } = useCalc(
    () => ohmsLaw({ volts: num(v), amps: num(i), ohms: num(r), watts: num(p) }),
    [v, i, r, p],
  );
  const filled = [v, i, r, p].filter((x) => x.trim() !== '').length;
  return (
    <div className="space-y-4">
      <p className="text-base-content/70">
        Fill in <strong>exactly two</strong> boxes; the other two are calculated.
        {filled !== 2 && (
          <span className="text-warning"> ({filled} filled right now)</span>
        )}
      </p>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Volts (V)"><Num value={v} onChange={setV} placeholder="120" /></Field>
        <Field label="Amps (A)"><Num value={i} onChange={setI} placeholder="12.5" /></Field>
        <Field label="Ohms (Ω)"><Num value={r} onChange={setR} placeholder="9.6" /></Field>
        <Field label="Watts (W)"><Num value={p} onChange={setP} placeholder="1500" /></Field>
      </div>
      <Result
        result={result}
        error={filled === 2 ? error : null}
        headline={(x) =>
          `${x.volts.toFixed(2)} V · ${x.amps.toFixed(2)} A · ${x.ohms.toFixed(2)} Ω · ${x.watts.toFixed(1)} W`
        }
      />
      <CalcToolbar calculatorId="ohms-law" inputs={{ v, i, r, p }} summary={result ? `${result.value.volts.toFixed(1)} V` : ''} />
    </div>
  );
}

function VoltageDropCalc() {
  const shared = useSharedInputs();
  const [material, setMaterial] = useState<Material>(sharedOr(shared, 'material', 'copper') as Material);
  const [sizeId, setSizeId] = useState(sharedOr(shared, 'sizeId', '12'));
  const [length, setLength] = useState(sharedOr(shared, 'length', '100'));
  const [amps, setAmps] = useState(sharedOr(shared, 'amps', '20'));
  const [volts, setVolts] = useState(sharedOr(shared, 'volts', '120'));
  const [phase, setPhase] = useState<'1' | '3'>(sharedOr(shared, 'phase', '1') as '1' | '3');
  const { result, error } = useCalc(() => {
    if (!num(length) || !num(amps) || !num(volts)) return null;
    return voltageDrop({
      material, sizeId, lengthFt: num(length)!, amps: num(amps)!,
      volts: num(volts)!, phase: phase === '1' ? 1 : 3,
    });
  }, [material, sizeId, length, amps, volts, phase]);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Material">
          <Sel value={material} onChange={(x) => setMaterial(x as Material)}>
            <option value="copper">Copper</option>
            <option value="aluminum">Aluminum</option>
          </Sel>
        </Field>
        <Field label="Wire size">
          <Sel value={sizeId} onChange={setSizeId}>
            {CONDUCTORS.filter((c) => c.ampacity[material][75] !== undefined).map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </Sel>
        </Field>
        <Field label="One-way length (ft)" hint="Panel to load, not round trip">
          <Num value={length} onChange={setLength} />
        </Field>
        <Field label="Load (amps)" hint="Actual load, not breaker size">
          <Num value={amps} onChange={setAmps} />
        </Field>
        <Field label="System voltage">
          <Sel value={volts} onChange={setVolts}>
            {[120, 208, 240, 277, 480].map((x) => (
              <option key={x} value={x}>{x} V</option>
            ))}
          </Sel>
        </Field>
        <Field label="Phase">
          <Sel value={phase} onChange={(x) => setPhase(x as '1' | '3')}>
            <option value="1">Single-phase</option>
            <option value="3">Three-phase</option>
          </Sel>
        </Field>
      </div>
      <Result
        result={result}
        error={error}
        headline={(x) => (
          <span className={x.within3 ? 'text-success' : x.within5 ? 'text-warning' : 'text-error'}>
            {x.dropVolts.toFixed(2)} V drop ({x.dropPercent.toFixed(2)}%) → {x.endVolts.toFixed(1)} V at load
          </span>
        )}
      />
      <CalcToolbar
        calculatorId="voltage-drop"
        inputs={{ material, sizeId, length, amps, volts, phase }}
        summary={result ? `${result.value.dropPercent.toFixed(2)}% drop` : ''}
      />
    </div>
  );
}

interface ConductorRow { sizeId: string; count: string }

function parseRows(raw: string | undefined, fallback: ConductorRow[]): ConductorRow[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as ConductorRow[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function ConduitFillCalc() {
  const shared = useSharedInputs();
  const [type, setType] = useState<ConduitType>(sharedOr(shared, 'type', 'EMT') as ConduitType);
  const [size, setSize] = useState(sharedOr(shared, 'size', '1/2"'));
  const [rows, setRows] = useState<ConductorRow[]>(parseRows(shared.rows, [{ sizeId: '12', count: '9' }]));
  const { result, error } = useCalc(
    () =>
      conduitFill({
        conduitType: type,
        conduitSize: size,
        conductors: rows.map((r) => ({ sizeId: r.sizeId, count: num(r.count) ?? 0 })),
      }),
    [type, size, rows],
  );
  const update = (idx: number, patch: Partial<ConductorRow>) =>
    setRows(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Conduit type">
          <Sel value={type} onChange={(x) => setType(x as ConduitType)}>
            {(Object.keys(CONDUIT_LABELS) as ConduitType[]).map((t) => (
              <option key={t} value={t}>{CONDUIT_LABELS[t]}</option>
            ))}
          </Sel>
        </Field>
        <Field label="Conduit size">
          <Sel value={size} onChange={setSize}>
            {CONDUIT_AREAS[type].map((c) => (
              <option key={c.size} value={c.size}>{c.size}</option>
            ))}
          </Sel>
        </Field>
      </div>
      <div className="space-y-2">
        <span className="font-semibold">Conductors (THHN/THWN-2)</span>
        {rows.map((row, idx) => (
          <div key={idx} className="flex items-end gap-2">
            <div className="flex-1">
              <Sel value={row.sizeId} onChange={(x) => update(idx, { sizeId: x })}>
                {CONDUCTORS.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </Sel>
            </div>
            <div className="w-24">
              <Num value={row.count} onChange={(x) => update(idx, { count: x })} step="1" />
            </div>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setRows(rows.filter((_, i) => i !== idx))}
              disabled={rows.length === 1}
              aria-label="Remove conductor row"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          className="btn btn-outline btn-sm"
          onClick={() => setRows([...rows, { sizeId: '12', count: '1' }])}
        >
          + Add size
        </button>
      </div>
      <Result
        result={result}
        error={error}
        headline={(x) => (
          <span className={x.pass ? 'text-success' : 'text-error'}>
            {x.fillPercent.toFixed(1)}% full — {x.pass ? '✓ PASS' : `✗ over the ${x.allowedPercent}% limit`}
          </span>
        )}
      />
      <CalcToolbar
        calculatorId="conduit-fill"
        inputs={{ type, size, rows: JSON.stringify(rows) }}
        summary={result ? `${result.value.fillPercent.toFixed(1)}% fill` : ''}
      />
    </div>
  );
}

function BoxFillCalc() {
  const shared = useSharedInputs();
  const [rows, setRows] = useState<ConductorRow[]>(parseRows(shared.rows, [{ sizeId: '12', count: '4' }]));
  const [grounds, setGrounds] = useState(sharedOr(shared, 'grounds', '2'));
  const [groundSizeId, setGroundSizeId] = useState(sharedOr(shared, 'groundSizeId', '12'));
  const [devices, setDevices] = useState(sharedOr(shared, 'devices', '1'));
  const [deviceSizeId, setDeviceSizeId] = useState(sharedOr(shared, 'deviceSizeId', '12'));
  const [clamps, setClamps] = useState(sharedOr(shared, 'clamps', '1') !== '0');
  const [supports, setSupports] = useState(sharedOr(shared, 'supports', '0'));
  const [boxVolume, setBoxVolume] = useState(sharedOr(shared, 'boxVolume', '14'));
  const conductors = rows.map((r) => ({ sizeId: r.sizeId, count: num(r.count) ?? 0 }));
  const largestId = largestBoxFillSizeId(conductors);
  const { result, error } = useCalc(
    () =>
      boxFill({
        conductors,
        groundCount: num(grounds) ?? 0,
        groundSizeId,
        deviceCount: num(devices) ?? 0,
        deviceSizeId,
        internalClamps: clamps,
        fixtureSupports: num(supports) ?? 0,
        boxVolume: num(boxVolume) ?? 0,
      }),
    [rows, grounds, groundSizeId, devices, deviceSizeId, clamps, supports, boxVolume],
  );
  const update = (idx: number, patch: Partial<ConductorRow>) =>
    setRows(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  const boxFillSizes = CONDUCTORS.filter((c) => c.boxFillAllowance);
  return (
    <div className="space-y-4">
      <p className="text-base-content/70 text-sm">
        Count conductors <em>entering</em> the box (pigtails don&apos;t count).
        Add a row for each wire size. Example pre-filled: two 12/2 cables + a
        receptacle in a 14 in³ box.
      </p>
      <div className="space-y-2">
        <span className="font-semibold">Conductors entering</span>
        {rows.map((row, idx) => (
          <div key={idx} className="flex items-end gap-2">
            <div className="flex-1">
              <Sel value={row.sizeId} onChange={(x) => update(idx, { sizeId: x })}>
                {boxFillSizes.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </Sel>
            </div>
            <div className="w-24">
              <Num value={row.count} onChange={(x) => update(idx, { count: x })} step="1" />
            </div>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setRows(rows.filter((_, i) => i !== idx))}
              disabled={rows.length === 1}
              aria-label="Remove conductor row"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          className="btn btn-outline btn-sm"
          onClick={() => setRows([...rows, { sizeId: largestId, count: '1' }])}
        >
          + Add size
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Ground wires entering">
          <Num value={grounds} onChange={setGrounds} step="1" />
        </Field>
        <Field label="Largest ground size" hint="Allowance is based on the largest EGC">
          <Sel value={groundSizeId} onChange={setGroundSizeId}>
            {boxFillSizes.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </Sel>
        </Field>
        <Field label="Devices (yokes)">
          <Num value={devices} onChange={setDevices} step="1" />
        </Field>
        <Field label="Device conductor size" hint="Largest conductor connected to a device">
          <Sel value={deviceSizeId} onChange={setDeviceSizeId}>
            {boxFillSizes.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </Sel>
        </Field>
        <Field label="Fixture studs/hickeys">
          <Num value={supports} onChange={setSupports} step="1" />
        </Field>
        <Field label="Box volume (in³)">
          <Sel value={boxVolume} onChange={setBoxVolume}>
            {COMMON_BOXES.map((b) => (
              <option key={b.label} value={b.volume}>
                {b.label} — {b.volume} in³
              </option>
            ))}
          </Sel>
        </Field>
      </div>
      <label className="label cursor-pointer justify-start gap-3">
        <input
          type="checkbox"
          className="checkbox checkbox-primary"
          checked={clamps}
          onChange={(e) => setClamps(e.target.checked)}
        />
        <span>Internal cable clamps in the box</span>
      </label>
      <Result
        result={result}
        error={error}
        headline={(x) => (
          <span className={x.pass ? 'text-success' : 'text-error'}>
            Needs {x.requiredVolume.toFixed(2)} in³ of {x.boxVolume} in³ — {x.pass ? '✓ PASS' : '✗ OVERFILLED'}
          </span>
        )}
      />
      <CalcToolbar
        calculatorId="box-fill"
        inputs={{
          rows: JSON.stringify(rows),
          grounds, groundSizeId, devices, deviceSizeId, supports, boxVolume,
          clamps: clamps ? '1' : '0',
        }}
        summary={result ? `${result.value.requiredVolume.toFixed(2)} in³` : ''}
      />
    </div>
  );
}

function WireSizingCalc() {
  const shared = useSharedInputs();
  const [amps, setAmps] = useState(sharedOr(shared, 'amps', '40'));
  const [continuous, setContinuous] = useState(sharedOr(shared, 'continuous', '1') !== '0');
  const [material, setMaterial] = useState<Material>(sharedOr(shared, 'material', 'copper') as Material);
  const [temp, setTemp] = useState<'60' | '75'>(sharedOr(shared, 'temp', '75') as '60' | '75');
  const { result, error } = useCalc(() => {
    if (!num(amps)) return null;
    return wireSizing({
      loadAmps: num(amps)!,
      continuous,
      material,
      terminationTemp: temp === '60' ? 60 : 75,
    });
  }, [amps, continuous, material, temp]);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Load (amps)">
          <Num value={amps} onChange={setAmps} />
        </Field>
        <Field label="Material">
          <Sel value={material} onChange={(x) => setMaterial(x as Material)}>
            <option value="copper">Copper</option>
            <option value="aluminum">Aluminum</option>
          </Sel>
        </Field>
        <Field label="Termination rating" hint="Most modern breakers/devices: 75 °C">
          <Sel value={temp} onChange={(x) => setTemp(x as '60' | '75')}>
            <option value="75">75 °C</option>
            <option value="60">60 °C (older/small gear)</option>
          </Sel>
        </Field>
        <div className="flex items-end pb-1">
          <label className="label cursor-pointer justify-start gap-3">
            <input
              type="checkbox"
              className="checkbox checkbox-primary"
              checked={continuous}
              onChange={(e) => setContinuous(e.target.checked)}
            />
            <span>Continuous load (3+ hrs)</span>
          </label>
        </div>
      </div>
      <Result
        result={result}
        error={error}
        headline={(x) => (
          <span>
            {x.sizeLabel} {material} · {x.breakerAmps} A breaker
            <span className="text-base-content/60 block text-sm font-normal">
              Design load {x.designAmps.toFixed(1)} A · conductor ampacity {x.ampacity} A
            </span>
          </span>
        )}
      />
      <CalcToolbar
        calculatorId="wire-sizing"
        inputs={{ amps, continuous: continuous ? '1' : '0', material, temp }}
        summary={result ? `${result.value.sizeLabel} / ${result.value.breakerAmps} A` : ''}
      />
    </div>
  );
}

const CALC_COMPONENTS: Record<string, () => ReactNode> = {
  'ohms-law': OhmsCalc,
  'voltage-drop': VoltageDropCalc,
  'conduit-fill': ConduitFillCalc,
  'box-fill': BoxFillCalc,
  'wire-sizing': WireSizingCalc,
  'motor-fla': MotorCalc,
  transformer: TransformerCalc,
  'dwelling-load': DwellingCalc,
  'conduit-offset': OffsetBendCalc,
  'parallel-conductors': ParallelCalc,
};

/* ---------------- list + page ---------------- */

export function LoadCalcList() {
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-3xl font-black">🧮 Load Calc</h1>
        <p className="text-base-content/70 mt-1">
          Field calculators that show their work — every formula unit-tested
          against known values.
        </p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {CALCULATORS.map((c) => (
          <Link
            key={c.id}
            to={`/load-calc/${c.id}`}
            className="card bg-base-200 border-base-300 lift-card border"
          >
            <div className="card-body p-5">
              <h2 className="card-title text-base">{c.title}</h2>
              <p className="text-base-content/70 text-sm">{c.summary}</p>
              {c.necRefs.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {c.necRefs.map((r) => (
                    <span key={r} className="badge badge-ghost badge-sm">{r}</span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
      <Disclaimer compact />
    </div>
  );
}

export function CalculatorPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const meta = id ? calculatorById(id) : undefined;
  const addRecent = useAppStore((s) => s.addRecent);

  useEffect(() => {
    if (meta) {
      addRecent({
        kind: 'calculator',
        id: meta.id,
        title: meta.title,
        path: `/load-calc/${meta.id}`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meta?.id]);

  if (!meta) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">Calculator not found</h1>
        <Link to="/load-calc" className="btn btn-primary btn-sm">
          ← Back to Load Calc
        </Link>
      </div>
    );
  }
  const Component = CALC_COMPONENTS[meta.id];

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Load Calc', to: '/load-calc' },
          { label: meta.title },
        ]}
      />
      <header className="space-y-1">
        <h1 className="text-3xl font-black tracking-tight">{meta.title}</h1>
        <p className="text-base-content/70">{meta.summary}</p>
        {meta.necRefs.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {meta.necRefs.map((r) => (
              <span key={r} className="badge badge-outline badge-sm">{r}</span>
            ))}
            <span className="badge badge-ghost badge-sm">NEC 2023 values</span>
          </div>
        )}
      </header>
      <Component key={params.toString()} />
      <Disclaimer compact />
    </div>
  );
}
