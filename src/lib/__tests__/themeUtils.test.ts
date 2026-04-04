import { describe, it, expect } from 'vitest';
import { getDefaultThemeForHour } from '../themeUtils';

describe('getDefaultThemeForHour', () => {
	it('returns light at 6am (start of daytime)', () => {
		expect(getDefaultThemeForHour(6)).toBe('light');
	});

	it('returns light at noon', () => {
		expect(getDefaultThemeForHour(12)).toBe('light');
	});

	it('returns light at 17 (last daytime hour)', () => {
		expect(getDefaultThemeForHour(17)).toBe('light');
	});

	it('returns dark at 18 (start of nighttime)', () => {
		expect(getDefaultThemeForHour(18)).toBe('dark');
	});

	it('returns dark at midnight', () => {
		expect(getDefaultThemeForHour(0)).toBe('dark');
	});

	it('returns dark at 5 (last night hour before dawn)', () => {
		expect(getDefaultThemeForHour(5)).toBe('dark');
	});

	it('returns dark at 23', () => {
		expect(getDefaultThemeForHour(23)).toBe('dark');
	});
});
