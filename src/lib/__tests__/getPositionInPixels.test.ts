import { describe, it, expect } from 'vitest';
import { getPositionInPixels } from '../positionUtils';

// Fixed anchor at (500, 300), 40×40 size
const anchor = {
	top: 300,
	bottom: 340,
	left: 500,
	right: 540,
	width: 40,
	height: 40,
};

const popper = { width: 200, height: 100 };

describe('getPositionInPixels — vertical base positions', () => {
	describe('top (center aligned)', () => {
		it('positions popper above the anchor with 8px offset', () => {
			const result = getPositionInPixels(anchor, popper, 'top');
			// top = anchor.top - popper.height - 8 = 300 - 100 - 8 = 192
			expect(result.top).toBe(192);
		});

		it('centers the popper horizontally on the anchor', () => {
			const result = getPositionInPixels(anchor, popper, 'top');
			// left = anchor.left + anchor.width/2 - popper.width/2 = 500 + 20 - 100 = 420
			expect(result.left).toBe(420);
		});

		it('sets transform origin to bottom center', () => {
			expect(getPositionInPixels(anchor, popper, 'top').transformOrigin).toBe('center bottom');
		});
	});

	describe('bottom (center aligned)', () => {
		it('positions popper below the anchor with 8px offset', () => {
			const result = getPositionInPixels(anchor, popper, 'bottom');
			// top = anchor.bottom + 8 = 340 + 8 = 348
			expect(result.top).toBe(348);
		});

		it('centers the popper horizontally on the anchor', () => {
			expect(getPositionInPixels(anchor, popper, 'bottom').left).toBe(420);
		});

		it('sets transform origin to top center', () => {
			expect(getPositionInPixels(anchor, popper, 'bottom').transformOrigin).toBe('center top');
		});
	});
});

describe('getPositionInPixels — vertical with start alignment', () => {
	describe('top-left', () => {
		it('aligns popper left edge with anchor left edge', () => {
			expect(getPositionInPixels(anchor, popper, 'top-left').left).toBe(500);
		});

		it('positions above the anchor', () => {
			expect(getPositionInPixels(anchor, popper, 'top-left').top).toBe(192);
		});

		it('sets transform origin to bottom left', () => {
			expect(getPositionInPixels(anchor, popper, 'top-left').transformOrigin).toBe('left bottom');
		});
	});

	describe('bottom-left', () => {
		it('aligns popper left edge with anchor left edge', () => {
			expect(getPositionInPixels(anchor, popper, 'bottom-left').left).toBe(500);
		});

		it('positions below the anchor', () => {
			expect(getPositionInPixels(anchor, popper, 'bottom-left').top).toBe(348);
		});

		it('sets transform origin to top left', () => {
			expect(getPositionInPixels(anchor, popper, 'bottom-left').transformOrigin).toBe('left top');
		});
	});
});

describe('getPositionInPixels — vertical with end alignment', () => {
	describe('top-right', () => {
		it('aligns popper right edge with anchor right edge', () => {
			// left = anchor.right - popper.width = 540 - 200 = 340
			expect(getPositionInPixels(anchor, popper, 'top-right').left).toBe(340);
		});

		it('positions above the anchor', () => {
			expect(getPositionInPixels(anchor, popper, 'top-right').top).toBe(192);
		});

		it('sets transform origin to bottom right', () => {
			expect(getPositionInPixels(anchor, popper, 'top-right').transformOrigin).toBe('right bottom');
		});
	});

	describe('bottom-right', () => {
		it('aligns popper right edge with anchor right edge', () => {
			expect(getPositionInPixels(anchor, popper, 'bottom-right').left).toBe(340);
		});

		it('positions below the anchor', () => {
			expect(getPositionInPixels(anchor, popper, 'bottom-right').top).toBe(348);
		});

		it('sets transform origin to top right', () => {
			expect(getPositionInPixels(anchor, popper, 'bottom-right').transformOrigin).toBe('right top');
		});
	});
});

describe('getPositionInPixels — horizontal positions', () => {
	describe('left', () => {
		it('positions popper to the left of the anchor with 8px offset', () => {
			// left = anchor.left - popper.width - 8 = 500 - 200 - 8 = 292
			expect(getPositionInPixels(anchor, popper, 'left').left).toBe(292);
		});

		it('vertically centers the popper on the anchor', () => {
			// top = anchor.top + anchor.height/2 - popper.height/2 = 300 + 20 - 50 = 270
			expect(getPositionInPixels(anchor, popper, 'left').top).toBe(270);
		});

		it('sets transform origin to center right', () => {
			expect(getPositionInPixels(anchor, popper, 'left').transformOrigin).toBe('center right');
		});

		it('vertically centers when popper is taller than anchor', () => {
			const tallPopper = { width: 200, height: 300 };
			const result = getPositionInPixels(anchor, tallPopper, 'left');
			// 300 + 20 - 150 = 170
			expect(result.top).toBe(170);
		});

		it('vertically centers when popper is shorter than anchor', () => {
			const tallAnchor = { ...anchor, top: 100, bottom: 400, height: 300 };
			const result = getPositionInPixels(tallAnchor, popper, 'left');
			// 100 + 150 - 50 = 200
			expect(result.top).toBe(200);
		});
	});

	describe('right', () => {
		it('positions popper to the right of the anchor with 8px offset', () => {
			// left = anchor.right + 8 = 540 + 8 = 548
			expect(getPositionInPixels(anchor, popper, 'right').left).toBe(548);
		});

		it('vertically centers the popper on the anchor', () => {
			expect(getPositionInPixels(anchor, popper, 'right').top).toBe(270);
		});

		it('sets transform origin to center left', () => {
			expect(getPositionInPixels(anchor, popper, 'right').transformOrigin).toBe('center left');
		});
	});
});

