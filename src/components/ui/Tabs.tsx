import { useId } from 'react';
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

export default function Tabs({ tabs, value, onChange, accent = 'teal' }: TabsProps) {
  const id = useId();
  return (
    <div className={styles.tabs} role="tablist">
      {tabs.map((tab) => {
        const isActive = tab.value === value;
        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={isActive}
            className={`${styles.tab} ${isActive ? styles.active : ''} ${tab.disabled ? styles.disabled : ''}`}
            data-accent={accent}
            onClick={() => onChange(tab.value)}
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
