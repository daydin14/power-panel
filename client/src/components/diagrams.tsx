import { useState, type KeyboardEvent, type ReactNode } from 'react';

function activateOnKey(e: KeyboardEvent, onToggle: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onToggle();
  }
}

/**
 * Hand-built interactive SVG wiring diagrams for Junction.
 * Conductor colors follow US practice (black hot, white neutral, red/blue
 * travelers or switched legs, green/bare ground). Black and white wires get
 * a contrasting casing stroke so they stay visible in dark and light themes.
 * Energized conductors glow and animate dashes to show current flow.
 */

const HOT = '#111827';
const NEUTRAL = '#f8fafc';
const RED = '#dc2626';
const BLUE = '#2563eb';
const GREEN = '#16a34a';
const ORANGE = '#ea580c';

function Wire({
  d,
  color,
  energized = false,
  width = 4,
  dashed = false,
}: {
  d: string;
  color: string;
  energized?: boolean;
  width?: number;
  dashed?: boolean;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="currentColor" strokeOpacity={0.45} strokeWidth={width + 3} />
      <path
        d={d}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? '7 5' : undefined}
        className={energized ? 'wire-energized' : undefined}
        style={energized ? { filter: 'drop-shadow(0 0 4px rgba(250, 204, 21, 0.9))' } : undefined}
      />
    </g>
  );
}

function Label({ x, y, children, anchor = 'middle', size = 12, bold = false }: {
  x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; size?: number; bold?: boolean;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size + 1.5} fontWeight={bold ? 700 : 400} fill="currentColor">
      {children}
    </text>
  );
}

function DeviceBox({ x, y, w, h, title }: { x: number; y: number; w: number; h: number; title?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--color-base-200)" stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="5 4" />
      {title && <Label x={x + w / 2} y={y - 8} size={12} bold>{title}</Label>}
    </g>
  );
}

function Lamp({ x, y, on, label = 'Light' }: { x: number; y: number; on: boolean; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={26} fill={on ? '#facc15' : 'var(--color-base-300)'} stroke="currentColor" strokeOpacity={0.6} strokeWidth={2}
        style={on ? { filter: 'drop-shadow(0 0 14px rgba(250, 204, 21, 0.95))' } : undefined} />
      <path d={`M ${x - 14} ${y - 14} L ${x + 14} ${y + 14} M ${x + 14} ${y - 14} L ${x - 14} ${y + 14}`} stroke="currentColor" strokeOpacity={0.55} strokeWidth={2} />
      <Label x={x - 44} y={y + 50} bold>{label} {on ? 'ON' : 'off'}</Label>
    </g>
  );
}

function Source({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 42} y={y - 52} width={84} height={104} rx={8} fill="var(--color-base-200)" stroke="currentColor" strokeOpacity={0.6} strokeWidth={2} />
      <Label x={x} y={y - 30} bold size={12}>PANEL</Label>
      <Label x={x} y={y - 12} size={11}>120 V</Label>
      <circle cx={x + 42} cy={y + 6} r={4} fill={HOT} stroke="currentColor" />
      <circle cx={x + 42} cy={y + 34} r={4} fill={NEUTRAL} stroke="currentColor" />
      <Label x={x + 30} y={y + 10} anchor="end" size={11}>hot</Label>
      <Label x={x + 30} y={y + 38} anchor="end" size={11}>neutral</Label>
    </g>
  );
}

/** Toggle switch symbol: blade pivots between two contacts. */
function SwitchBlade({ x, y, up, label, onToggle }: {
  x: number; y: number; up: boolean; label: string; onToggle: () => void;
}) {
  return (
    <g
      onClick={onToggle}
      onKeyDown={(e) => activateOnKey(e, onToggle)}
      tabIndex={0}
      className="cursor-pointer outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      role="button"
      aria-label={`Toggle ${label}, currently ${up ? 'up' : 'down'}`}
    >
      <circle cx={x} cy={y} r={34} fill="transparent" />
      <circle cx={x - 26} cy={y} r={5} fill="currentColor" />
      <circle cx={x + 26} cy={y - 18} r={5} fill="currentColor" />
      <circle cx={x + 26} cy={y + 18} r={5} fill="currentColor" />
      <line x1={x - 26} y1={y} x2={x + 26} y2={up ? y - 18 : y + 18} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
      <Label x={x} y={y + 52} bold size={12}>{label}</Label>
      <Label x={x} y={y + 68} size={11}>{up ? '▲ up' : '▼ down'} — tap</Label>
    </g>
  );
}

