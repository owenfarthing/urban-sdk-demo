import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Direction } from '../../types/types';
import { ALL_VALUE } from '../../config/constants';
import { ChevronIcon, CheckIcon } from '../icons';
import Tooltip from './Tooltip';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label?: string;
  icon?: ReactNode;
}

interface SelectProps {
  options: SelectOption[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multi?: boolean;
  includeAll?: boolean;
  allLabel?: string;
  placeholder?: string;
  label?: string;
  menuAlign?: 'left' | 'center' | 'right';
  disabled?: boolean;
  tooltip?: string;
  tooltipDelay?: number;
  tooltipDirection?: Direction;
  renderValue?: (selected: SelectOption[]) => ReactNode;
  className?: string;
}


export default function Select({
  options: rawOptions,
  value,
  onChange,
  multi = false,
  includeAll = false,
  allLabel = 'All',
  placeholder = 'Select...',
  label,
  menuAlign = 'left',
  disabled = false,
  tooltip,
  tooltipDelay = 300,
  tooltipDirection,
  renderValue,
  className,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const options = useMemo(() => {
    if (includeAll) return [{ value: ALL_VALUE, label: allLabel }, ...rawOptions];
    return rawOptions;
  }, [rawOptions, includeAll, allLabel]);

  const selectedValues = useMemo(() => {
    if (multi) return Array.isArray(value) ? value : [value];
    return Array.isArray(value) ? value : [value];
  }, [value, multi]);

  const isAllSelected = selectedValues.includes(ALL_VALUE);

  const selectedOptions = useMemo(
    () => options.filter((o) => selectedValues.includes(o.value)),
    [options, selectedValues],
  );

  const displayText = useMemo(() => {
    if (renderValue) return renderValue(selectedOptions);
    if (selectedOptions.length === 0) return placeholder;
    if (isAllSelected) return allLabel;
    if (selectedOptions.length === 1) return selectedOptions[0].label ?? selectedOptions[0].value;
    return `${selectedOptions.length} selected`;
  }, [selectedOptions, renderValue, placeholder, isAllSelected, allLabel]);

  const handleSelect = (optionValue: string) => {
    if (!multi) {
      onChange(optionValue);
      setOpen(false);
      return;
    }

    // Multi-select logic
    if (optionValue === ALL_VALUE) {
      onChange([ALL_VALUE]);
      return;
    }

    const current = selectedValues.filter((v) => v !== ALL_VALUE);
    const isSelected = current.includes(optionValue);
    let next: string[];

    if (isSelected) {
      next = current.filter((v) => v !== optionValue);
    } else {
      next = [...current, optionValue];
    }

    // If nothing selected, fall back to All
    if (next.length === 0 && includeAll) {
      onChange([ALL_VALUE]);
    } else {
      onChange(next);
    }
  };

  const isOptionSelected = (optionValue: string) => {
    if (optionValue === ALL_VALUE) return isAllSelected;
    return selectedValues.includes(optionValue);
  };

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, []);

  const trigger = (
    <button className={styles.trigger} onClick={() => !disabled && setOpen((v) => !v)} disabled={disabled} type="button">
      <span className={styles.triggerText}>{displayText}</span>
      <ChevronIcon className={styles.chevron} />
    </button>
  );

  return (
    <div ref={wrapperRef} className={`${styles.wrapper} ${className ?? ''}`}>
      {label && <label className={styles.label}>{label}</label>}
      {tooltip ? <Tooltip content={tooltip} delay={tooltipDelay} direction={tooltipDirection}>{trigger}</Tooltip> : trigger}
      <AnimatePresence>
        {open && (
          <motion.div
            className={`${styles.dropdown} ${styles[`align_${menuAlign}`]}`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {options.map((option) => {
              const selected = isOptionSelected(option.value);
              return (
                <div
                  key={option.value}
                  className={`${styles.option} ${selected ? styles.optionSelected : ''}`}
                  onMouseDown={() => handleSelect(option.value)}
                >
                  {multi && (
                    <span className={`${styles.checkbox} ${selected ? styles.checkboxChecked : ''}`}>
                      {selected && <CheckIcon className={styles.checkIcon} />}
                    </span>
                  )}
                  {option.icon && <span className={styles.optionIcon}>{option.icon}</span>}
                  <span className={styles.optionText}>{option.label ?? option.value}</span>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
