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

export function parseDirection(dir: Direction): { axis: 'vertical' | 'horizontal'; align: Align } {
	if (dir === 'left' || dir === 'right') return { axis: 'horizontal', align: 'center' };
	if (dir.endsWith('-left')) return { axis: 'vertical', align: 'start' };
	if (dir.endsWith('-right')) return { axis: 'vertical', align: 'end' };
	return { axis: 'vertical', align: 'center' };
}

export function getPositionStyle(direction: Direction): Record<string, string | number> {
	const { axis, align } = parseDirection(direction);
	const base = direction.startsWith('top') ? 'top' : direction.startsWith('bottom') ? 'bottom' : direction;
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

export function autoPosition(rect: DOMRect): { position: 'top' | 'bottom' | 'left' | 'right'; align: Align } {
	let position: 'top' | 'bottom' | 'left' | 'right';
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
