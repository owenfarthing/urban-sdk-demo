import { Link } from 'react-router';
import Card from '../components/ui/Card';
import styles from './NotFound.module.css';

export default function NotFound() {
	return (
		<div className={styles.wrapper}>
			<Card variant="outlined" padding={32}>
				<div className={styles.content}>
					<h2 className={styles.title}>This page does not exist.</h2>
					<Link to="/home" className={styles.link}>
						Go to Home
					</Link>
				</div>
			</Card>
		</div>
	);
}
