import { useEffect, type RefObject } from 'react';

/**
 * Fires `handler` when a mousedown occurs outside all of the provided refs.
 * Disabled when `enabled` is `false`.
 */
export default function useClickOutside(
	refs: RefObject<HTMLElement | null> | RefObject<HTMLElement | null>[],
	handler: () => void,
	enabled = true,
) {
	useEffect(() => {
		if (!enabled) return;
		const refList = Array.isArray(refs) ? refs : [refs];
		const onMouseDown = (e: MouseEvent) => {
			const target = e.target as Node;
			const clickedInside = refList.some((r) => r.current && r.current.contains(target));
			if (!clickedInside) handler();
		};
		document.addEventListener('mousedown', onMouseDown);
		return () => document.removeEventListener('mousedown', onMouseDown);
	}, [refs, handler, enabled]);
}
