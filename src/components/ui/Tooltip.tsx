import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import styles from './Tooltip.module.css';

interface TooltipProps {
	content: string;
	delay?: number;
	children: ReactNode;
}

type Position = 'top' | 'bottom' | 'left' | 'right';
type Align = 'center' | 'start' | 'end';

const POSITION_CLASS: Record<Position, string> = {
	top: styles.top,
	bottom: styles.bottom,
	left: styles.left,
	right: styles.right,
};

const ALIGN_CLASS: Record<Align, string> = {
	center: styles.alignCenter,
	start: styles.alignStart,
	end: styles.alignEnd,
};

export default function Tooltip({ content, delay = 0, children }: TooltipProps) {
	const [visible, setVisible] = useState(false);
	const [position, setPosition] = useState<Position>('top');
	const [align, setAlign] = useState<Align>('center');
	const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
	const wrapperRef = useRef<HTMLDivElement>(null);

	const show = () => {
		timerRef.current = setTimeout(() => {
			if (wrapperRef.current) {
				const rect = wrapperRef.current.getBoundingClientRect();

				// Determine vertical position
				if (rect.top < 40) setPosition('bottom');
				else if (rect.bottom > window.innerHeight - 40) setPosition('top');
				else if (rect.left < 40 && rect.right < window.innerWidth - 40) setPosition('right');
				else if (rect.right > window.innerWidth - 40 && rect.left > 40) setPosition('left');
				else setPosition('top');

				// Determine horizontal alignment for top/bottom
				const centerX = rect.left + rect.width / 2;
				if (centerX < 100) setAlign('start');
				else if (centerX > window.innerWidth - 100) setAlign('end');
				else setAlign('center');
			}
			setVisible(true);
		}, delay);
	};

	const hide = () => {
		clearTimeout(timerRef.current);
		setVisible(false);
	};

	useEffect(() => {
		return () => clearTimeout(timerRef.current);
	}, []);

	const isVertical = position === 'top' || position === 'bottom';

	return (
		<div ref={wrapperRef} className={styles.wrapper} onMouseEnter={show} onMouseLeave={hide}>
			{children}
			<AnimatePresence>
				{visible && (
					<motion.div
						className={`${styles.tip} ${POSITION_CLASS[position]} ${isVertical ? ALIGN_CLASS[align] : ''}`}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.12 }}
					>
						{content}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
