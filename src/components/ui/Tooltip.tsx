import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Direction, Align } from '../../types/types';
import { parseDirection, autoPosition } from '../../lib/positionUtils';
import { useCanHover } from '../../hooks/useMediaQuery';
import styles from './Tooltip.module.css';

interface TooltipProps {
	content: string;
	delay?: number;
	direction?: Direction;
	children: ReactNode;
}

type Position = 'top' | 'bottom' | 'left' | 'right';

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

export default function Tooltip({ content, delay = 0, direction, children }: TooltipProps) {
	const canHover = useCanHover();
	const tooltipId = useId();
	const [visible, setVisible] = useState(false);
	const [position, setPosition] = useState<Position>('top');
	const [align, setAlign] = useState<Align>('center');
	const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
	const wrapperRef = useRef<HTMLDivElement>(null);

	const show = () => {
		if (!content) return;
		timerRef.current = setTimeout(() => {
			if (direction) {
				const parsed = parseDirection(direction);
				const base = direction.startsWith('top') ? 'top' : direction.startsWith('bottom') ? 'bottom' : direction;
				setPosition(base as Position);
				setAlign(parsed.align);
			} else if (wrapperRef.current) {
				const result = autoPosition(wrapperRef.current.getBoundingClientRect());
				setPosition(result.position);
				setAlign(result.align);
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

	if (!canHover) return <>{children}</>;

	return (
		<div
			ref={wrapperRef}
			className={styles.wrapper}
			onMouseEnter={show}
			onMouseLeave={hide}
			onFocus={show}
			onBlur={hide}
			aria-describedby={visible && content ? tooltipId : undefined}
		>
			{children}
			<AnimatePresence>
				{visible && (
					<motion.div
						id={tooltipId}
						role="tooltip"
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
