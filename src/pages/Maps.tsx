import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import useMaps from '../hooks/react-query/useMaps';
import { useIsMobileWidth } from '../hooks/useMediaQuery';
import { ALL_VALUE } from '../config/constants';
import { debounce } from '../lib/utils';
import {
	dedupeMapRows,
	getDistinctSources,
	filterBySearch,
	filterBySources,
	sortMapRows,
	type SortState,
} from '../lib/mapUtils';
import { SortIcon, MapPinIcon, FilterIcon } from '../components/icons';
import AppHeader from '../components/ui/AppHeader';
import IconButton from '../components/ui/IconButton';
import Card from '../components/ui/Card';
import Slider from '../components/ui/Slider';
import TextField from '../components/ui/TextField';
import Select, { type SelectOption } from '../components/ui/Select';
import Popper from '../components/ui/Popper';
import MapCard, { MapCardSkeleton } from '../components/maps/MapCard';
import DevSpeedDial from '../components/maps/DevSpeedDial';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import ErrorThrower from '../components/ui/ErrorThrower';
import styles from './Maps.module.css';

const MIN_ZOOM = 0.7;
const MAX_ZOOM = 1.3;

const SORT_CYCLE: SortState[] = ['none', 'asc', 'desc'];

export default function Maps() {
	const { data, error, isLoading } = useMaps();
	const isMobile = useIsMobileWidth();
	const [zoomPct, setZoomPct] = useState(50);
	const [searchInput, setSearchInput] = useState('');
	const [searchQuery, setSearchQuery] = useState('');
	const [selectedSources, setSelectedSources] = useState<string[]>([ALL_VALUE]);
	const [sortIndex, setSortIndex] = useState(0);
	const sortState = SORT_CYCLE[sortIndex % 3];
	const [devError, setDevError] = useState(false);
	const [filterOpen, setFilterOpen] = useState(false);
	const searchRef = useRef<HTMLInputElement>(null);
	const [filterAnchorEl, setFilterAnchorEl] = useState<HTMLButtonElement | null>(null);

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key === 'j') {
				e.preventDefault();
				searchRef.current?.focus();
			}
		};
		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, []);

	const debouncedSetQuery = useMemo(() => debounce((val: string) => setSearchQuery(val), 500), []);

	const handleSearchChange = (val: string) => {
		setSearchInput(val);
		debouncedSetQuery(val);
	};

	const handleSourceChange = useCallback((value: string | string[]) => {
		setSelectedSources(Array.isArray(value) ? value : [value]);
	}, []);

	const dedupedData = useMemo(() => (data ? dedupeMapRows(data) : []), [data]);

	const sourceOptions: SelectOption[] = useMemo(
		() => getDistinctSources(dedupedData).map((s) => ({ value: s })),
		[dedupedData]
	);

	const filteredResults = useMemo(() => {
		const searched = filterBySearch(dedupedData, searchQuery);
		const sourced = filterBySources(searched, selectedSources);
		return sortMapRows(sourced, sortState);
	}, [dedupedData, searchQuery, selectedSources, sortState]);

	const zoom = MIN_ZOOM + (zoomPct / 100) * (MAX_ZOOM - MIN_ZOOM);
	const controlsDisabled = isLoading || devError || !!error;
	const filterAnchorRef = useCallback((node: HTMLButtonElement | null) => {
		setFilterAnchorEl(node);
	}, []);

	const sortButton = (
		<IconButton
			variant="outlined"
			accent="grayscale"
			size="sm"
			shape="square"
			active={sortState !== 'none'}
			icon={<SortIcon />}
			onClick={() => setSortIndex((i) => i + 1)}
			disabled={controlsDisabled}
			tooltip="Sort"
			animation={{
				animate: { rotate: sortState === 'desc' ? 180 : 0 },
				transition: { type: 'spring', stiffness: 400, damping: 25 },
			}}
		/>
	);

	const searchAndSourceControls = (
		<>
			<TextField
				ref={searchRef}
				placeholder={`Search maps...${isMobile ? '' : ' [⌘+J]'}`}
				value={searchInput}
				onChange={handleSearchChange}
				size="sm"
				disabled={controlsDisabled}
			/>
			<Select
				options={sourceOptions}
				value={selectedSources}
				onChange={handleSourceChange}
				multi
				includeAll
				allLabel="All sources"
				menuAlign="right"
				placeholder="Source"
				disabled={controlsDisabled}
				tooltip="Source"
				maxMenuWidth={isMobile ? 200 : undefined}
			/>
		</>
	);

	return (
		<motion.div
			className={styles.page}
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.25 }}
		>
			<AppHeader
				left={
					<h1 className={styles.headerTitle}>
						<MapPinIcon className={styles.headerIcon} /> Urban SDK Demo
					</h1>
				}
				right={
					isMobile ? (
						<>
							{sortButton}
							<IconButton
								ref={filterAnchorRef}
								variant="outlined"
								accent="grayscale"
								size="sm"
								shape="square"
								icon={<FilterIcon />}
								onClick={() => setFilterOpen((v) => !v)}
								disabled={controlsDisabled}
								tooltip="Filters"
								active={filterOpen}
							/>
							<Popper
								open={filterOpen}
								onClose={() => setFilterOpen(false)}
								anchorEl={filterAnchorEl}
								placement="bottom-right"
								className={styles.filterPopper}
							>
								<div className={styles.filterStack}>{searchAndSourceControls}</div>
							</Popper>
						</>
					) : (
						<div className={styles.headerRight}>
							{sortButton}
							{searchAndSourceControls}
						</div>
					)
				}
			/>

			<ErrorBoundary message="Couldn't load map data - try refreshing your screen.">
				<main id="main-content" className={styles.main}>
					{Boolean(devError || error) && (
						<ErrorThrower message="Couldn't load map data - try refreshing your screen." />
					)}
					<LayoutGroup>
						<div className={styles.cardGrid}>
							{isLoading ? (
								Array.from({ length: 6 }, (_, i) => <MapCardSkeleton key={i} zoom={zoom} />)
							) : (
								<AnimatePresence>
									{filteredResults.map((row) => (
										<MapCard key={row.id} {...row} zoom={zoom} />
									))}
								</AnimatePresence>
							)}
						</div>
					</LayoutGroup>
				</main>
			</ErrorBoundary>

			{!isMobile && (
				<Card variant="floating" className={styles.zoomControl} padding="16px 20px">
					<span className={styles.zoomLabel}>{Math.round(zoom * 100)}%</span>
					<Slider value={zoomPct} onChange={setZoomPct} min={0} max={100} accent="peach" tooltip="Zoom" />
				</Card>
			)}

			<div className={styles.devDial}>
				<DevSpeedDial onErrorRequest={() => setDevError(true)} accent="teal" />
			</div>
		</motion.div>
	);
}
