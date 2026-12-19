import { useEffect, useState } from 'react';
import type { ReviewLevel } from './reviewLevels';

/** Shown on the site. Must match the Stripe price (STRIPE_PRICE_ID) and PASS_EXPIRES. */
export const PASS = {
  name: 'AP Physics Exam Pass',
  price: '$35',
  accessUntil: 'August 31, 2027',
  refundDays: 7,
};

export interface PassStatus {
  active: boolean;
  email: string | null;
  expiresAt: string | null;
  salesOpen: boolean;
  /** True while the pass is labelled as a beta (server env PASS_BETA). */
  beta?: boolean;
}

/** Pass status from the server. `null` while loading or if the API can't be reached. */
export function usePassStatus(): PassStatus | null | 'error' {
  const [status, setStatus] = useState<PassStatus | null | 'error'>(null);
  useEffect(() => {
    let live = true;
    fetch('/api/pass/status', { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((s: PassStatus) => live && setStatus(s))
      .catch(() => live && setStatus('error'));
    return () => {
      live = false;
    };
  }, []);
  return status;
}

/** Per course, how many live questions were checked at each review level. */
export type LevelCounts = Partial<Record<ReviewLevel | 'unlabelled', number>>;

export interface PassCatalog {
  /** Questions per `${course}/${unit}`. */
  counts: Record<string, number>;
  levels: Record<string, LevelCounts>;
}

/** Live question counts from the server (empty if it can't be reached). */
export function usePassCatalog(): PassCatalog | null {
  const [catalog, setCatalog] = useState<PassCatalog | null>(null);
  useEffect(() => {
    fetch('/api/pass/catalog')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: Partial<PassCatalog>) => setCatalog({ counts: d.counts ?? {}, levels: d.levels ?? {} }))
      .catch(() => setCatalog({ counts: {}, levels: {} }));
  }, []);
  return catalog;
}

export async function startCheckout(): Promise<string> {
  const r = await fetch('/api/checkout', { method: 'POST' });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.url) throw new Error(d.error === 'sales_closed' ? 'Sales are not open yet.' : 'Could not start checkout. Please try again.');
  return d.url as string;
}

// Progress on this device: question id → answered correctly (latest attempt).
const PROGRESS_KEY = 'gp_pass_progress';

export function loadProgress(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '{}');
  } catch {
    return {};
  }
}

export function saveResult(id: string, correct: boolean): Record<string, boolean> {
  const p = { ...loadProgress(), [id]: correct };
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  } catch {
    /* storage full or blocked: progress just isn't saved */
  }
  return p;
}
