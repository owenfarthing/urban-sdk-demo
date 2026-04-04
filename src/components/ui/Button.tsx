import { forwardRef, type MouseEventHandler } from 'react';
import { motion } from 'motion/react';
import type { ReactNode, Ref } from 'react';
import type { Direction } from '../../types/types';
import Tooltip from './Tooltip';
import styles from './Button.module.css';

export type Accent = 'teal' | 'periwinkle' | 'steel' | 'peach';
export type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: 'filled' | 'outlined';
  accent?: Accent | 'grayscale';
  size?: Size;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  children: ReactNode;
  tooltip?: string;
  tooltipDelay?: number;
  tooltipDirection?: Direction;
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
    tooltipDirection,
    className,
  },
  ref,
) {
  const button = (
    <motion.button
      ref={ref}
      type="button"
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
    return <Tooltip content={tooltip} delay={tooltipDelay} direction={tooltipDirection}>{button}</Tooltip>;
  }

  return button;
});
