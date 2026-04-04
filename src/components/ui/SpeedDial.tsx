import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Direction } from '../../types/types';
import { DIRECTION_OFFSET, parseDirection, getPositionStyle } from '../../lib/positionUtils';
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
	accent?: Accent | 'grayscale' | 'primary';
	size?: Size;
	shape?: 'circle' | 'square';
}

interface SpeedDialProps {
	icon: ReactNode;
	options: SpeedDialOption[];
	onSelect: (value: unknown) => void;
	direction?: Direction;
	shouldAnimate?: boolean;
	closeOnSelect?: boolean;
	tooltip?: string;
	tooltipDelay?: number;
	tooltipDirection?: Direction;
	shortcutKey?: string;
	iconButtonProps?: IconButtonConfig;
	className?: string;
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
	tooltipDirection,
	shortcutKey,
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

	useEffect(() => {
		if (!shortcutKey) return;
		const handleKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === shortcutKey.toLowerCase()) {
				e.preventDefault();
				setOpen((v) => !v);
			}
		};
		document.addEventListener('keydown', handleKey);
		return () => document.removeEventListener('keydown', handleKey);
	}, [shortcutKey]);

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
				tooltip={tooltip}
				tooltipDelay={tooltipDelay}
				tooltipDirection={tooltipDirection}
				animation={
					shouldAnimate
						? {
								animate: { rotate: open ? 180 : 0 },
								transition: { type: 'spring', stiffness: 400, damping: 20 },
						  }
						: undefined
				}
			/>

			<AnimatePresence>
				{open && (
					<div
						className={styles.options}
						role="menu"
						style={{
							flexDirection: axis === 'vertical' ? 'column' : 'row',
							...getPositionStyle(direction),
						}}
					>
						{options.map((option, i) => (
							<motion.button
								key={option.label}
								className={styles.option}
								role="menuitem"
								type="button"
								initial={{ opacity: 0, x: dir.x * -12, y: dir.y * -12, scale: 0.8 }}
								animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
								exit={{ opacity: 0, x: dir.x * -12, y: dir.y * -12, scale: 0.8 }}
								transition={{ delay: i * 0.04, duration: 0.2 }}
								onClick={() => handleSelect(option.value)}
							>
								{option.icon && <span className={styles.optionIcon}>{option.icon}</span>}
								<span className={styles.optionLabel}>{option.label}</span>
							</motion.button>
						))}
					</div>
				)}
			</AnimatePresence>
		</div>
	);
}
