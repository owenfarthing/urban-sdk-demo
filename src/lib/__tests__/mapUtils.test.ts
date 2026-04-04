import { describe, it, expect } from 'vitest';
import type { MapRow } from '../../types/types';
import { ALL_VALUE } from '../../config/constants';
import { dedupeMapRows, getDistinctSources, filterBySearch, filterBySources, sortMapRows } from '../mapUtils';

function makeRow(overrides: Partial<MapRow> = {}): MapRow {
	return {
		id: 'test-1',
		label: 'Test Map',
		queryType: 'sample',
		imageUrl: 'https://example.com/img.png',
		description: 'A test map',
		subLabel: 'Source A',
		visible: true,
		dataUrl: 'https://example.com/data.json',
		configUrl: 'https://example.com/config.json',
		...overrides,
	};
}

describe('dedupeMapRows', () => {
	it('returns empty array for empty input', () => {
		expect(dedupeMapRows([])).toEqual([]);
	});

	it('returns all rows when no duplicates', () => {
		const rows = [makeRow({ id: '1' }), makeRow({ id: '2' })];
		const result = dedupeMapRows(rows);
		expect(result).toHaveLength(2);
		expect(result.map((r) => r.id)).toEqual(['1', '2']);
	});

	it('removes duplicate IDs keeping the first occurrence', () => {
		const rows = [
			makeRow({ id: '1', label: 'First' }),
			makeRow({ id: '1', label: 'Duplicate' }),
			makeRow({ id: '2', label: 'Second' }),
		];
		const result = dedupeMapRows(rows);
		expect(result).toHaveLength(2);
		expect(result[0].label).toBe('First');
		expect(result[1].label).toBe('Second');
	});

	it('handles all items being duplicates', () => {
		const rows = [makeRow({ id: '1' }), makeRow({ id: '1' }), makeRow({ id: '1' })];
		const result = dedupeMapRows(rows);
		expect(result).toHaveLength(1);
		expect(result[0].id).toBe('1');
	});

	it('does not mutate the original array', () => {
		const rows = [makeRow({ id: '1' }), makeRow({ id: '1' })];
		const lengthBefore = rows.length;
		dedupeMapRows(rows);
		expect(rows).toHaveLength(lengthBefore);
	});

	it('preserves order of first occurrences', () => {
		const rows = [
			makeRow({ id: 'c' }),
			makeRow({ id: 'a' }),
			makeRow({ id: 'b' }),
			makeRow({ id: 'a' }),
		];
		const result = dedupeMapRows(rows);
		expect(result.map((r) => r.id)).toEqual(['c', 'a', 'b']);
	});

	it('handles single row', () => {
		const rows = [makeRow({ id: '1' })];
		expect(dedupeMapRows(rows)).toHaveLength(1);
	});
});

describe('getDistinctSources', () => {
	it('returns empty array for empty input', () => {
		expect(getDistinctSources([])).toEqual([]);
	});

	it('returns unique sorted sources', () => {
		const rows = [
			makeRow({ subLabel: 'Zebra' }),
			makeRow({ subLabel: 'Alpha' }),
			makeRow({ subLabel: 'Zebra' }),
		];
		expect(getDistinctSources(rows)).toEqual(['Alpha', 'Zebra']);
	});

	it('filters out empty subLabels', () => {
		const rows = [
			makeRow({ subLabel: '' }),
			makeRow({ subLabel: 'Valid' }),
		];
		expect(getDistinctSources(rows)).toEqual(['Valid']);
	});

	it('handles all empty subLabels', () => {
		const rows = [makeRow({ subLabel: '' }), makeRow({ subLabel: '' })];
		expect(getDistinctSources(rows)).toEqual([]);
	});

	it('sorts alphabetically', () => {
		const rows = [
			makeRow({ subLabel: 'C Source' }),
			makeRow({ subLabel: 'A Source' }),
			makeRow({ subLabel: 'B Source' }),
		];
		expect(getDistinctSources(rows)).toEqual(['A Source', 'B Source', 'C Source']);
	});

	it('handles single source', () => {
		expect(getDistinctSources([makeRow({ subLabel: 'Only' })])).toEqual(['Only']);
	});
});

