/** DP² logo mark — text-based so it inherits theme colors. */
export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const text = size === 'lg' ? 'text-5xl' : size === 'sm' ? 'text-lg' : 'text-2xl';
  return (
    <span
      className={`inline-flex items-baseline font-black tracking-tight ${text}`}
      aria-label="Dave's Power Panel"
    >
      <span className="text-base-content">DP</span>
      <sup className="text-base-content" style={{ fontSize: '0.55em' }}>
        2
      </sup>
    </span>
  );
}

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <p className={`text-base-content/60 ${compact ? 'text-xs' : 'text-sm'}`}>
      ⚠️ Educational reference only — plain-English summaries, NEC 2023
      references. Verify against the code edition adopted in your area and
      your local AHJ before doing work. De-energize and test before touching
      conductors.
    </p>
  );
}
