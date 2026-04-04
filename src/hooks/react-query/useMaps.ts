import { useQuery } from '@tanstack/react-query';
import { SAMPLES_URL, ARTIFICIAL_DELAY_MS } from '../../config/constants';
import { sleep } from '../../lib/utils';
import type { MapRow } from '../../types/types';

async function fetchMaps(): Promise<MapRow[]> {
	const res = await fetch(SAMPLES_URL);
	if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
	await sleep(ARTIFICIAL_DELAY_MS);
	return res.json();
}

export default function useMaps() {
	return useQuery({
		queryKey: ['maps'],
		queryFn: fetchMaps,
	});
}
