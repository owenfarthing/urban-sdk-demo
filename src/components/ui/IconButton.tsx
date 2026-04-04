import { forwardRef, type MouseEventHandler, type Ref } from 'react';
import { motion, type Transition, type TargetAndTransition } from 'motion/react';
import type { ReactNode } from 'react';
import type { Direction } from '../../types/types';
import type { Accent, Size } from './Button';
import Tooltip from './Tooltip';
import styles from './IconButton.module.css';

const SIZE_MAP = { sm: 30, md: 40, lg: 50 } as const;

interface IconButtonProps {
  variant?: 'filled' | 'outlined';
  accent?: Accent | 'grayscale' | 'primary';
  size?: Size;
  shape?: 'circle' | 'square';
  active?: boolean;
  icon: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  tooltip?: string;
  tooltipDelay?: number;
  tooltipDirection?: Direction;
  'aria-label'?: string;
  animation?: { animate: TargetAndTransition; transition?: Transition };
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

export default forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    variant = 'filled',
    accent = 'teal',
    size = 'md',
    shape = 'circle',
    active = false,
    icon,
    onClick,
    disabled = false,
    tooltip,
    tooltipDelay = 300,
    tooltipDirection,
    'aria-label': ariaLabel,
    animation,
    className,
  },
  ref,
) {
  const px = SIZE_MAP[size];

  const button = (
    <motion.button
      ref={ref}
      className={`${styles.iconButton} ${styles[variant]} ${styles[shape]} ${active ? styles.active : ''} ${className ?? ''}`}
      data-accent={accent}
      aria-label={ariaLabel || tooltip || undefined}
      onClick={onClick}
      disabled={disabled}
      style={{ width: px, height: px }}
      animate={animation?.animate}
      transition={animation?.transition}
      whileHover={disabled ? undefined : { scale: 1.08, transition: { duration: 0.15 } }}
      whileTap={disabled ? undefined : { scale: 0.92, transition: { duration: 0.1 } }}
    >
      {icon}
    </motion.button>
  );

  if (tooltip != null) {
    return <Tooltip content={tooltip} delay={tooltipDelay} direction={tooltipDirection}>{button}</Tooltip>;
  }

  return button;
});
