import type { ReactNode } from 'react';
import ThemeToggle from './ThemeToggle';
import styles from './AppHeader.module.css';

interface AppHeaderProps {
	left?: ReactNode;
	right?: ReactNode;
}

export default function AppHeader({ left, right }: AppHeaderProps) {
	return (
		<header className={styles.header}>
			<div className={styles.left}>{left}</div>
			<div className={styles.right}>
				{right}
				<ThemeToggle />
			</div>
		</header>
	);
}
