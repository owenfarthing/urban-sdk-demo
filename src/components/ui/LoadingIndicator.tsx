import { motion } from 'motion/react';
import { grid } from 'ldrs';
import styles from './LoadingIndicator.module.css';
import { Grid } from 'ldrs/react';
import 'ldrs/react/Grid.css';

grid.register();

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
			<Grid size="60" speed="1.5" color="var(--accent-teal)" />
			{message && <span className={styles.message}>{message}</span>}
		</motion.div>
	);
}
