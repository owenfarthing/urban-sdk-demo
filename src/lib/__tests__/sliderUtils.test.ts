import { describe, it, expect } from 'vitest';
import { resolveSliderValueFromRatio, stepSliderValue } from '../sliderUtils';

describe('resolveSliderValueFromRatio', () => {
	const bounds = { min: 0, max: 100, step: 1 };

	it('returns min at ratio 0', () => {
		expect(resolveSliderValueFromRatio(0, bounds)).toBe(0);
	});

	it('returns max at ratio 1', () => {
		expect(resolveSliderValueFromRatio(1, bounds)).toBe(100);
	});

	it('returns midpoint at ratio 0.5', () => {
		expect(resolveSliderValueFromRatio(0.5, bounds)).toBe(50);
	});

	it('clamps negative ratios to min', () => {
		expect(resolveSliderValueFromRatio(-0.5, bounds)).toBe(0);
	});

	it('clamps ratios above 1 to max', () => {
		expect(resolveSliderValueFromRatio(1.5, bounds)).toBe(100);
	});

	it('quantizes to step size', () => {
		expect(resolveSliderValueFromRatio(0.27, { min: 0, max: 100, step: 10 })).toBe(30);
	});

	it('handles custom min/max ranges', () => {
		expect(resolveSliderValueFromRatio(0.5, { min: 50, max: 150, step: 1 })).toBe(100);
	});

	it('handles fractional steps', () => {
		expect(resolveSliderValueFromRatio(0.5, { min: 0, max: 1, step: 0.1 })).toBe(0.5);
	});

	it('handles negative min', () => {
		expect(resolveSliderValueFromRatio(0.5, { min: -100, max: 100, step: 1 })).toBe(0);
	});

	it('clamps stepped value to max', () => {
		expect(resolveSliderValueFromRatio(1, { min: 0, max: 95, step: 10 })).toBe(95);
	});
});

describe('stepSliderValue', () => {
	const bounds = { min: 0, max: 100, step: 1 };

	it('increments by step when direction is 1', () => {
		expect(stepSliderValue(50, 1, bounds)).toBe(51);
	});

	it('decrements by step when direction is -1', () => {
		expect(stepSliderValue(50, -1, bounds)).toBe(49);
	});

	it('respects custom step', () => {
		expect(stepSliderValue(50, 1, { min: 0, max: 100, step: 10 })).toBe(60);
		expect(stepSliderValue(50, -1, { min: 0, max: 100, step: 10 })).toBe(40);
	});

	it('clamps to max when stepping up', () => {
		expect(stepSliderValue(100, 1, bounds)).toBe(100);
	});

	it('clamps to min when stepping down', () => {
		expect(stepSliderValue(0, -1, bounds)).toBe(0);
	});

	it('handles fractional steps', () => {
		expect(stepSliderValue(0.5, 1, { min: 0, max: 1, step: 0.1 })).toBeCloseTo(0.6);
	});

	it('clamps fractional to max', () => {
		expect(stepSliderValue(0.95, 1, { min: 0, max: 1, step: 0.1 })).toBe(1);
	});

	it('handles negative ranges', () => {
		expect(stepSliderValue(-50, 1, { min: -100, max: 0, step: 5 })).toBe(-45);
		expect(stepSliderValue(-100, -1, { min: -100, max: 0, step: 5 })).toBe(-100);
	});
});
