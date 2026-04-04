import { forwardRef, useId } from 'react';
import type { Size } from './Button';
import styles from './TextField.module.css';

interface TextFieldProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  size?: Size;
  disabled?: boolean;
  className?: string;
}

export default forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    label,
    placeholder,
    value,
    onChange,
    type = 'text',
    size = 'md',
    disabled = false,
    className,
  },
  ref,
) {
  const inputId = useId();
  return (
    <div className={`${styles.wrapper} ${className ?? ''}`}>
      {label && <label htmlFor={inputId} className={`${styles.label} ${styles[`label_${size}`]}`}>{label}</label>}
      <input
        ref={ref}
        id={inputId}
        className={`${styles.input} ${styles[size]}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />
    </div>
  );
});
