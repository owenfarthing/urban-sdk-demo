export type Theme = 'light' | 'dark';

export function getDefaultThemeForHour(hour: number): Theme {
	return hour >= 6 && hour < 18 ? 'light' : 'dark';
}
