import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps {
  variant?: 'floating' | 'outlined';
  children: ReactNode;
  className?: string;
  padding?: string | number;
}

export default function Card({
  variant = 'floating',
  children,
  className,
  padding = 16,
}: CardProps) {
  return (
    <motion.div
      className={`${styles.card} ${styles[variant]} ${className ?? ''}`}
      style={{ padding }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