function Controls({ children }: { children: ReactNode }) {
  return <div className="mt-2 flex flex-wrap justify-center gap-2">{children}</div>;
}

function ToggleButton({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={`btn btn-sm rounded-full ${on ? 'btn-primary' : 'btn-outline'}`}>
      {children}
    </button>
  );
}

function DiagramFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <figure className="bg-base-100 border-base-300 rounded-2xl border p-3 sm:p-4" aria-label={label}>
      <svg viewBox="0 0 640 360" className="h-auto w-full" role="img" aria-label={label}>
        {children}
      </svg>
    </figure>
  );
}

/* ------------------------------------------------------------------ */

export function SinglePoleDiagram() {
  const [on, setOn] = useState(true);
  return (
    <div>
      <DiagramFrame label="Single-pole switch diagram">
        <Source x={80} y={170} />
        <DeviceBox x={250} y={110} w={140} h={150} title="Switch box" />
        <Wire d="M122 176 H294" color={HOT} energized />
        <Wire d="M122 204 H540 V150" color={NEUTRAL} energized={on} />
        <SwitchBlade x={320} y={176} up={on} label="Single-pole switch" onToggle={() => setOn(!on)} />
        <Wire d={`M346 ${on ? 158 : 194} H470 V144`} color={RED} energized={on} />
        <Label x={430} y={140} size={11}>switched leg (red here)</Label>
        <Lamp x={540} y={120} on={on} />
        <Label x={320} y={330} size={12}>The switch interrupts the HOT only. Neutral runs straight to the light.</Label>
      </DiagramFrame>
      <Controls>
        <ToggleButton on={on} onClick={() => setOn(!on)}>Switch {on ? 'ON' : 'OFF'}</ToggleButton>
      </Controls>
    </div>
  );
}

export function ThreeWayDiagram() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(true);
  const on = a === b;
  return (
    <div>
      <DiagramFrame label="Three-way switches diagram">
        <Source x={70} y={170} />
        <Wire d="M112 176 H150" color={HOT} energized />
        <Wire d="M112 204 H560 V150" color={NEUTRAL} energized={on} />
        <SwitchBlade x={190} y={176} up={a} label="3-way A (bottom of stairs)" onToggle={() => setA(!a)} />
        <SwitchBlade x={450} y={176} up={b} label="3-way B (top of stairs)" onToggle={() => setB(!b)} />
        <Wire d="M216 158 H424" color={RED} energized={on && a} />
        <Wire d="M216 194 H424" color={BLUE} energized={on && !a} />
        <Label x={320} y={146} size={11}>traveler 1 (red)</Label>
        <Label x={320} y={226} size={11}>traveler 2 (blue here)</Label>
        <Wire d="M424 176 H476" color={HOT} energized={on} />
        <Wire d="M476 176 H560 V146" color={RED} energized={on} />
        <Lamp x={560} y={120} on={on} />
        <Label x={320} y={330} size={12}>Light is on when both switches point at the SAME traveler. Flip either one to change it.</Label>
      </DiagramFrame>
      <Controls>
        <ToggleButton on={a} onClick={() => setA(!a)}>Switch A {a ? '▲' : '▼'}</ToggleButton>
        <ToggleButton on={b} onClick={() => setB(!b)}>Switch B {b ? '▲' : '▼'}</ToggleButton>
      </Controls>
    </div>
  );
}

