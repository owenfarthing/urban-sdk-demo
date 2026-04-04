import { useState } from 'react';
import { ImageIcon } from '../icons';
import styles from './Image.module.css';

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
				<ImageIcon className={styles.fallbackIcon} />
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