describe('filterBySearch', () => {
	const rows = [
		makeRow({ id: '1', label: 'Poverty Statistics' }),
		makeRow({ id: '2', label: 'School Locations' }),
		makeRow({ id: '3', label: 'Bus Routes' }),
	];

	it('returns all rows when query is empty', () => {
		expect(filterBySearch(rows, '')).toHaveLength(3);
	});

	it('returns the same reference when query is empty', () => {
		expect(filterBySearch(rows, '')).toBe(rows);
	});

	it('filters by exact label match (case insensitive)', () => {
		const result = filterBySearch(rows, 'poverty statistics');
		expect(result).toHaveLength(1);
		expect(result[0].id).toBe('1');
	});

	it('is case insensitive', () => {
		expect(filterBySearch(rows, 'POVERTY')).toHaveLength(1);
		expect(filterBySearch(rows, 'poverty')).toHaveLength(1);
		expect(filterBySearch(rows, 'Poverty')).toHaveLength(1);
	});

	it('filters by partial match', () => {
		const result = filterBySearch(rows, 'ov');
		expect(result).toHaveLength(1);
		expect(result[0].label).toBe('Poverty Statistics');
	});

	it('matches multiple rows on shared substring', () => {
		const result = filterBySearch(rows, 'o');
		expect(result).toHaveLength(3); // pOverty, schOol, rOutes
		expect(result.map((r) => r.id)).toEqual(['1', '2', '3']);
	});

	it('returns empty when no match', () => {
		expect(filterBySearch(rows, 'xyz')).toEqual([]);
	});

	it('handles empty rows array', () => {
		expect(filterBySearch([], 'test')).toEqual([]);
	});

	it('only searches the label field, not description or other fields', () => {
		const testRows = [makeRow({ label: 'Alpha', description: 'Contains beta keyword' })];
		expect(filterBySearch(testRows, 'beta')).toHaveLength(0);
		expect(filterBySearch(testRows, 'alpha')).toHaveLength(1);
	});

	it('handles special regex characters in query', () => {
		const testRows = [makeRow({ label: 'Test (special) [chars]' })];
		expect(filterBySearch(testRows, '(special)')).toHaveLength(1);
		expect(filterBySearch(testRows, '[chars]')).toHaveLength(1);
	});

	it('matches space character in labels', () => {
		expect(filterBySearch(rows, ' ')).toHaveLength(3);
	});
});

describe('filterBySources', () => {
	const rows = [
		makeRow({ id: '1', subLabel: 'US Census 2019' }),
		makeRow({ id: '2', subLabel: 'FDOT' }),
		makeRow({ id: '3', subLabel: 'US Census 2019' }),
		makeRow({ id: '4', subLabel: 'Open Street Maps' }),
	];

	it('returns all rows when sources includes ALL_VALUE', () => {
		expect(filterBySources(rows, [ALL_VALUE])).toHaveLength(4);
	});

	it('returns same reference when ALL_VALUE is selected', () => {
		expect(filterBySources(rows, [ALL_VALUE])).toBe(rows);
	});

	it('returns all rows when sources is empty', () => {
		expect(filterBySources(rows, [])).toBe(rows);
	});

	it('filters by a single source', () => {
		const result = filterBySources(rows, ['FDOT']);
		expect(result).toHaveLength(1);
		expect(result[0].id).toBe('2');
	});

	it('filters by multiple sources', () => {
		const result = filterBySources(rows, ['FDOT', 'Open Street Maps']);
		expect(result).toHaveLength(2);
		expect(result.map((r) => r.subLabel)).toEqual(['FDOT', 'Open Street Maps']);
	});

	it('returns all matching rows for a source with duplicates', () => {
		const result = filterBySources(rows, ['US Census 2019']);
		expect(result).toHaveLength(2);
		expect(result.every((r) => r.subLabel === 'US Census 2019')).toBe(true);
	});

	it('returns empty when source matches nothing', () => {
		expect(filterBySources(rows, ['Nonexistent'])).toEqual([]);
	});

	it('ALL_VALUE takes precedence when mixed with other sources', () => {
		expect(filterBySources(rows, [ALL_VALUE, 'FDOT'])).toHaveLength(4);
	});

	it('handles empty rows', () => {
		expect(filterBySources([], ['FDOT'])).toEqual([]);
	});
});

