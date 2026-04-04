import { useQuery } from '@tanstack/react-query';
import { fetchJsonWithDelay } from '../../lib/utils';

export default function useMapData(dataUrl: string | undefined) {
	return useQuery({
		queryKey: ['mapData', dataUrl],
		queryFn: () => fetchJsonWithDelay<GeoJSON.FeatureCollection>(dataUrl!),
		enabled: !!dataUrl,
	});
}
