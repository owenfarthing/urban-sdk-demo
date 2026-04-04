import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { MapRow } from '../../types/types';
import { ChevronIcon } from '../icons';
import IconButton from '../ui/IconButton';
import Tabs from '../ui/Tabs';
import Property from '../ui/Property';
import styles from './DetailsPanel.module.css';

const DETAIL_TABS = [
	{ label: 'Details', value: 'details' },
	{ label: 'Filters (coming soon)', value: 'filters', disabled: true },
];

interface DetailsPanelProps {
	mapRow: MapRow;
	open: boolean;
	onToggle: () => void;
}

export default function DetailsPanel({ mapRow, open, onToggle }: DetailsPanelProps) {
	const [activeTab, setActiveTab] = useState('details');

	return (
		<div className={styles.wrapper}>
			<IconButton
				variant="outlined"
				accent="grayscale"
				size="sm"
				shape="square"
				icon={<ChevronIcon />}
				onClick={onToggle}
				tooltip={open ? 'Hide' : 'Expand details & filter'}
				animation={{
					animate: { rotate: open ? 180 : 0 },
					transition: { type: 'spring', stiffness: 400, damping: 25 },
				}}
			/>
			<AnimatePresence>
				{open && (
					<motion.div
						className={styles.pane}
						initial={{ opacity: 0, scale: 0.95, y: -8 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.95, y: -8 }}
						transition={{ duration: 0.2 }}
					>
						<Tabs tabs={DETAIL_TABS} value={activeTab} onChange={setActiveTab} />
						{activeTab === 'details' && (
							<div className={styles.content}>
								<p className={styles.description}>{mapRow.description}</p>
								<div className={styles.propertyStack}>
									<Property label="Source" value={mapRow.subLabel || 'N/A'} accent="steel" />
									<Property label="Query Type" value={mapRow.queryType} />
									<Property
										label="Data URL"
										value={mapRow.dataUrl}
										href={mapRow.dataUrl}
										valueFormatter={(v) => String(v).split('/').pop() ?? String(v)}
										accent="teal"
									/>
									<Property
										label="Config URL"
										value={mapRow.configUrl}
										href={mapRow.configUrl}
										valueFormatter={(v) => String(v).split('/').pop() ?? String(v)}
										accent="teal"
									/>
								</div>
							</div>
						)}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
