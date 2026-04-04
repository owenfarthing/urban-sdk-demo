import type { Accent } from './Button';
import { autoFormat } from '../../lib/utils';
import styles from './Property.module.css';
import type { AutoFormatDataType } from '../../types/types';

interface PropertyProps {
	label: string;
	value: string | number | boolean;
	dataType?: AutoFormatDataType;
	accent?: Accent;
	href?: string;
	labelFormatter?: (label: string) => string;
	valueFormatter?: (value: string | number | boolean) => string;
}
export default function Property({
	label,
	value,
	dataType = 'text',
	accent,
	href,
	labelFormatter,
	valueFormatter,
}: PropertyProps) {
	const displayLabel = labelFormatter ? labelFormatter(label) : label;
	const displayValue = valueFormatter ? valueFormatter(value) : autoFormat(value, dataType);

	return (
		<div className={styles.property}>
			<span className={styles.label}>{displayLabel}</span>
			{href ? (
				<a
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					className={`${styles.value} ${styles.link} ${accent ? styles[accent] : ''}`}
				>
					{displayValue}
				</a>
			) : (
				<span className={`${styles.value} ${accent ? styles[accent] : ''}`}>{displayValue}</span>
			)}
		</div>
	);
}
