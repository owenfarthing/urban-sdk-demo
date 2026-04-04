// ** This is a public token, not a secret **
export const MAPBOX_TOKEN =
	'pk.eyJ1Ijoib3dlbi1mYXJ0aGluZyIsImEiOiJjbW5qYzB6enowbWltMnFvZGNlbTljeXhiIn0.nlH7Ild5_ApF5BiW2iNegg';
export const SAMPLES_URL = 'https://cdn.urbansdk.com/exampledata/samples.json';
export const ALL_VALUE = '__all__';

// Artificial delay (ms) to show off loading states
export const ARTIFICIAL_DELAY_MS = 2000;

export const MAPBOX_STYLE_MAP: Record<string, string> = {
	dark: 'mapbox://styles/mapbox/dark-v11',
	light: 'mapbox://styles/mapbox/light-v11',
	satellite: 'mapbox://styles/mapbox/satellite-v9',
};

export const DEV_OPTIONS = [
	{ label: 'Throw error', value: 'error' },
	{ label: 'Refresh data', value: 'refresh' },
];
