import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Size } from './Button';
import TextField from './TextField';
import styles from './AutoComplete.module.css';

interface AutoCompleteProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  size?: Size;
  className?: string;
}

export default function AutoComplete({
  label,
  placeholder,
  value,
  onChange,
  options,
  size = 'md',
  className,
}: AutoCompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (!value) return options;
    const lower = value.toLowerCase();
    return options.filter((opt) => opt.toLowerCase().includes(lower));
  }, [value, options]);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, []);

  return (
    <div ref={wrapperRef} className={`${styles.wrapper} ${className ?? ''}`}>
      <TextField
        label={label}
        placeholder={placeholder}
        value={value}
        size={size}
        onChange={(v) => {
          onChange(v);
          setIsOpen(true);
        }}
      />
      <AnimatePresence>
        {isOpen && filtered.length > 0 && (
          <motion.div
            className={styles.dropdown}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {filtered.map((option) => (
              <div
                key={option}
                className={styles.option}
                onMouseDown={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
              >
                {option}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
