import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'motion/react';
import useFetch from '../hooks/useFetch';
import { type MapRow } from '../types/types';
import { debounce } from '../lib/utils';
import AppHeader from '../components/ui/AppHeader';
import IconButton from '../components/ui/IconButton';
import Card from '../components/ui/Card';
import Slider from '../components/ui/Slider';
import TextField from '../components/ui/TextField';
import Select, { type SelectOption } from '../components/ui/Select';
import ThemeToggle from '../components/ui/ThemeToggle';
import MapCard, { MapCardSkeleton } from '../components/home/MapCard';
import SpeedDial, { type SpeedDialOption } from '../components/ui/SpeedDial';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import ErrorThrower from '../components/ui/ErrorThrower';
import styles from './Home.module.css';

const ALL_VALUE = '__all__';
const MIN_ZOOM = 0.7;
const MAX_ZOOM = 1.3;

type SortState = 'none' | 'asc' | 'desc';
const SORT_CYCLE: SortState[] = ['none', 'asc', 'desc'];

const WrenchIcon = () => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
	</svg>
);

const DEV_OPTIONS: SpeedDialOption[] = [
	{ label: 'Throw error', value: 'error' },
	{ label: 'Refresh data', value: 'refresh' },
];

const SortIcon = () => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<path d="M7 4v16" />
		<path d="M7 4l-3 3" />
		<path d="M7 4l3 3" />
		<path d="M17 20V4" />
		<path d="M17 20l-3-3" />
		<path d="M17 20l3-3" />
	</svg>
);

export default function Home() {
	const { data, error, isLoading, refetch } = useFetch<MapRow[]>('https://cdn.urbansdk.com/exampledata/samples.json');
	const [zoomPct, setZoomPct] = useState(50);
	const [searchInput, setSearchInput] = useState('');
	const [searchQuery, setSearchQuery] = useState('');
	const [selectedSources, setSelectedSources] = useState<string[]>([ALL_VALUE]);
	const [sortIndex, setSortIndex] = useState(0);
	const sortState = SORT_CYCLE[sortIndex % 3];
	const [devError, setDevError] = useState(false);
	const searchRef = useRef<HTMLInputElement>(null);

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

	const handleDevAction = (value: unknown) => {
		const action = value as string;
		if (action === 'error') setDevError(true);
		if (action === 'refresh') refetch();
	};

	// eslint-disable-next-line react-hooks/exhaustive-deps
	const debouncedSetQuery = useMemo(() => debounce((val: string) => setSearchQuery(val), 500), []);

	const handleSearchChange = (val: string) => {
		setSearchInput(val);
		debouncedSetQuery(val);
	};

	const dedupedData = useMemo(() => {
		if (!data) return [];
		const uniqueIDs = [...new Set(data.map((r) => r.id))];
		return uniqueIDs.map((id) => data.find((r) => r.id === id)!);
	}, [data]);

	const sourceOptions: SelectOption[] = useMemo(() => {
		const sources = [...new Set(dedupedData.map((r) => r.subLabel).filter(Boolean))];
		return sources.sort().map((s) => ({ value: s }));
	}, [dedupedData]);

	const filteredResults = useMemo(() => {
		let results = dedupedData;

		if (searchQuery) {
			const q = searchQuery.toLowerCase();
			results = results.filter((r) => r.label.toLowerCase().includes(q));
		}

		const isAll = selectedSources.includes(ALL_VALUE);
		if (!isAll && selectedSources.length > 0) {
			results = results.filter((r) => selectedSources.includes(r.subLabel));
		}

		if (sortState === 'asc') {
			results = [...results].sort((a, b) => a.label.localeCompare(b.label));
		} else if (sortState === 'desc') {
			results = [...results].sort((a, b) => b.label.localeCompare(a.label));
		}

		return results;
	}, [dedupedData, searchQuery, selectedSources, sortState]);

	const zoom = MIN_ZOOM + (zoomPct / 100) * (MAX_ZOOM - MIN_ZOOM);
	const controlsDisabled = isLoading || devError || !!error;

	return (
		<div className={styles.page}>
			<AppHeader
				left={<h1 className={styles.headerTitle}>Urban SDK Demo</h1>}
				right={
					<div className={styles.headerRight}>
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
						<TextField
							ref={searchRef}
							placeholder="Search maps... [⌘+J]"
							value={searchInput}
							onChange={handleSearchChange}
							size="sm"
							disabled={controlsDisabled}
						/>
						<Select
							options={sourceOptions}
							value={selectedSources}
							onChange={(v) => setSelectedSources(Array.isArray(v) ? v : [v])}
							multi
							includeAll
							allLabel="All sources"
							menuAlign="right"
							placeholder="Source"
							disabled={controlsDisabled}
							tooltip="Source"
						/>
						<ThemeToggle />
					</div>
				}
			/>

			<ErrorBoundary message="Couldn't load map data - try refreshing your screen.">
				<main className={styles.main}>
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

			<Card variant="floating" className={styles.zoomControl} padding="16px 20px">
				<span className={styles.zoomLabel}>{Math.round(zoom * 100)}%</span>
				<Slider value={zoomPct} onChange={setZoomPct} min={0} max={100} accent="peach" tooltip="Zoom" />
			</Card>

			<div className={styles.devDial}>
				<SpeedDial
					icon={<WrenchIcon />}
					options={DEV_OPTIONS}
					onSelect={handleDevAction}
					direction="top-left"
					closeOnSelect={false}
					tooltip="Developer actions"
					iconButtonProps={{ variant: 'filled', accent: 'teal', shape: 'circle' }}
				/>
			</div>
		</div>
	);
}
