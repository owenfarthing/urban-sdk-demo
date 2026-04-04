import { motion } from 'motion/react';
import { grid } from 'ldrs';
import styles from './LoadingIndicator.module.css';

grid.register();

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'l-grid': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        size?: string;
        speed?: string;
        color?: string;
      };
    }
  }
}

interface LoadingIndicatorProps {
  message?: string;
}

export default function LoadingIndicator({ message }: LoadingIndicatorProps) {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <l-grid size="60" speed="1.5" color="var(--accent-teal)" />
      {message && <span className={styles.message}>{message}</span>}
    </motion.div>
  );
}
