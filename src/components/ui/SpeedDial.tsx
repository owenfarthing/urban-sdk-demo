import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import IconButton from './IconButton';
import type { Accent, Size } from './Button';
import styles from './SpeedDial.module.css';

export interface SpeedDialOption {
	label: string;
	value: unknown;
	icon?: ReactNode;
}

interface IconButtonConfig {
	variant?: 'filled' | 'outlined';
	accent?: Accent | 'grayscale';
	size?: Size;
	shape?: 'circle' | 'square';
}

interface SpeedDialProps {
	icon: ReactNode;
	options: SpeedDialOption[];
	onSelect: (value: unknown) => void;
	direction?: 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'right';
	shouldAnimate?: boolean;
	closeOnSelect?: boolean;
	tooltip?: string;
	tooltipDelay?: number;
	iconButtonProps?: IconButtonConfig;
	className?: string;
}

const DIRECTION_OFFSET: Record<string, { x: number; y: number }> = {
	top: { x: 0, y: -1 },
	'top-left': { x: 0, y: -1 },
	'top-right': { x: 0, y: -1 },
	bottom: { x: 0, y: 1 },
	'bottom-left': { x: 0, y: 1 },
	'bottom-right': { x: 0, y: 1 },
	left: { x: -1, y: 0 },
	right: { x: 1, y: 0 },
};

type Align = 'center' | 'left' | 'right';

function parseDirection(dir: string): { axis: 'vertical' | 'horizontal'; align: Align } {
	if (dir === 'left' || dir === 'right') return { axis: 'horizontal', align: 'center' };
	if (dir.endsWith('-left')) return { axis: 'vertical', align: 'left' };
	if (dir.endsWith('-right')) return { axis: 'vertical', align: 'right' };
	return { axis: 'vertical', align: 'center' };
}

function getPositionStyle(direction: string): Record<string, string | number> {
	const { axis, align } = parseDirection(direction);
	const base = direction.startsWith('top') ? 'top' : direction.startsWith('bottom') ? 'bottom' : direction;
	const anchorProp = base === 'top' ? 'bottom' : base === 'bottom' ? 'top' : base === 'left' ? 'right' : 'left';

	const style: Record<string, string | number> = { [anchorProp]: '100%' };

	if (axis === 'vertical') {
		style.padding = '8px 0';
		if (align === 'center') {
			style.left = '50%';
			style.transform = 'translateX(-50%)';
		} else if (align === 'left') {
			style.left = 0;
		} else {
			style.right = 0;
		}
	} else {
		style.padding = '0 8px';
		style.top = '50%';
		style.transform = 'translateY(-50%)';
	}

	return style;
}

export default function SpeedDial({
	icon,
	options,
	onSelect,
	direction = 'top',
	shouldAnimate = true,
	closeOnSelect = true,
	tooltip,
	tooltipDelay = 300,
	iconButtonProps = {},
	className,
}: SpeedDialProps) {
	const [open, setOpen] = useState(false);
	const wrapperRef = useRef<HTMLDivElement>(null);

	const dir = DIRECTION_OFFSET[direction];
	const { axis } = parseDirection(direction);

	useEffect(() => {
		const handleMouseDown = (e: MouseEvent) => {
			if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
				setOpen(false);
			}
		};
		document.addEventListener('mousedown', handleMouseDown);
		return () => document.removeEventListener('mousedown', handleMouseDown);
	}, []);

	useEffect(() => {
		if (!open) return;
		const handleKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setOpen(false);
		};
		document.addEventListener('keydown', handleKey);
		return () => document.removeEventListener('keydown', handleKey);
	}, [open]);

	const handleSelect = (value: unknown) => {
		onSelect(value);
		if (closeOnSelect) setOpen(false);
	};

	return (
		<div ref={wrapperRef} className={`${styles.wrapper} ${className ?? ''}`}>
			<IconButton
				variant={iconButtonProps.variant ?? 'outlined'}
				accent={iconButtonProps.accent ?? 'teal'}
				size={iconButtonProps.size ?? 'md'}
				shape={iconButtonProps.shape ?? 'circle'}
				icon={icon}
				onClick={() => setOpen((v) => !v)}
				tooltip={!open ? tooltip : undefined}
				tooltipDelay={tooltipDelay}
				animation={shouldAnimate ? {
					animate: { rotate: open ? 180 : 0 },
					transition: { type: 'spring', stiffness: 400, damping: 20 },
				} : undefined}
			/>

			<AnimatePresence>
				{open && (
					<div
						className={styles.options}
						style={{
							flexDirection: axis === 'vertical' ? 'column' : 'row',
							...getPositionStyle(direction),
						}}
					>
						{options.map((option, i) => (
							<motion.div
								key={option.label}
								className={styles.option}
								initial={{ opacity: 0, x: dir.x * -12, y: dir.y * -12, scale: 0.8 }}
								animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
								exit={{ opacity: 0, x: dir.x * -12, y: dir.y * -12, scale: 0.8 }}
								transition={{ delay: i * 0.04, duration: 0.2 }}
								onMouseDown={() => handleSelect(option.value)}
							>
								{option.icon && <span className={styles.optionIcon}>{option.icon}</span>}
								<span className={styles.optionLabel}>{option.label}</span>
							</motion.div>
						))}
					</div>
				)}
			</AnimatePresence>
		</div>
	);
}
