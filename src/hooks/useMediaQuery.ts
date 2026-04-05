import { useEffect, useState } from 'react';

export default function useMediaQuery(query: string): boolean {
	const [matches, setMatches] = useState(() => {
		if (typeof window === 'undefined') return false;
		return window.matchMedia(query).matches;
	});

	useEffect(() => {
		const mql = window.matchMedia(query);
		const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
		const frame = requestAnimationFrame(() => setMatches(mql.matches));
		mql.addEventListener('change', handler);
		return () => {
			cancelAnimationFrame(frame);
			mql.removeEventListener('change', handler);
		};
	}, [query]);

	return matches;
}

export const useIsMobileWidth = () => useMediaQuery('(max-width: 768px)');
export const useCanHover = () => useMediaQuery('(hover: hover)');
