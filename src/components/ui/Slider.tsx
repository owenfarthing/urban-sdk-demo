import { useRef, useCallback, useEffect, useState } from 'react';
import type { Direction } from '../../types/types';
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
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const pct = ((value - min) / (max - min)) * 100;

  const resolve = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
      const raw = min + ratio * (max - min);
      const stepped = Math.round(raw / step) * step;
      onChange(Math.min(Math.max(stepped, min), max));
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
        className={styles.handle}
        style={{ left: `${pct}%`, borderColor: color }}
      />
    </div>
  );

  return (
    <div className={`${styles.wrapper} ${disabled ? styles.disabled : ''} ${className ?? ''}`}>
      {label && <label className={styles.label}>{label}</label>}
      {tooltip ? <Tooltip content={tooltip} delay={tooltipDelay} direction={tooltipDirection}>{trackEl}</Tooltip> : trackEl}
    </div>
  );
}