export function FourWayDiagram() {
  const [a, setA] = useState(true);
  const [mid, setMid] = useState(false); // false = straight through, true = crossed
  const [b, setB] = useState(true);
  // Traveler energized leaving A: top if a. 4-way crosses or not. B picks top if b.
  const topAfterMid = mid ? !a : a;
  const on = topAfterMid === b;
  return (
    <div>
      <DiagramFrame label="Four-way switch diagram">
        <Source x={60} y={180} />
        <Wire d="M102 186 H128" color={HOT} energized />
        <Wire d="M102 214 H580 V160" color={NEUTRAL} energized={on} />
        <SwitchBlade x={165} y={186} up={a} label="3-way A" onToggle={() => setA(!a)} />
        <SwitchBlade x={475} y={186} up={b} label="3-way B" onToggle={() => setB(!b)} />
        {/* travelers A -> 4-way */}
        <Wire d="M191 168 H285" color={RED} energized={a} />
        <Wire d="M191 204 H285" color={BLUE} energized={!a} />
        {/* 4-way body */}
        <g
          onClick={() => setMid(!mid)}
          onKeyDown={(e) => activateOnKey(e, () => setMid(!mid))}
          tabIndex={0}
          className="cursor-pointer outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          role="button"
          aria-label={`Toggle 4-way switch, currently ${mid ? 'crossed' : 'straight'}`}
        >
          <rect x={285} y={140} width={70} height={92} rx={10} fill="var(--color-base-200)" stroke="currentColor" strokeOpacity={0.6} strokeWidth={2} />
          {mid ? (
            <>
              <Wire d="M285 168 L355 204" color={RED} energized={a} />
              <Wire d="M285 204 L355 168" color={BLUE} energized={!a} />
            </>
          ) : (
            <>
              <Wire d="M285 168 H355" color={RED} energized={a} />
              <Wire d="M285 204 H355" color={BLUE} energized={!a} />
            </>
          )}
          <Label x={320} y={256} bold size={12}>4-way</Label>
          <Label x={320} y={272} size={11}>{mid ? 'crossed ✕' : 'straight ='} — tap</Label>
        </g>
        {/* travelers 4-way -> B */}
        <Wire d="M355 168 H449" color={RED} energized={topAfterMid} />
        <Wire d="M355 204 H449" color={BLUE} energized={!topAfterMid} />
        <Wire d="M501 186 H580 V146" color={RED} energized={on} />
        <Lamp x={580} y={120} on={on} />
        <Label x={320} y={330} size={12}>The 4-way either passes the travelers straight through or crosses them. Any switch flips the light.</Label>
      </DiagramFrame>
      <Controls>
        <ToggleButton on={a} onClick={() => setA(!a)}>3-way A {a ? '▲' : '▼'}</ToggleButton>
        <ToggleButton on={mid} onClick={() => setMid(!mid)}>4-way {mid ? 'crossed' : 'straight'}</ToggleButton>
        <ToggleButton on={b} onClick={() => setB(!b)}>3-way B {b ? '▲' : '▼'}</ToggleButton>
      </Controls>
    </div>
  );
}

export function GfciDiagram() {
  const [tripped, setTripped] = useState(false);
  const [fault, setFault] = useState(false);
  const downstreamOn = !tripped;
  return (
    <div>
      <DiagramFrame label="GFCI line and load diagram">
        <Source x={70} y={170} />
        <Wire d="M112 176 H180" color={HOT} energized />
        <Wire d="M112 204 H180" color={NEUTRAL} energized={!tripped} />
        <Label x={146} y={160} size={11} bold>LINE</Label>
        <DeviceBox x={180} y={110} w={170} h={150} title="GFCI receptacle" />
        <rect x={225} y={140} width={80} height={70} rx={10} fill="var(--color-base-300)" stroke="currentColor" strokeOpacity={0.6} strokeWidth={2} />
        <circle cx={248} cy={162} r={5} fill="currentColor" />
        <circle cx={282} cy={162} r={5} fill="currentColor" />
        <rect x={243} y={182} width={44} height={14} rx={4} fill={tripped ? '#dc2626' : '#16a34a'} />
        <Label x={265} y={193} size={10} bold>{tripped ? 'TRIPPED' : 'RESET'}</Label>
        <Label x={265} y={228} size={11}>compares hot vs</Label>
        <Label x={265} y={244} size={11}>neutral current</Label>
        <Wire d="M350 176 H470" color={RED} energized={downstreamOn} />
        <Wire d="M350 204 H470" color={BLUE} energized={downstreamOn && !fault} />
        <Label x={410} y={160} size={11} bold>LOAD</Label>
        <DeviceBox x={470} y={110} w={140} h={150} title="Downstream receptacle" />
        <rect x={515} y={140} width={50} height={70} rx={10} fill="var(--color-base-300)" stroke="currentColor" strokeOpacity={0.6} strokeWidth={2} />
        <circle cx={530} cy={162} r={5} fill="currentColor" />
        <circle cx={550} cy={162} r={5} fill="currentColor" />
        <Label x={540} y={232} size={11} bold>{downstreamOn ? 'protected ✓ power on' : 'no power'}</Label>
        {fault && !tripped && <Label x={540} y={92} size={12} bold>⚡ ground fault!</Label>}
        <Label x={320} y={330} size={12}>LINE = power in. LOAD = protected power out to downstream devices. Swap them and protection is lost.</Label>
      </DiagramFrame>
      <Controls>
        <ToggleButton
          on={fault}
          onClick={() => {
            const next = !fault;
            setFault(next);
            if (next) setTripped(true);
          }}
        >
          Simulate ground fault
        </ToggleButton>
        <ToggleButton
          on={!tripped}
          onClick={() => {
            setTripped(false);
            setFault(false);
          }}
        >
          Press RESET
        </ToggleButton>
      </Controls>
    </div>
  );
}

