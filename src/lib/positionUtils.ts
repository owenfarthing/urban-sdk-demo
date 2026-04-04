import type { Direction, Align } from '../types/types';

export const DIRECTION_OFFSET: Record<Direction, { x: number; y: number }> = {
	top: { x: 0, y: -1 },
	'top-left': { x: 0, y: -1 },
	'top-right': { x: 0, y: -1 },
	bottom: { x: 0, y: 1 },
	'bottom-left': { x: 0, y: 1 },
	'bottom-right': { x: 0, y: 1 },
	left: { x: -1, y: 0 },
	right: { x: 1, y: 0 },
};

export type BasePlacement = 'top' | 'bottom' | 'left' | 'right';

export function getBasePlacement(dir: Direction): BasePlacement {
	if (dir.startsWith('top')) return 'top';
	if (dir.startsWith('bottom')) return 'bottom';
	return dir as BasePlacement;
}

export function parseDirection(dir: Direction): { axis: 'vertical' | 'horizontal'; align: Align } {
	if (dir === 'left' || dir === 'right') return { axis: 'horizontal', align: 'center' };
	if (dir.endsWith('-left')) return { axis: 'vertical', align: 'start' };
	if (dir.endsWith('-right')) return { axis: 'vertical', align: 'end' };
	return { axis: 'vertical', align: 'center' };
}

export function getPositionStyle(direction: Direction): Record<string, string | number> {
	const { axis, align } = parseDirection(direction);
	const base = getBasePlacement(direction);
	const anchorProp = base === 'top' ? 'bottom' : base === 'bottom' ? 'top' : base === 'left' ? 'right' : 'left';

	const style: Record<string, string | number> = { [anchorProp]: '100%' };

	if (axis === 'vertical') {
		style.padding = '8px 0';
		if (align === 'center') {
			style.left = '50%';
			style.transform = 'translateX(-50%)';
		} else if (align === 'start') {
			style.left = 0;
		} else {
			style.right = 0;
		}
	} else {
		style.padding = '0 8px';
		style.top = '50%';
		style.transform = 'translateY(-50%)';
	}

	return style;
}

const PIXEL_OFFSET = 8;

interface Size {
	width: number;
	height: number;
}

interface PixelPosition {
	top: number;
	left: number;
	transformOrigin: string;
}

export function getPositionInPixels(
	anchor: { top: number; left: number; right: number; bottom: number; width: number; height: number },
	popper: Size,
	direction: Direction,
): PixelPosition {
	const { axis, align } = parseDirection(direction);
	const base = getBasePlacement(direction);

	let top = 0;
	let left = 0;
	let transformOrigin = 'center center';

	if (axis === 'vertical') {
		top = base === 'top' ? anchor.top - popper.height - PIXEL_OFFSET : anchor.bottom + PIXEL_OFFSET;

		if (align === 'center') {
			left = anchor.left + anchor.width / 2 - popper.width / 2;
		} else if (align === 'start') {
			left = anchor.left;
		} else {
			left = anchor.right - popper.width;
		}

		const originY = base === 'top' ? 'bottom' : 'top';
		const originX = align === 'center' ? 'center' : align === 'start' ? 'left' : 'right';
		transformOrigin = `${originX} ${originY}`;
	} else {
		top = anchor.top + anchor.height / 2 - popper.height / 2;
		left = base === 'left' ? anchor.left - popper.width - PIXEL_OFFSET : anchor.right + PIXEL_OFFSET;
		transformOrigin = base === 'left' ? 'center right' : 'center left';
	}

	return { top, left, transformOrigin };
}

export function autoPosition(rect: DOMRect): { position: BasePlacement; align: Align } {
	let position: BasePlacement;
	if (rect.top < 40) position = 'bottom';
	else if (rect.bottom > window.innerHeight - 40) position = 'top';
	else if (rect.left < 40 && rect.right < window.innerWidth - 40) position = 'right';
	else if (rect.right > window.innerWidth - 40 && rect.left > 40) position = 'left';
	else position = 'top';

	const centerX = rect.left + rect.width / 2;
	let align: Align;
	if (centerX < 100) align = 'start';
	else if (centerX > window.innerWidth - 100) align = 'end';
	else align = 'center';

	return { position, align };
}
