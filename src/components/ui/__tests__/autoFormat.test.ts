import { describe, it, expect } from 'vitest';
import { autoFormat } from '../Property';

describe('autoFormat', () => {
	describe('text (default)', () => {
		it('converts string values to string', () => {
			expect(autoFormat('hello', 'text')).toBe('hello');
		});

		it('converts number to string', () => {
			expect(autoFormat(42, 'text')).toBe('42');
		});

		it('converts boolean true to string', () => {
			expect(autoFormat(true, 'text')).toBe('true');
		});

		it('converts boolean false to string', () => {
			expect(autoFormat(false, 'text')).toBe('false');
		});

		it('converts empty string', () => {
			expect(autoFormat('', 'text')).toBe('');
		});

		it('converts zero', () => {
			expect(autoFormat(0, 'text')).toBe('0');
		});
	});

	describe('amount', () => {
		it('formats number with two decimal places', () => {
			expect(autoFormat(1234.5, 'amount')).toBe('1,234.50');
		});

		it('formats whole number with decimals', () => {
			expect(autoFormat(1000, 'amount')).toBe('1,000.00');
		});

		it('formats zero', () => {
			expect(autoFormat(0, 'amount')).toBe('0.00');
		});

		it('formats negative amount', () => {
			expect(autoFormat(-99.9, 'amount')).toBe('-99.90');
		});

		it('falls through to String() for non-number value', () => {
			expect(autoFormat('not-a-number', 'amount')).toBe('not-a-number');
		});

		it('falls through for boolean with amount type', () => {
			expect(autoFormat(true, 'amount')).toBe('true');
		});
	});

	describe('integer', () => {
		it('formats whole number with commas', () => {
			expect(autoFormat(50000, 'integer')).toBe('50,000');
		});

		it('rounds decimal to integer', () => {
			expect(autoFormat(1234.7, 'integer')).toBe('1,235');
		});

		it('formats zero', () => {
			expect(autoFormat(0, 'integer')).toBe('0');
		});

		it('formats negative integer', () => {
			expect(autoFormat(-500, 'integer')).toBe('-500');
		});

		it('falls through for string with integer type', () => {
			expect(autoFormat('123', 'integer')).toBe('123');
		});

		it('falls through for boolean with integer type', () => {
			expect(autoFormat(false, 'integer')).toBe('false');
		});
	});

	describe('date', () => {
		it('formats ISO date string', () => {
			expect(autoFormat('2026-04-04', 'date')).toBe('04/04/2026');
		});

		it('formats full ISO datetime', () => {
			expect(autoFormat('2026-12-25T10:00:00Z', 'date')).toBe('12/25/2026');
		});

		it('returns Invalid Date for garbage string', () => {
			expect(autoFormat('garbage', 'date')).toBe('Invalid Date');
		});

		it('formats a timestamp number', () => {
			// Timestamps are numbers, so this should use formatDate
			const result = autoFormat(1767225600000, 'date');
			expect(result).toMatch(/\d{2}\/\d{2}\/\d{4}/);
		});

		it('falls through for boolean with date type', () => {
			expect(autoFormat(true, 'date')).toBe('true');
		});

		it('handles empty string as date', () => {
			expect(autoFormat('', 'date')).toBe('Invalid Date');
		});
	});

	describe('type mismatches (fallthrough)', () => {
		it('amount type with string value returns string', () => {
			expect(autoFormat('abc', 'amount')).toBe('abc');
		});

		it('integer type with boolean value returns string of boolean', () => {
			expect(autoFormat(true, 'integer')).toBe('true');
		});

		it('date type with boolean value returns string of boolean', () => {
			expect(autoFormat(false, 'date')).toBe('false');
		});
	});
});
