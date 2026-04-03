import { motion } from 'motion/react';
import type { MapRow } from '../../types/types';
import Image from '../ui/Image';
import Skeleton from '../ui/Skeleton';
import styles from './MapCard.module.css';

const BASE_WIDTH = 300;
const BASE_IMAGE_HEIGHT = 180;

const DataSourceIcon = () => (
  <svg className={styles.sourceIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
  </svg>
);

interface MapCardProps extends MapRow {
  zoom?: number;
}

export default function MapCard({ id, label, imageUrl, description, subLabel, zoom = 1 }: MapCardProps) {
  const width = BASE_WIDTH * zoom;
  const imageHeight = BASE_IMAGE_HEIGHT * zoom;

  return (
    <motion.div
      layout
      layoutId={id}
      className={styles.card}
      style={{ width, fontSize: `${zoom}rem` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      whileHover={{ y: -4 }}
      transition={{ layout: { type: 'spring', stiffness: 300, damping: 30 }, duration: 0.3 }}
    >
      <div className={styles.imageWrapper} style={{ height: imageHeight }}>
        <Image src={imageUrl} alt={description} width="100%" height="100%" />
      </div>
      <div className={styles.content}>
        <h3 className={styles.label}>{label}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.source}>
        <DataSourceIcon />
        <span className={styles.sourceText}>{subLabel || 'N/A'}</span>
      </div>
    </motion.div>
  );
}

interface MapCardSkeletonProps {
  zoom?: number;
}

export function MapCardSkeleton({ zoom = 1 }: MapCardSkeletonProps) {
  const width = BASE_WIDTH * zoom;
  const imageHeight = BASE_IMAGE_HEIGHT * zoom;

  return (
    <div className={styles.card} style={{ width }}>
      <Skeleton width="100%" height={imageHeight} borderRadius={0} />
      <div className={styles.content}>
        <Skeleton width="70%" height={14} borderRadius={4} />
        <Skeleton width="100%" height={10} borderRadius={4} />
        <Skeleton width="85%" height={10} borderRadius={4} />
      </div>
      <div className={styles.source}>
        <Skeleton width={14} height={14} borderRadius={3} />
        <Skeleton width="50%" height={10} borderRadius={4} />
      </div>
    </div>
  );
}
