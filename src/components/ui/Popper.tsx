import { useEffect, useRef, useState, useCallback, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import styles from './Popper.module.css';

type Placement = 'top' | 'bottom' | 'left' | 'right';

interface PopperProps {
  open: boolean;
  onClose: () => void;
  anchorEl: HTMLElement | null;
  placement?: Placement;
  disableClickAway?: boolean;
  children: ReactNode;
  className?: string;
}

const OFFSET = 8;

function getPosition(anchor: HTMLElement, placement: Placement, popper: HTMLElement) {
  const a = anchor.getBoundingClientRect();
  const p = popper.getBoundingClientRect();

  const origins: Record<Placement, string> = {
    top: 'bottom center',
    bottom: 'top center',
    left: 'center right',
    right: 'center left',
  };

  let top: number;
  let left: number;

  switch (placement) {
    case 'top':
      top = a.top - p.height - OFFSET;
      left = a.left + a.width / 2 - p.width / 2;
      break;
    case 'bottom':
      top = a.bottom + OFFSET;
      left = a.left + a.width / 2 - p.width / 2;
      break;
    case 'left':
      top = a.top + a.height / 2 - p.height / 2;
      left = a.left - p.width - OFFSET;
      break;
    case 'right':
      top = a.top + a.height / 2 - p.height / 2;
      left = a.right + OFFSET;
      break;
  }

  return { top, left, transformOrigin: origins[placement] };
}

export default function Popper({
  open,
  onClose,
  anchorEl,
  placement = 'bottom',
  disableClickAway = false,
  children,
  className,
}: PopperProps) {
  const popperRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [pos, setPos] = useState<{ top: number; left: number; transformOrigin: string } | null>(null);

  const updatePos = useCallback(() => {
    if (!anchorEl || !popperRef.current) return;
    setPos(getPosition(anchorEl, placement, popperRef.current));
  }, [anchorEl, placement]);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(updatePos);
    window.addEventListener('scroll', updatePos, true);
    window.addEventListener('resize', updatePos);
    return () => {
      window.removeEventListener('scroll', updatePos, true);
      window.removeEventListener('resize', updatePos);
    };
  }, [open, updatePos]);

  useEffect(() => {
    if (!open || disableClickAway) return;
    const handleMouseDown = (e: MouseEvent) => {
      if (
        popperRef.current &&
        !popperRef.current.contains(e.target as Node) &&
        anchorEl &&
        !anchorEl.contains(e.target as Node)
      ) {
        onCloseRef.current();
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [open, anchorEl, disableClickAway]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={popperRef}
          className={`${styles.popper} ${className ?? ''}`}
          style={{
            top: pos?.top ?? -9999,
            left: pos?.left ?? -9999,
            transformOrigin: pos?.transformOrigin,
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 25,
            mass: 0.8,
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