export function ReceptaclePigtailDiagram() {
  const [pigtail, setPigtail] = useState(true);
  const [removed, setRemoved] = useState(false);
  const downstreamOn = pigtail || !removed;
  return (
    <div>
      <DiagramFrame label="Receptacle pigtail versus feed-through diagram">
        <Source x={70} y={170} />
        <Wire d="M112 176 H230" color={HOT} energized />
        <Wire d="M112 204 H230" color={NEUTRAL} energized />
        <DeviceBox x={230} y={105} w={180} h={165} title="Receptacle box" />
        {removed ? (
          <Label x={320} y={190} bold size={13}>device removed</Label>
        ) : (
          <g>
            <rect x={295} y={140} width={50} height={70} rx={10} fill="var(--color-base-300)" stroke="currentColor" strokeOpacity={0.6} strokeWidth={2} />
            <circle cx={310} cy={162} r={5} fill="currentColor" />
            <circle cx={330} cy={162} r={5} fill="currentColor" />
          </g>
        )}
        {pigtail ? (
          <>
            <Wire d="M230 176 H470" color={HOT} energized />
            <Wire d="M230 204 H470" color={NEUTRAL} energized />
            {!removed && <Wire d="M320 176 V140" color={HOT} energized />}
            {!removed && <Wire d="M320 204 V210" color={NEUTRAL} energized />}
            <circle cx={320} cy={176} r={6} fill={ORANGE} stroke="currentColor" />
            <circle cx={320} cy={204} r={6} fill={ORANGE} stroke="currentColor" />
            <Label x={320} y={128} size={11}>wire-nut splices + short pigtails</Label>
          </>
        ) : (
          <>
            {!removed && <Wire d="M230 176 H295 M345 176 H470" color={HOT} energized />}
            {!removed && <Wire d="M230 204 H295 M345 204 H470" color={NEUTRAL} energized />}
            <Label x={320} y={128} size={11}>feed-through the device screws</Label>
          </>
        )}
        <DeviceBox x={470} y={110} w={140} h={150} title="Next receptacle" />
        <rect x={515} y={140} width={50} height={70} rx={10} fill="var(--color-base-300)" stroke="currentColor" strokeOpacity={0.6} strokeWidth={2} />
        <Label x={540} y={232} size={11} bold>{downstreamOn ? 'power on ✓' : 'DEAD ✖'}</Label>
        <Label x={320} y={330} size={12}>
          {pigtail
            ? 'Pigtailed: the splice carries the circuit; the device is just a tap.'
            : 'Feed-through: the device itself is a link in the chain (and backstabs make it worse).'}
        </Label>
      </DiagramFrame>
      <Controls>
        <ToggleButton on={pigtail} onClick={() => setPigtail(true)}>Pigtail (recommended)</ToggleButton>
        <ToggleButton on={!pigtail} onClick={() => setPigtail(false)}>Feed-through</ToggleButton>
        <ToggleButton on={removed} onClick={() => setRemoved(!removed)}>
          {removed ? 'Reinstall device' : 'Remove device'}
        </ToggleButton>
      </Controls>
    </div>
  );
}

