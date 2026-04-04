import type { Accent } from './Button';
import { formatAmount, formatInteger, formatDate } from '../../lib/utils';
import styles from './Property.module.css';

type DataType = 'amount' | 'integer' | 'date' | 'text';

interface PropertyProps {
  label: string;
  value: string | number | boolean;
  dataType?: DataType;
  accent?: Accent;
  href?: string;
  labelFormatter?: (label: string) => string;
  valueFormatter?: (value: string | number | boolean) => string;
}

export function autoFormat(value: string | number | boolean, dataType: DataType): string {
  if (dataType === 'amount' && typeof value === 'number') return formatAmount(value);
  if (dataType === 'integer' && typeof value === 'number') return formatInteger(value);
  if (dataType === 'date' && (typeof value === 'string' || typeof value === 'number')) return formatDate(value);
  return String(value);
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
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${styles.value} ${styles.link} ${accent ? styles[accent] : ''}`}>{displayValue}</a>
      ) : (
        <span className={`${styles.value} ${accent ? styles[accent] : ''}`}>{displayValue}</span>
      )}
    </div>
  );
}
