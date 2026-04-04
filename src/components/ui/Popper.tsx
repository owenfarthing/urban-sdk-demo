import { useEffect, useRef, useState, useCallback, useMemo, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Direction } from '../../types/types';
import { getPositionInPixels } from '../../lib/positionUtils';
import useClickOutside from '../../hooks/useClickOutside';
import useEscapeKey from '../../hooks/useEscapeKey';
import styles from './Popper.module.css';

interface PopperProps {
  open: boolean;
  onClose: () => void;
  anchorEl: HTMLElement | null;
  placement?: Direction;
  disableClickAway?: boolean;
  children: ReactNode;
  className?: string;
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
  const anchorRef = useRef<HTMLElement | null>(anchorEl);
  const onCloseRef = useRef(onClose);
  const [pos, setPos] = useState<{ top: number; left: number; transformOrigin: string } | null>(null);

  useEffect(() => {
    anchorRef.current = anchorEl;
  }, [anchorEl]);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const updatePos = useCallback(() => {
    if (!anchorEl || !popperRef.current) return;
    const anchorRect = anchorEl.getBoundingClientRect();
    const popper = { width: popperRef.current.offsetWidth, height: popperRef.current.offsetHeight };
    setPos(getPositionInPixels(anchorRect, popper, placement));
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

  const handleClose = useCallback(() => onCloseRef.current(), []);
  const clickAwayRefs = useMemo(() => [popperRef, anchorRef], []);
  useClickOutside(clickAwayRefs, handleClose, open && !disableClickAway);
  useEscapeKey(handleClose, open);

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
            visibility: pos ? 'visible' : 'hidden',
          }}
          aria-hidden={pos ? undefined : true}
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
