import dayjs from 'dayjs';
import { ARTIFICIAL_DELAY_MS } from '../config/constants';

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchJsonWithDelay<T>(url: string, delayMs = ARTIFICIAL_DELAY_MS): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  await sleep(delayMs);
  return res.json();
}

export function formatAmount(val: number): string {
  return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatInteger(val: number): string {
  return val.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export function formatDate(val: string | number | Date): string {
  return dayjs(val).format('MM/DD/YYYY');
}

export function debounce<T extends (...args: Parameters<T>) => void>(
  fn: T,
  ms: number,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
