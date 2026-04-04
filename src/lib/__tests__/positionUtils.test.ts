import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { DIRECTION_OFFSET, parseDirection, getPositionStyle, autoPosition, getBasePlacement } from '../positionUtils';

describe('DIRECTION_OFFSET', () => {
	it('returns upward offset for top variants', () => {
		expect(DIRECTION_OFFSET.top).toEqual({ x: 0, y: -1 });
		expect(DIRECTION_OFFSET['top-left']).toEqual({ x: 0, y: -1 });
		expect(DIRECTION_OFFSET['top-right']).toEqual({ x: 0, y: -1 });
	});

	it('returns downward offset for bottom variants', () => {
		expect(DIRECTION_OFFSET.bottom).toEqual({ x: 0, y: 1 });
		expect(DIRECTION_OFFSET['bottom-left']).toEqual({ x: 0, y: 1 });
		expect(DIRECTION_OFFSET['bottom-right']).toEqual({ x: 0, y: 1 });
	});

	it('returns left/right offsets for horizontal directions', () => {
		expect(DIRECTION_OFFSET.left).toEqual({ x: -1, y: 0 });
		expect(DIRECTION_OFFSET.right).toEqual({ x: 1, y: 0 });
	});

	it('covers all 8 directions', () => {
		expect(Object.keys(DIRECTION_OFFSET)).toHaveLength(8);
	});
});

describe('getBasePlacement', () => {
	it('returns "top" for top variants', () => {
		expect(getBasePlacement('top')).toBe('top');
		expect(getBasePlacement('top-left')).toBe('top');
		expect(getBasePlacement('top-right')).toBe('top');
	});

	it('returns "bottom" for bottom variants', () => {
		expect(getBasePlacement('bottom')).toBe('bottom');
		expect(getBasePlacement('bottom-left')).toBe('bottom');
		expect(getBasePlacement('bottom-right')).toBe('bottom');
	});

	it('returns "left" for left', () => {
		expect(getBasePlacement('left')).toBe('left');
	});

	it('returns "right" for right', () => {
		expect(getBasePlacement('right')).toBe('right');
	});
});

describe('parseDirection', () => {
	it('parses "top" as vertical center', () => {
		expect(parseDirection('top')).toEqual({ axis: 'vertical', align: 'center' });
	});

	it('parses "bottom" as vertical center', () => {
		expect(parseDirection('bottom')).toEqual({ axis: 'vertical', align: 'center' });
	});

	it('parses "top-left" as vertical start', () => {
		expect(parseDirection('top-left')).toEqual({ axis: 'vertical', align: 'start' });
	});

	it('parses "top-right" as vertical end', () => {
		expect(parseDirection('top-right')).toEqual({ axis: 'vertical', align: 'end' });
	});

	it('parses "bottom-left" as vertical start', () => {
		expect(parseDirection('bottom-left')).toEqual({ axis: 'vertical', align: 'start' });
	});

	it('parses "bottom-right" as vertical end', () => {
		expect(parseDirection('bottom-right')).toEqual({ axis: 'vertical', align: 'end' });
	});

	it('parses "left" as horizontal center', () => {
		expect(parseDirection('left')).toEqual({ axis: 'horizontal', align: 'center' });
	});

	it('parses "right" as horizontal center', () => {
		expect(parseDirection('right')).toEqual({ axis: 'horizontal', align: 'center' });
	});
});

describe('getPositionStyle', () => {
	it('positions "top" with bottom: 100%, centered', () => {
		const style = getPositionStyle('top');
		expect(style.bottom).toBe('100%');
		expect(style.left).toBe('50%');
		expect(style.transform).toBe('translateX(-50%)');
		expect(style.padding).toBe('8px 0');
	});

	it('positions "bottom" with top: 100%, centered', () => {
		const style = getPositionStyle('bottom');
		expect(style.top).toBe('100%');
		expect(style.left).toBe('50%');
		expect(style.transform).toBe('translateX(-50%)');
	});

	it('positions "left" with right: 100%, vertically centered', () => {
		const style = getPositionStyle('left');
		expect(style.right).toBe('100%');
		expect(style.top).toBe('50%');
		expect(style.transform).toBe('translateY(-50%)');
		expect(style.padding).toBe('0 8px');
	});

	it('positions "right" with left: 100%, vertically centered', () => {
		const style = getPositionStyle('right');
		expect(style.left).toBe('100%');
		expect(style.top).toBe('50%');
		expect(style.transform).toBe('translateY(-50%)');
	});

	it('positions "top-left" aligned to start', () => {
		const style = getPositionStyle('top-left');
		expect(style.bottom).toBe('100%');
		expect(style.left).toBe(0);
		expect(style.transform).toBeUndefined();
	});

	it('positions "top-right" aligned to end', () => {
		const style = getPositionStyle('top-right');
		expect(style.bottom).toBe('100%');
		expect(style.right).toBe(0);
		expect(style.left).toBeUndefined();
	});

	it('positions "bottom-left" with top: 100%, aligned start', () => {
		const style = getPositionStyle('bottom-left');
		expect(style.top).toBe('100%');
		expect(style.left).toBe(0);
	});

	it('positions "bottom-right" with top: 100%, aligned end', () => {
		const style = getPositionStyle('bottom-right');
		expect(style.top).toBe('100%');
		expect(style.right).toBe(0);
	});
});

describe('autoPosition', () => {
	const mockRect = (overrides: Partial<DOMRect> = {}): DOMRect => ({
		top: 200,
		bottom: 240,
		left: 400,
		right: 440,
		width: 40,
		height: 40,
		x: 400,
		y: 200,
		toJSON: () => {},
		...overrides,
	});

	beforeEach(() => {
		vi.stubGlobal('innerWidth', 1024);
		vi.stubGlobal('innerHeight', 768);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('defaults to top-center when element is centered', () => {
		const result = autoPosition(mockRect());
		expect(result.position).toBe('top');
		expect(result.align).toBe('center');
	});

	it('flips to bottom when element is near the top edge', () => {
		const result = autoPosition(mockRect({ top: 10, bottom: 50 }));
		expect(result.position).toBe('bottom');
	});

	it('stays top when element is near the bottom edge', () => {
		const result = autoPosition(mockRect({ top: 700, bottom: 750 }));
		expect(result.position).toBe('top');
	});

	it('uses right position when element is near the left edge', () => {
		const result = autoPosition(mockRect({ left: 10, right: 50 }));
		expect(result.position).toBe('right');
	});

	it('uses left position when element is near the right edge', () => {
		const result = autoPosition(mockRect({ left: 990, right: 1020 }));
		expect(result.position).toBe('left');
	});

	it('aligns start when element center is near left edge', () => {
		const result = autoPosition(mockRect({ left: 20, right: 60, width: 40 }));
		expect(result.align).toBe('start');
	});

	it('aligns end when element center is near right edge', () => {
		const result = autoPosition(mockRect({ left: 960, right: 1000, width: 40 }));
		expect(result.align).toBe('end');
	});

	it('aligns center for elements in the middle', () => {
		const result = autoPosition(mockRect({ left: 400, right: 440, width: 40 }));
		expect(result.align).toBe('center');
	});

	it('prioritizes vertical flip over horizontal when near top-left corner', () => {
		const result = autoPosition(mockRect({ top: 10, bottom: 50, left: 10, right: 50 }));
		expect(result.position).toBe('bottom');
	});
});
