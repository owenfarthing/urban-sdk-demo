import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { sleep, formatAmount, formatInteger, formatDate, debounce } from '../utils';

describe('sleep', () => {
	beforeEach(() => { vi.useFakeTimers(); });
	afterEach(() => { vi.useRealTimers(); });

	it('resolves after the specified delay', async () => {
		const promise = sleep(100);
		vi.advanceTimersByTime(100);
		await expect(promise).resolves.toBeUndefined();
	});

	it('does not resolve before the delay', async () => {
		let resolved = false;
		sleep(500).then(() => { resolved = true; });
		vi.advanceTimersByTime(499);
		await Promise.resolve();
		expect(resolved).toBe(false);
	});

	it('handles zero delay', async () => {
		const promise = sleep(0);
		vi.advanceTimersByTime(0);
		await expect(promise).resolves.toBeUndefined();
	});
});

describe('formatAmount', () => {
	it('formats a whole number with two decimal places', () => {
		expect(formatAmount(1000)).toBe('1,000.00');
	});

	it('formats a decimal number to two places', () => {
		expect(formatAmount(1234.5)).toBe('1,234.50');
	});

	it('rounds to two decimal places', () => {
		expect(formatAmount(1.999)).toBe('2.00');
	});

	it('handles zero', () => {
		expect(formatAmount(0)).toBe('0.00');
	});

	it('handles negative numbers', () => {
		expect(formatAmount(-1500.5)).toBe('-1,500.50');
	});

	it('handles very large numbers', () => {
		expect(formatAmount(1_000_000_000)).toContain('1,000,000,000.00');
	});

	it('handles very small decimals', () => {
		expect(formatAmount(0.001)).toBe('0.00');
	});

	it('handles fractional input with many decimals', () => {
		expect(formatAmount(99.999)).toBe('100.00');
	});
});

describe('formatInteger', () => {
	it('formats a whole number with commas', () => {
		expect(formatInteger(1000)).toBe('1,000');
	});

	it('rounds down a decimal', () => {
		expect(formatInteger(1234.4)).toBe('1,234');
	});

	it('rounds up a decimal', () => {
		expect(formatInteger(1234.6)).toBe('1,235');
	});

	it('handles zero', () => {
		expect(formatInteger(0)).toBe('0');
	});

	it('handles negative numbers', () => {
		expect(formatInteger(-5000)).toBe('-5,000');
	});

	it('handles very large numbers', () => {
		expect(formatInteger(999999999)).toBe('999,999,999');
	});

	it('handles 0.5 rounding', () => {
		expect(formatInteger(0.5)).toBe('1');
	});
});

describe('formatDate', () => {
	it('formats an ISO date string', () => {
		expect(formatDate('2026-04-04')).toBe('04/04/2026');
	});

	it('formats a full ISO datetime string', () => {
		expect(formatDate('2026-01-15T14:30:00Z')).toMatch(/01\/1[45]\/2026/); // timezone-dependent
	});

	it('formats a Date object', () => {
		expect(formatDate(new Date(2026, 0, 1))).toBe('01/01/2026');
	});

	it('formats a timestamp number', () => {
		const result = formatDate(1767225600000);
		expect(result).toMatch(/\d{2}\/\d{2}\/\d{4}/);
	});

	it('handles a simple date string', () => {
		expect(formatDate('March 5, 2026')).toBe('03/05/2026');
	});

	it('returns Invalid Date for garbage input', () => {
		expect(formatDate('not-a-date')).toBe('Invalid Date');
	});

	it('returns Invalid Date for empty string', () => {
		expect(formatDate('')).toBe('Invalid Date');
	});
});

describe('debounce', () => {
	beforeEach(() => { vi.useFakeTimers(); });
	afterEach(() => { vi.useRealTimers(); });

	it('calls the function after the delay', () => {
		const fn = vi.fn();
		const debounced = debounce(fn, 200);
		debounced('a');
		expect(fn).not.toHaveBeenCalled();
		vi.advanceTimersByTime(200);
		expect(fn).toHaveBeenCalledWith('a');
	});

	it('only calls once for rapid invocations', () => {
		const fn = vi.fn();
		const debounced = debounce(fn, 100);
		debounced('a');
		debounced('b');
		debounced('c');
		vi.advanceTimersByTime(100);
		expect(fn).toHaveBeenCalledTimes(1);
		expect(fn).toHaveBeenCalledWith('c');
	});

	it('resets the timer on each call', () => {
		const fn = vi.fn();
		const debounced = debounce(fn, 100);
		debounced('a');
		vi.advanceTimersByTime(80);
		debounced('b');
		vi.advanceTimersByTime(80);
		expect(fn).not.toHaveBeenCalled();
		vi.advanceTimersByTime(20);
		expect(fn).toHaveBeenCalledWith('b');
	});

	it('allows subsequent calls after the delay completes', () => {
		const fn = vi.fn();
		const debounced = debounce(fn, 100);
		debounced('first');
		vi.advanceTimersByTime(100);
		debounced('second');
		vi.advanceTimersByTime(100);
		expect(fn).toHaveBeenCalledTimes(2);
		expect(fn).toHaveBeenNthCalledWith(1, 'first');
		expect(fn).toHaveBeenNthCalledWith(2, 'second');
	});

	it('handles zero delay', () => {
		const fn = vi.fn();
		const debounced = debounce(fn, 0);
		debounced('x');
		vi.advanceTimersByTime(0);
		expect(fn).toHaveBeenCalledWith('x');
	});

	it('preserves multiple arguments', () => {
		const fn = vi.fn();
		const debounced = debounce(fn, 50);
		debounced('a', 'b');
		vi.advanceTimersByTime(50);
		expect(fn).toHaveBeenCalledWith('a', 'b');
	});
});
