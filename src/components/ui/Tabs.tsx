import { useId, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import type { Accent } from './Button';
import styles from './Tabs.module.css';

export interface Tab {
  label: string;
  value: string;
  disabled?: boolean;
}

interface TabsProps {
  tabs: Tab[];
  value: string;
  onChange: (value: string) => void;
  accent?: Accent;
}

function findNextEnabled(tabs: Tab[], fromIndex: number, step: 1 | -1): number {
  const len = tabs.length;
  let next = fromIndex;
  for (let i = 0; i < len; i++) {
    next = (next + step + len) % len;
    if (!tabs[next].disabled) return next;
  }
  return fromIndex;
}

export default function Tabs({ tabs, value, onChange, accent = 'teal' }: TabsProps) {
  const id = useId();
  const activeIndex = tabs.findIndex((t) => t.value === value);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    let nextIndex = activeIndex;
    if (e.key === 'ArrowRight') nextIndex = findNextEnabled(tabs, activeIndex, 1);
    else if (e.key === 'ArrowLeft') nextIndex = findNextEnabled(tabs, activeIndex, -1);
    else if (e.key === 'Home') nextIndex = tabs.findIndex((t) => !t.disabled);
    else if (e.key === 'End') {
      for (let i = tabs.length - 1; i >= 0; i--) {
        if (!tabs[i].disabled) { nextIndex = i; break; }
      }
    }
    if (nextIndex >= 0 && nextIndex !== activeIndex) onChange(tabs[nextIndex].value);
  };

  return (
    <div className={styles.tabs} role="tablist">
      {tabs.map((tab) => {
        const isActive = tab.value === value;
        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={`${styles.tab} ${isActive ? styles.active : ''} ${tab.disabled ? styles.disabled : ''}`}
            data-accent={accent}
            onClick={() => onChange(tab.value)}
            onKeyDown={handleKeyDown}
            disabled={tab.disabled}
            type="button"
          >
            {tab.label}
            {isActive && (
              <motion.div
                className={styles.underline}
                layoutId={`${id}-underline`}
                data-accent={accent}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
