import { useState } from 'react';
import styles from './Image.module.css';

const ImageIcon = () => (
	<svg
		className={styles.fallbackIcon}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={1.5}
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
		<circle cx="8.5" cy="8.5" r="1.5" />
		<polyline points="21 15 16 10 5 21" />
	</svg>
);

interface ImageProps {
	src: string;
	alt?: string;
	width?: string | number;
	height?: string | number;
	forceFallback?: boolean;
	className?: string;
}

export default function Image({ src, alt = '', width = '100%', height = '100%', forceFallback = false, className }: ImageProps) {
	const [failed, setFailed] = useState(false);

	if (forceFallback || failed || !src) {
		return (
			<div className={`${styles.fallback} ${className ?? ''}`} style={{ width, height }}>
				<ImageIcon />
			</div>
		);
	}

	return (
		<img
			src={src}
			alt={alt}
			className={`${styles.image} ${className ?? ''}`}
			style={{ width, height }}
			onError={() => setFailed(true)}
		/>
	);
}