describe('sortMapRows', () => {
	const rows = [
		makeRow({ id: '1', label: 'Banana' }),
		makeRow({ id: '2', label: 'Apple' }),
		makeRow({ id: '3', label: 'Cherry' }),
	];

	it('returns same order and same reference for "none"', () => {
		const result = sortMapRows(rows, 'none');
		expect(result).toBe(rows);
		expect(result.map((r) => r.label)).toEqual(['Banana', 'Apple', 'Cherry']);
	});

	it('sorts ascending by label', () => {
		const result = sortMapRows(rows, 'asc');
		expect(result.map((r) => r.label)).toEqual(['Apple', 'Banana', 'Cherry']);
	});

	it('sorts descending by label', () => {
		const result = sortMapRows(rows, 'desc');
		expect(result.map((r) => r.label)).toEqual(['Cherry', 'Banana', 'Apple']);
	});

	it('does not mutate the original array', () => {
		const labels = rows.map((r) => r.label);
		sortMapRows(rows, 'asc');
		expect(rows.map((r) => r.label)).toEqual(labels);
	});

	it('returns new array for asc/desc', () => {
		expect(sortMapRows(rows, 'asc')).not.toBe(rows);
		expect(sortMapRows(rows, 'desc')).not.toBe(rows);
	});

	it('handles empty array', () => {
		expect(sortMapRows([], 'asc')).toEqual([]);
	});

	it('handles single item', () => {
		const single = [makeRow({ label: 'Only' })];
		const result = sortMapRows(single, 'asc');
		expect(result).toHaveLength(1);
		expect(result[0].label).toBe('Only');
	});

	it('preserves stable order for identical labels', () => {
		const same = [
			makeRow({ id: '1', label: 'Same' }),
			makeRow({ id: '2', label: 'Same' }),
		];
		const result = sortMapRows(same, 'asc');
		expect(result).toHaveLength(2);
	});

	it('handles case sensitivity correctly with localeCompare', () => {
		const mixed = [
			makeRow({ id: '1', label: 'banana' }),
			makeRow({ id: '2', label: 'Apple' }),
		];
		const result = sortMapRows(mixed, 'asc');
		expect(result[0].label).toBe('Apple');
	});
});

describe('pipeline: filter → sort integration', () => {
	const rows = [
		makeRow({ id: '1', label: 'Poverty Statistics', subLabel: 'US Census 2019' }),
		makeRow({ id: '2', label: 'School Locations', subLabel: 'NCES' }),
		makeRow({ id: '3', label: 'Bus Routes', subLabel: 'JTA' }),
		makeRow({ id: '4', label: 'Education Attainment', subLabel: 'US Census 2019' }),
	];

	it('filters by search then sorts ascending', () => {
		const searched = filterBySearch(rows, 'tion');
		const sorted = sortMapRows(searched, 'asc');
		expect(sorted.map((r) => r.label)).toEqual(['Education Attainment', 'School Locations']);
	});

	it('filters by source then sorts descending', () => {
		const sourced = filterBySources(rows, ['US Census 2019']);
		const sorted = sortMapRows(sourced, 'desc');
		expect(sorted.map((r) => r.label)).toEqual(['Poverty Statistics', 'Education Attainment']);
	});

	it('filters by search and source then sorts', () => {
		const searched = filterBySearch(rows, 'education');
		const sourced = filterBySources(searched, ['US Census 2019']);
		const sorted = sortMapRows(sourced, 'asc');
		expect(sorted.map((r) => r.label)).toEqual(['Education Attainment']);
	});

	it('handles no results after chained filtering', () => {
		const searched = filterBySearch(rows, 'xyz');
		const sourced = filterBySources(searched, ['US Census 2019']);
		expect(sourced).toEqual([]);
	});

	it('dedupes then filters then sorts', () => {
		const withDupes = [...rows, makeRow({ id: '1', label: 'Poverty Statistics Dupe', subLabel: 'US Census 2019' })];
		const deduped = dedupeMapRows(withDupes);
		const searched = filterBySearch(deduped, '');
		const sorted = sortMapRows(searched, 'asc');
		expect(sorted).toHaveLength(4);
		expect(sorted[0].label).toBe('Bus Routes');
	});
});
