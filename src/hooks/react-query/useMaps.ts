import { useQuery } from '@tanstack/react-query';
import { SAMPLES_URL } from '../../config/constants';
import { fetchJsonWithDelay } from '../../lib/utils';
import type { MapRow } from '../../types/types';

export default function useMaps() {
	return useQuery({
		queryKey: ['maps'],
		queryFn: () => fetchJsonWithDelay<MapRow[]>(SAMPLES_URL),
	});
}
