import { useEffect, useMemo, useRef, useState, useCallback, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Direction } from '../../types/types';
import { ALL_VALUE } from '../../config/constants';
import { resolveMultiSelect } from '../../lib/selectUtils';
import useClickOutside from '../../hooks/useClickOutside';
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
  maxMenuWidth?: number | string;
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
  maxMenuWidth,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const options = useMemo(() => {
    if (includeAll) return [{ value: ALL_VALUE, label: allLabel }, ...rawOptions];
    return rawOptions;
  }, [rawOptions, includeAll, allLabel]);

  const selectedValues = useMemo(
    () => (Array.isArray(value) ? value : [value]),
    [value],
  );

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

    onChange(resolveMultiSelect(optionValue, selectedValues, includeAll));
  };

  const isOptionSelected = (optionValue: string) => {
    if (optionValue === ALL_VALUE) return isAllSelected;
    return selectedValues.includes(optionValue);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
      } else {
        setActiveIndex((i) => Math.min(i + 1, options.length - 1));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (open) setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
      } else if (options[activeIndex]) {
        handleSelect(options[activeIndex].value);
      }
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        setOpen(false);
      }
    } else if (e.key === 'Home') {
      if (open) {
        e.preventDefault();
        setActiveIndex(0);
      }
    } else if (e.key === 'End') {
      if (open) {
        e.preventDefault();
        setActiveIndex(options.length - 1);
      }
    }
  };

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => setActiveIndex(0));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const closeMenu = useCallback(() => setOpen(false), []);
  useClickOutside(wrapperRef, closeMenu);

  const trigger = (
    <button
      className={styles.trigger}
      onClick={() => !disabled && setOpen((v) => !v)}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-label={label ?? placeholder}
    >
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
            style={maxMenuWidth !== undefined ? { maxWidth: maxMenuWidth } : undefined}
            role="listbox"
            aria-multiselectable={multi || undefined}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {options.map((option, i) => {
              const selected = isOptionSelected(option.value);
              const isActive = i === activeIndex;
              return (
                <div
                  key={option.value}
                  role="option"
                  aria-selected={selected}
                  className={`${styles.option} ${selected ? styles.optionSelected : ''} ${isActive ? styles.optionActive : ''}`}
                  onMouseDown={() => handleSelect(option.value)}
                  onMouseEnter={() => setActiveIndex(i)}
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
