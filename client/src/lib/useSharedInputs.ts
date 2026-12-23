import { useSearchParams } from 'react-router-dom';

/** Read calculator inputs from the current hash query string. */
export function useSharedInputs(): Record<string, string> {
  const [params] = useSearchParams();
  const out: Record<string, string> = {};
  for (const [key, value] of params.entries()) out[key] = value;
  return out;
}

export function sharedOr(shared: Record<string, string>, key: string, fallback: string): string {
  return shared[key] ?? fallback;
}
