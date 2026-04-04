import { useQuery } from '@tanstack/react-query';
import type { MapConfig } from '../../types/types';

async function fetchMapConfig(url: string): Promise<MapConfig> {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
	return res.json();
}

export default function useMapConfig(configUrl: string | undefined) {
	return useQuery({
		queryKey: ['mapConfig', configUrl],
		queryFn: () => fetchMapConfig(configUrl!),
		enabled: !!configUrl,
	});
}
