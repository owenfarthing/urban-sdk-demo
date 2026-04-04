import type { MapRow } from '../types/types';
import { ALL_VALUE } from '../config/constants';

export type SortState = 'none' | 'asc' | 'desc';

export function dedupeMapRows(rows: MapRow[]): MapRow[] {
	const seen = new Set<string>();
	return rows.filter((r) => {
		if (seen.has(r.id)) return false;
		seen.add(r.id);
		return true;
	});
}

export function getDistinctSources(rows: MapRow[]): string[] {
	return [...new Set(rows.map((r) => r.subLabel).filter(Boolean))].sort();
}

export function filterBySearch(rows: MapRow[], query: string): MapRow[] {
	if (!query) return rows;
	const q = query.toLowerCase();
	return rows.filter((r) => r.label.toLowerCase().includes(q));
}

export function filterBySources(rows: MapRow[], sources: string[]): MapRow[] {
	if (sources.includes(ALL_VALUE) || sources.length === 0) return rows;
	return rows.filter((r) => sources.includes(r.subLabel));
}

export function sortMapRows(rows: MapRow[], sort: SortState): MapRow[] {
	if (sort === 'none') return rows;
	return [...rows].sort((a, b) =>
		sort === 'asc'
			? a.label.localeCompare(b.label)
			: b.label.localeCompare(a.label),
	);
}
