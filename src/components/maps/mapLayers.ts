import type { LayerProps } from 'react-map-gl/mapbox';

const FILL_COLOR = '#56B5BD';
const POINT_COLOR = '#8699DD';
const BEFORE_ID = 'waterway-label';

export const MAP_LAYERS: LayerProps[] = [
	{
		id: 'fill-layer',
		type: 'fill',
		beforeId: BEFORE_ID,
		filter: ['==', '$type', 'Polygon'],
		paint: {
			'fill-color': FILL_COLOR,
			'fill-opacity': 0.4,
		},
	},
	{
		id: 'fill-outline-layer',
		type: 'line',
		beforeId: BEFORE_ID,
		filter: ['==', '$type', 'Polygon'],
		paint: {
			'line-color': FILL_COLOR,
			'line-width': 1,
		},
	},
	{
		id: 'line-layer',
		type: 'line',
		beforeId: BEFORE_ID,
		filter: ['==', '$type', 'LineString'],
		paint: {
			'line-color': FILL_COLOR,
			'line-width': 2,
		},
	},
	{
		id: 'point-layer',
		type: 'circle',
		beforeId: BEFORE_ID,
		filter: ['==', '$type', 'Point'],
		paint: {
			'circle-color': POINT_COLOR,
			'circle-radius': 5,
			'circle-stroke-color': FILL_COLOR,
			'circle-stroke-width': 1,
		},
	},
];
