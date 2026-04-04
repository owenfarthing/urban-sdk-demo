import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useMediaQuery from '../useMediaQuery';

interface MockMQL {
	matches: boolean;
	media: string;
	listeners: Array<(e: MediaQueryListEvent) => void>;
	addEventListener: (type: string, fn: (e: MediaQueryListEvent) => void) => void;
	removeEventListener: (type: string, fn: (e: MediaQueryListEvent) => void) => void;
	fire: (matches: boolean) => void;
}

function createMockMatchMedia(initial: boolean) {
	const mqls: MockMQL[] = [];
	const impl = (query: string): MockMQL => {
		const mql: MockMQL = {
			matches: initial,
			media: query,
			listeners: [],
			addEventListener(_type, fn) {
				this.listeners.push(fn);
			},
			removeEventListener(_type, fn) {
				this.listeners = this.listeners.filter((l) => l !== fn);
			},
			fire(matches) {
				this.matches = matches;
				this.listeners.forEach((l) => l({ matches } as MediaQueryListEvent));
			},
		};
		mqls.push(mql);
		return mql;
	};
	return { impl, mqls };
}

describe('useMediaQuery', () => {
	let originalMatchMedia: typeof window.matchMedia;

	beforeEach(() => {
		originalMatchMedia = window.matchMedia;
	});

	afterEach(() => {
		window.matchMedia = originalMatchMedia;
	});

	it('returns initial match state from window.matchMedia', () => {
		const { impl } = createMockMatchMedia(true);
		window.matchMedia = vi.fn(impl) as unknown as typeof window.matchMedia;
		const { result } = renderHook(() => useMediaQuery('(max-width: 768px)'));
		expect(result.current).toBe(true);
	});

	it('returns false when initial state does not match', () => {
		const { impl } = createMockMatchMedia(false);
		window.matchMedia = vi.fn(impl) as unknown as typeof window.matchMedia;
		const { result } = renderHook(() => useMediaQuery('(max-width: 768px)'));
		expect(result.current).toBe(false);
	});

	it('updates when the media query changes', () => {
		const { impl, mqls } = createMockMatchMedia(false);
		window.matchMedia = vi.fn(impl) as unknown as typeof window.matchMedia;
		const { result } = renderHook(() => useMediaQuery('(max-width: 768px)'));
		expect(result.current).toBe(false);

		act(() => {
			mqls[mqls.length - 1].fire(true);
		});

		expect(result.current).toBe(true);
	});

	it('cleans up listener on unmount', () => {
		const { impl, mqls } = createMockMatchMedia(false);
		window.matchMedia = vi.fn(impl) as unknown as typeof window.matchMedia;
		const { unmount } = renderHook(() => useMediaQuery('(max-width: 768px)'));
		const mql = mqls[mqls.length - 1];
		expect(mql.listeners.length).toBeGreaterThan(0);
		unmount();
		expect(mql.listeners.length).toBe(0);
	});

	it('uses the provided query string', () => {
		const spy = vi.fn((query: string) => ({
			matches: false,
			media: query,
			addEventListener: () => {},
			removeEventListener: () => {},
		}));
		window.matchMedia = spy as unknown as typeof window.matchMedia;
		renderHook(() => useMediaQuery('(min-width: 1024px)'));
		expect(spy).toHaveBeenCalledWith('(min-width: 1024px)');
	});
});
