/** Encode/decode calculator inputs in a hash-route query string. */

export function encodeCalcQuery(inputs: Record<string, string>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(inputs)) {
    if (value !== '') params.set(key, value);
  }
  return params.toString();
}

export function decodeCalcQuery(search: string): Record<string, string> {
  const raw = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(raw);
  const out: Record<string, string> = {};
  for (const [key, value] of params.entries()) out[key] = value;
  return out;
}

export function calcSharePath(calculatorId: string, inputs: Record<string, string>): string {
  const q = encodeCalcQuery(inputs);
  return q ? `/load-calc/${calculatorId}?${q}` : `/load-calc/${calculatorId}`;
}
