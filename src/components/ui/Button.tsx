import { forwardRef } from 'react';
import { motion } from 'motion/react';
import type { ReactNode, Ref } from 'react';
import Tooltip from './Tooltip';
import styles from './Button.module.css';

export type Accent = 'teal' | 'periwinkle' | 'steel' | 'peach';
export type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: 'filled' | 'outlined';
  accent?: Accent;
  size?: Size;
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
  tooltip?: string;
  tooltipDelay?: number;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

export default forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'filled',
    accent = 'teal',
    size = 'md',
    onClick,
    disabled = false,
    children,
    tooltip,
    tooltipDelay = 300,
    className,
  },
  ref,
) {
  const button = (
    <motion.button
      ref={ref}
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className ?? ''}`}
      data-accent={accent}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.button>
  );

  if (tooltip) {
    return <Tooltip content={tooltip} delay={tooltipDelay}>{button}</Tooltip>;
  }

  return button;
});
