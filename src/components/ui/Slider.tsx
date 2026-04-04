import { useRef, useCallback, useEffect, useState, useId } from 'react';
import type { Direction } from '../../types/types';
import { resolveSliderValueFromRatio, stepSliderValue } from '../../lib/sliderUtils';
import type { Accent } from './Button';
import Tooltip from './Tooltip';
import styles from './Slider.module.css';

interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  accent?: Accent;
  label?: string;
  disabled?: boolean;
  tooltip?: string;
  tooltipDelay?: number;
  tooltipDirection?: Direction;
  className?: string;
}

const ACCENT_COLORS = {
  teal: 'var(--accent-teal)',
  periwinkle: 'var(--accent-periwinkle)',
  steel: 'var(--accent-steel)',
  peach: 'var(--accent-peach)',
} as const;

export default function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  accent = 'teal',
  label,
  disabled = false,
  tooltip,
  tooltipDelay = 300,
  tooltipDirection,
  className,
}: SliderProps) {
  const sliderId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const pct = ((value - min) / (max - min)) * 100;

  const resolve = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const ratio = (clientX - rect.left) / rect.width;
      onChange(resolveSliderValueFromRatio(ratio, { min, max, step }));
    },
    [min, max, step, onChange],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    if (disabled) return;
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
    resolve(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    resolve(e.clientX);
  };

  const onPointerUp = () => setDragging(false);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    const bounds = { min, max, step };
    let next = value;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = stepSliderValue(value, 1, bounds);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = stepSliderValue(value, -1, bounds);
    else if (e.key === 'Home') next = min;
    else if (e.key === 'End') next = max;
    else return;
    e.preventDefault();
    onChange(next);
  };

  useEffect(() => {
    if (!dragging) return;
    const up = () => setDragging(false);
    window.addEventListener('pointerup', up);
    return () => window.removeEventListener('pointerup', up);
  }, [dragging]);

  const color = ACCENT_COLORS[accent];

  const trackEl = (
    <div
      ref={trackRef}
      className={styles.track}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <div className={styles.fill} style={{ width: `${pct}%`, backgroundColor: color }} />
      <div
        id={sliderId}
        className={styles.handle}
        style={{ left: `${pct}%`, borderColor: color }}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-label={label ?? tooltip}
        onKeyDown={onKeyDown}
      />
    </div>
  );

  return (
    <div className={`${styles.wrapper} ${disabled ? styles.disabled : ''} ${className ?? ''}`}>
      {label && <label htmlFor={sliderId} className={styles.label}>{label}</label>}
      {tooltip ? <Tooltip content={tooltip} delay={tooltipDelay} direction={tooltipDirection}>{trackEl}</Tooltip> : trackEl}
    </div>
  );
}
