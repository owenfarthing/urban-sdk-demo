import { useQuery } from '@tanstack/react-query';
import { ARTIFICIAL_DELAY_MS } from '../../config/constants';
import { sleep } from '../../lib/utils';
import type { MapConfig } from '../../types/types';

async function fetchMapConfig(url: string): Promise<MapConfig> {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
	await sleep(ARTIFICIAL_DELAY_MS);
	return res.json();
}

export default function useMapConfig(configUrl: string | undefined) {
	return useQuery({
		queryKey: ['mapConfig', configUrl],
		queryFn: () => fetchMapConfig(configUrl!),
		enabled: !!configUrl,
	});
}