describe('getPositionInPixels — edge cases', () => {
	it('handles popper wider than anchor (center align)', () => {
		const narrowAnchor = { ...anchor, left: 500, right: 520, width: 20 };
		const widePopper = { width: 300, height: 100 };
		// 500 + 10 - 150 = 360
		expect(getPositionInPixels(narrowAnchor, widePopper, 'bottom').left).toBe(360);
	});

	it('handles popper wider than anchor (end align)', () => {
		const narrowAnchor = { ...anchor, left: 500, right: 520, width: 20 };
		const widePopper = { width: 300, height: 100 };
		// 520 - 300 = 220
		expect(getPositionInPixels(narrowAnchor, widePopper, 'bottom-right').left).toBe(220);
	});

	it('handles popper narrower than anchor (end align)', () => {
		const wideAnchor = { ...anchor, left: 400, right: 700, width: 300 };
		const smallPopper = { width: 80, height: 50 };
		// 700 - 80 = 620
		expect(getPositionInPixels(wideAnchor, smallPopper, 'bottom-right').left).toBe(620);
	});

	it('handles zero-size popper', () => {
		const result = getPositionInPixels(anchor, { width: 0, height: 0 }, 'bottom');
		// anchor center: 500 + 20 - 0 = 520
		expect(result.left).toBe(520);
		expect(result.top).toBe(348);
	});

	it('handles zero-size anchor', () => {
		const zeroAnchor = { top: 300, bottom: 300, left: 500, right: 500, width: 0, height: 0 };
		const result = getPositionInPixels(zeroAnchor, popper, 'bottom');
		// 500 + 0 - 100 = 400
		expect(result.left).toBe(400);
		expect(result.top).toBe(308);
	});

	it('handles 1×1 anchor', () => {
		const tinyAnchor = { top: 300, bottom: 301, left: 500, right: 501, width: 1, height: 1 };
		const result = getPositionInPixels(tinyAnchor, popper, 'bottom');
		// 500 + 0.5 - 100 = 400.5
		expect(result.left).toBe(400.5);
	});

	it('handles anchor at origin (0, 0)', () => {
		const zeroAnchor = { top: 0, bottom: 40, left: 0, right: 40, width: 40, height: 40 };
		const result = getPositionInPixels(zeroAnchor, popper, 'bottom-left');
		expect(result.left).toBe(0);
		expect(result.top).toBe(48);
	});

	it('produces negative top when anchor is near viewport top', () => {
		const topAnchor = { top: 10, bottom: 50, left: 500, right: 540, width: 40, height: 40 };
		// 10 - 100 - 8 = -98
		expect(getPositionInPixels(topAnchor, popper, 'top').top).toBe(-98);
	});

	it('produces negative left when anchor is near viewport left', () => {
		const leftAnchor = { top: 300, bottom: 340, left: 10, right: 50, width: 40, height: 40 };
		// 10 - 200 - 8 = -198
		expect(getPositionInPixels(leftAnchor, popper, 'left').left).toBe(-198);
	});

	it('handles anchor with negative coordinates (scrolled off-screen)', () => {
		const offscreenAnchor = { top: -100, bottom: -60, left: -200, right: -160, width: 40, height: 40 };
		const result = getPositionInPixels(offscreenAnchor, popper, 'bottom');
		// -60 + 8 = -52
		expect(result.top).toBe(-52);
		// -200 + 20 - 100 = -280
		expect(result.left).toBe(-280);
	});

	it('handles popper larger than typical viewport', () => {
		const hugePopper = { width: 2000, height: 1500 };
		const result = getPositionInPixels(anchor, hugePopper, 'bottom');
		// 500 + 20 - 1000 = -480
		expect(result.left).toBe(-480);
		expect(result.top).toBe(348);
	});

	it('handles fractional anchor dimensions', () => {
		const fracAnchor = { top: 100.5, bottom: 150.5, left: 200.5, right: 250.5, width: 50, height: 50 };
		const result = getPositionInPixels(fracAnchor, { width: 100, height: 100 }, 'bottom');
		// 200.5 + 25 - 50 = 175.5
		expect(result.left).toBe(175.5);
		// 150.5 + 8 = 158.5
		expect(result.top).toBe(158.5);
	});

	it('handles fractional popper dimensions', () => {
		const result = getPositionInPixels(anchor, { width: 200.5, height: 100.5 }, 'bottom');
		// 500 + 20 - 100.25 = 419.75
		expect(result.left).toBe(419.75);
		// 340 + 8 = 348
		expect(result.top).toBe(348);
	});

	it('applies consistent 8px offset for all vertical placements', () => {
		expect(getPositionInPixels(anchor, popper, 'top').top).toBe(anchor.top - popper.height - 8);
		expect(getPositionInPixels(anchor, popper, 'bottom').top).toBe(anchor.bottom + 8);
		expect(getPositionInPixels(anchor, popper, 'top-left').top).toBe(anchor.top - popper.height - 8);
		expect(getPositionInPixels(anchor, popper, 'bottom-right').top).toBe(anchor.bottom + 8);
	});

	it('applies consistent 8px offset for horizontal placements', () => {
		expect(getPositionInPixels(anchor, popper, 'left').left).toBe(anchor.left - popper.width - 8);
		expect(getPositionInPixels(anchor, popper, 'right').left).toBe(anchor.right + 8);
	});

	it('does not mutate the anchor input', () => {
		const snapshot = { ...anchor };
		getPositionInPixels(anchor, popper, 'bottom-right');
		expect(anchor).toEqual(snapshot);
	});

	it('does not mutate the popper input', () => {
		const snapshot = { ...popper };
		getPositionInPixels(anchor, popper, 'bottom-right');
		expect(popper).toEqual(snapshot);
	});
});
