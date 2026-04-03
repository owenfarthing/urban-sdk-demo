import { motion, type Transition, type TargetAndTransition } from 'motion/react';
import type { ReactNode } from 'react';
import type { Accent, Size } from './Button';
import Tooltip from './Tooltip';
import styles from './IconButton.module.css';

const SIZE_MAP = { sm: 30, md: 40, lg: 50 } as const;

interface IconButtonProps {
  variant?: 'filled' | 'outlined';
  accent?: Accent | 'grayscale';
  size?: Size;
  shape?: 'circle' | 'square';
  active?: boolean;
  icon: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  tooltip?: string;
  tooltipDelay?: number;
  animation?: { animate: TargetAndTransition; transition?: Transition };
  className?: string;
}

export default function IconButton({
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
  animation,
  className,
}: IconButtonProps) {
  const px = SIZE_MAP[size];

  const button = (
    <motion.button
      className={`${styles.iconButton} ${styles[variant]} ${styles[shape]} ${active ? styles.active : ''} ${className ?? ''}`}
      data-accent={accent}
      onClick={onClick}
      disabled={disabled}
      style={{ width: px, height: px }}
      animate={animation?.animate}
      transition={animation?.transition}
      whileHover={disabled ? undefined : { scale: 1.08 }}
      whileTap={disabled ? undefined : { scale: 0.92 }}
    >
      {icon}
    </motion.button>
  );

  if (tooltip) {
    return <Tooltip content={tooltip} delay={tooltipDelay}>{button}</Tooltip>;
  }

  return button;
}
