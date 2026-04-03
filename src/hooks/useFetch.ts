import { useCallback, useEffect, useState } from 'react';
import { dataCache } from '../api/cache/dataCache';

const DEFAULT_SUCCESS_DELAY_MS = 2000;

export default function useFetch<TData>(url: string) {
	const [data, setData] = useState<TData | null>(null);
	const [error, setError] = useState<unknown | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [refresh, setRefresh] = useState(false);

	const onSuccess = (data: TData) => {
		setData(data);
		setIsLoading(false);
	};

	const onError = (e: unknown) => {
		console.error(e);
		setError(e);
		setIsLoading(false);
	};

	const refetch = useCallback(() => {
		dataCache.setCacheValue(url, null);
		setRefresh((prev) => !prev);
		setIsLoading(true);
	}, [url]);

	useEffect(() => {
		// Check cache first
		const result = dataCache.getCacheValue(url);

		if (result) {
			onSuccess(result as TData);
			return;
		}

		const getData = async () => {
			try {
				const res = await fetch(url);
				const parsed = await res.json();
				setTimeout(() => {
					onSuccess(parsed);
					dataCache.setCacheValue(url, parsed);
				}, DEFAULT_SUCCESS_DELAY_MS); // Simulate higher loading time to show loading states
			} catch (e) {
				onError(e);
			}
		};

		getData();
	}, [refresh]);

	return { data, error, isLoading, refetch };
}