export function SubpanelDiagram() {
  const [bonded, setBonded] = useState(false); // bonding screw wrongly installed in subpanel
  return (
    <div>
      <DiagramFrame label="Subpanel four-wire feeder diagram">
        <DeviceBox x={40} y={70} w={150} h={220} title="Main panel (service)" />
        <Label x={115} y={110} size={11}>neutral + ground</Label>
        <Label x={115} y={126} size={11} bold>BONDED here ✓</Label>
        <rect x={70} y={150} width={90} height={16} rx={4} fill={NEUTRAL} stroke="currentColor" />
        <rect x={70} y={196} width={90} height={16} rx={4} fill={GREEN} stroke="currentColor" />
        <Wire d="M115 166 V196" color={GREEN} width={5} />
        <Label x={115} y={240} size={11}>main bonding jumper</Label>
        <Wire d="M190 120 H450" color={HOT} energized />
        <Wire d="M190 144 H450" color={RED} energized />
        <Wire d="M190 158 H450" color={NEUTRAL} energized />
        <Wire d="M190 204 H450" color={GREEN} energized={bonded} />
        <Label x={320} y={108} size={11}>hot L1 (black)</Label>
        <Label x={320} y={136} size={11}>hot L2 (red)</Label>
        <Label x={320} y={178} size={11}>neutral (white) — isolated bar</Label>
        <Label x={320} y={224} size={11}>equipment ground (green/bare)</Label>
        <DeviceBox x={450} y={70} w={160} h={220} title="Subpanel" />
        <rect x={475} y={150} width={110} height={16} rx={4} fill={NEUTRAL} stroke="currentColor" />
        <rect x={475} y={196} width={110} height={16} rx={4} fill={GREEN} stroke="currentColor" />
        <Label x={530} y={142} size={11}>neutral bar (isolated)</Label>
        <Label x={530} y={232} size={11}>ground bar (to enclosure)</Label>
        {bonded ? (
          <>
            <Wire d="M530 166 V196" color={RED} width={5} energized />
            <Label x={530} y={262} size={12} bold>✖ bonding screw in — neutral current on grounds!</Label>
          </>
        ) : (
          <Label x={530} y={262} size={12} bold>✓ no bond — separate bars</Label>
        )}
        <Label x={320} y={330} size={12}>4-wire feeder. Neutral and ground meet ONLY at the service — never again downstream.</Label>
      </DiagramFrame>
      <Controls>
        <ToggleButton on={!bonded} onClick={() => setBonded(false)}>Correct: isolated neutral</ToggleButton>
        <ToggleButton on={bonded} onClick={() => setBonded(true)}>Wrong: bonding screw installed</ToggleButton>
      </Controls>
    </div>
  );
}

export function CeilingFanDiagram() {
  const [fanOn, setFanOn] = useState(true);
  const [lightOn, setLightOn] = useState(true);
  return (
    <div>
      <DiagramFrame label="Ceiling fan and light combo diagram">
        <Source x={70} y={190} />
        <Wire d="M112 196 H190" color={HOT} energized />
        <Wire d="M112 224 H520 V170" color={NEUTRAL} energized={fanOn || lightOn} />
        <DeviceBox x={190} y={130} w={150} h={150} title="Wall switch box" />
        <SwitchBlade x={265} y={196} up={fanOn} label="Fan switch" onToggle={() => setFanOn(!fanOn)} />
        <Wire d="M291 178 H470 V120" color={HOT} energized={fanOn} />
        <Label x={390} y={166} size={11}>black → fan motor</Label>
        <Wire d="M230 196 V160 H470 V196" color={BLUE} energized={lightOn} />
        <Label x={390} y={150} size={11}>blue → light kit (always-hot feed here)</Label>
        <DeviceBox x={470} y={70} w={140} h={190} title="Ceiling box (fan-rated)" />
        <g>
          <ellipse cx={540} cy={105} rx={52} ry={12} fill="var(--color-base-300)" stroke="currentColor" strokeOpacity={0.6} />
          <circle cx={540} cy={105} r={12} fill="var(--color-base-200)" stroke="currentColor" strokeOpacity={0.6} />
          <Label x={540} y={88} size={11} bold>fan {fanOn ? 'spinning' : 'off'}</Label>
        </g>
        <Lamp x={540} y={205} on={lightOn} label="Light kit" />
        <Label x={320} y={330} size={12}>Fan and light are separate loads: black for the motor, blue for the light, white shared neutral.</Label>
      </DiagramFrame>
      <Controls>
        <ToggleButton on={fanOn} onClick={() => setFanOn(!fanOn)}>Fan {fanOn ? 'ON' : 'OFF'}</ToggleButton>
        <ToggleButton on={lightOn} onClick={() => setLightOn(!lightOn)}>Light {lightOn ? 'ON' : 'OFF'}</ToggleButton>
      </Controls>
    </div>
  );
}

export const DIAGRAM_COMPONENTS: Record<string, () => ReactNode> = {
  'single-pole-switch': SinglePoleDiagram,
  'three-way-switches': ThreeWayDiagram,
  'four-way-switch': FourWayDiagram,
  'gfci-line-load': GfciDiagram,
  'receptacle-pigtail': ReceptaclePigtailDiagram,
  'subpanel-feeder': SubpanelDiagram,
  'ceiling-fan-light': CeilingFanDiagram,
};
