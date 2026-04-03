const DEFAULT_TTL = 1000 * 60 * 5; // 5 minutes
const STORAGE_PREFIX = 'cache:';

interface CacheEntry {
	ttl: number;
	value: unknown;
}

class SimpleCache {
	hasCacheValue(key: string) {
		return localStorage.getItem(STORAGE_PREFIX + key) !== null;
	}

	getCacheValue(key: string) {
		const raw = localStorage.getItem(STORAGE_PREFIX + key);
		if (!raw) return null;
		try {
			const entry: CacheEntry = JSON.parse(raw);
			if (entry.ttl < Date.now()) {
				localStorage.removeItem(STORAGE_PREFIX + key);
				return null;
			}
			return entry.value;
		} catch {
			localStorage.removeItem(STORAGE_PREFIX + key);
			return null;
		}
	}

	setCacheValue(key: string, value: unknown, ttlMs = DEFAULT_TTL) {
		if (value == null) {
			localStorage.removeItem(STORAGE_PREFIX + key);
		} else {
			const entry: CacheEntry = { ttl: Date.now() + ttlMs, value };
			localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(entry));
		}
	}

	clearCache() {
		const keys = Object.keys(localStorage).filter((k) => k.startsWith(STORAGE_PREFIX));
		keys.forEach((k) => localStorage.removeItem(k));
	}
}

export const dataCache = new SimpleCache();
