import { useEffect } from 'react';

/**
 * Fires `handler` when the Escape key is pressed. Disabled when `enabled` is `false`.
 */
export default function useEscapeKey(handler: () => void, enabled = true) {
	useEffect(() => {
		if (!enabled) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') handler();
		};
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, [handler, enabled]);
}
