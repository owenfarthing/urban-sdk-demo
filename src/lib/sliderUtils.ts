interface SliderBounds {
	min: number;
	max: number;
	step: number;
}

const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), max);

export function resolveSliderValueFromRatio(ratio: number, { min, max, step }: SliderBounds): number {
	const clampedRatio = clamp(ratio, 0, 1);
	const raw = min + clampedRatio * (max - min);
	const stepped = Math.round(raw / step) * step;
	return clamp(stepped, min, max);
}

export function stepSliderValue(current: number, direction: 1 | -1, { min, max, step }: SliderBounds): number {
	const next = current + direction * step;
	return clamp(next, min, max);
}
