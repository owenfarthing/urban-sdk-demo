import { useQuery } from '@tanstack/react-query';

async function fetchMapData(url: string): Promise<GeoJSON.FeatureCollection> {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
	return res.json();
}

export default function useMapData(dataUrl: string | undefined) {
	return useQuery({
		queryKey: ['mapData', dataUrl],
		queryFn: () => fetchMapData(dataUrl!),
		enabled: !!dataUrl,
	});
}
