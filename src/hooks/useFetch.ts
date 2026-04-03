import { useCallback, useEffect, useRef, useState } from 'react';
import { dataCache } from '../api/cache/dataCache';

const DEFAULT_SUCCESS_DELAY_MS = 2000;

export default function useFetch<TData>(url: string) {
	const [data, setData] = useState<TData | null>(null);
	const [error, setError] = useState<unknown | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [refresh, setRefresh] = useState(false);
	const abortRef = useRef<AbortController | null>(null);
	const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

	const refetch = useCallback(() => {
		dataCache.setCacheValue(url, null);
		setError(null);
		setRefresh((prev) => !prev);
		setIsLoading(true);
	}, [url]);

	useEffect(() => {
		abortRef.current?.abort();
		clearTimeout(timerRef.current);

		const controller = new AbortController();
		abortRef.current = controller;
		let cancelled = false;

		// Check cache first
		const result = dataCache.getCacheValue(url);
		if (result) {
			setData(result as TData);
			setIsLoading(false);
			return;
		}

		const getData = async () => {
			try {
				const res = await fetch(url, { signal: controller.signal });
				if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
				const parsed = await res.json();
				// Simulate higher loading time to show loading states
				timerRef.current = setTimeout(() => {
					if (cancelled) return;
					setData(parsed);
					setIsLoading(false);
					dataCache.setCacheValue(url, parsed);
				}, DEFAULT_SUCCESS_DELAY_MS);
			} catch (e) {
				if (cancelled || controller.signal.aborted) return;
				console.error(e);
				setError(e);
				setIsLoading(false);
			}
		};

		getData();

		return () => {
			cancelled = true;
			controller.abort();
			clearTimeout(timerRef.current);
		};
	}, [url, refresh]);

	return { data, error, isLoading, refetch };
}
