import { ALL_VALUE } from '../config/constants';

export function resolveMultiSelect(
	optionValue: string,
	currentValues: string[],
	includeAll: boolean,
): string[] {
	if (optionValue === ALL_VALUE) {
		return [ALL_VALUE];
	}

	const current = currentValues.filter((v) => v !== ALL_VALUE);
	const isSelected = current.includes(optionValue);

	let next: string[];
	if (isSelected) {
		next = current.filter((v) => v !== optionValue);
	} else {
		next = [...current, optionValue];
	}

	if (next.length === 0 && includeAll) {
		return [ALL_VALUE];
	}

	return next;
}
