import { useQuery } from '@tanstack/react-query';
import { ARTIFICIAL_DELAY_MS } from '../../config/constants';
import { sleep } from '../../lib/utils';

async function fetchMapData(url: string): Promise<GeoJSON.FeatureCollection> {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
	await sleep(ARTIFICIAL_DELAY_MS);
	return res.json();
}

export default function useMapData(dataUrl: string | undefined) {
	return useQuery({
		queryKey: ['mapData', dataUrl],
		queryFn: () => fetchMapData(dataUrl!),
		enabled: !!dataUrl,
	});
}
