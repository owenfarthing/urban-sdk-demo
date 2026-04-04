import { useQuery } from '@tanstack/react-query';
import { fetchJsonWithDelay } from '../../lib/utils';
import type { MapConfig } from '../../types/types';

export default function useMapConfig(configUrl: string | undefined) {
	return useQuery({
		queryKey: ['mapConfig', configUrl],
		queryFn: () => fetchJsonWithDelay<MapConfig>(configUrl!),
		enabled: !!configUrl,
	});
}
