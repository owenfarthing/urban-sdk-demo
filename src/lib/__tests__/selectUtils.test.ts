import { describe, it, expect } from 'vitest';
import { ALL_VALUE } from '../../config/constants';
import { resolveMultiSelect } from '../selectUtils';

describe('resolveMultiSelect', () => {
	describe('selecting All', () => {
		it('returns [ALL_VALUE] when All is selected', () => {
			expect(resolveMultiSelect(ALL_VALUE, ['a', 'b'], true)).toEqual([ALL_VALUE]);
		});

		it('returns [ALL_VALUE] regardless of current selection', () => {
			expect(resolveMultiSelect(ALL_VALUE, [], true)).toEqual([ALL_VALUE]);
		});

		it('returns [ALL_VALUE] even when includeAll is false', () => {
			expect(resolveMultiSelect(ALL_VALUE, ['a'], false)).toEqual([ALL_VALUE]);
		});

		it('returns [ALL_VALUE] when All is already selected', () => {
			expect(resolveMultiSelect(ALL_VALUE, [ALL_VALUE], true)).toEqual([ALL_VALUE]);
		});
	});

	describe('adding an option', () => {
		it('adds a new option to empty selection', () => {
			const result = resolveMultiSelect('a', [], false);
			expect(result).toEqual(['a']);
		});

		it('adds a new option to existing selection', () => {
			const result = resolveMultiSelect('b', ['a'], false);
			expect(result).toEqual(['a', 'b']);
		});

		it('strips ALL_VALUE when adding a specific option from All state', () => {
			const result = resolveMultiSelect('a', [ALL_VALUE], true);
			expect(result).toEqual(['a']);
			expect(result).not.toContain(ALL_VALUE);
		});

		it('adds to multiple existing selections', () => {
			const result = resolveMultiSelect('c', ['a', 'b'], false);
			expect(result).toEqual(['a', 'b', 'c']);
		});
	});

	describe('removing an option', () => {
		it('removes a selected option', () => {
			const result = resolveMultiSelect('a', ['a', 'b'], false);
			expect(result).toEqual(['b']);
		});

		it('removes the only selected option (includeAll=false)', () => {
			const result = resolveMultiSelect('a', ['a'], false);
			expect(result).toEqual([]);
		});

		it('falls back to All when removing last option with includeAll=true', () => {
			const result = resolveMultiSelect('a', ['a'], true);
			expect(result).toEqual([ALL_VALUE]);
		});

		it('falls back to All when removing last non-All option', () => {
			const result = resolveMultiSelect('b', [ALL_VALUE, 'b'], true);
			// ALL_VALUE is stripped, then 'b' is removed, leaving empty → fallback
			expect(result).toEqual([ALL_VALUE]);
		});

		it('does not fall back to All when other options remain', () => {
			const result = resolveMultiSelect('a', ['a', 'b'], true);
			expect(result).toEqual(['b']);
		});
	});

	describe('edge cases', () => {
		it('handles option that is not in current values (adds it)', () => {
			const result = resolveMultiSelect('new', ['existing'], false);
			expect(result).toEqual(['existing', 'new']);
		});

		it('does not produce duplicate entries', () => {
			const result = resolveMultiSelect('a', ['a'], false);
			expect(result).toEqual([]);
			const result2 = resolveMultiSelect('a', [], false);
			expect(result2).toEqual(['a']);
		});

		it('handles current values containing only ALL_VALUE with includeAll=false', () => {
			const result = resolveMultiSelect('a', [ALL_VALUE], false);
			expect(result).toEqual(['a']);
		});

		it('preserves order of remaining items when removing', () => {
			const result = resolveMultiSelect('b', ['a', 'b', 'c'], false);
			expect(result).toEqual(['a', 'c']);
		});
	});
});
