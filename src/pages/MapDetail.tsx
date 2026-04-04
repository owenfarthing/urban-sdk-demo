import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { MapRef } from 'react-map-gl/mapbox';
import { useParams, useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import Map, { Source, Layer } from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import useMaps from '../hooks/react-query/useMaps';
import useMapConfig from '../hooks/react-query/useMapConfig';
import useMapData from '../hooks/react-query/useMapData';
import useMediaQuery from '../hooks/useMediaQuery';
import { RecenterIcon, BackIcon, WrenchIcon, MapPinIcon } from '../components/icons';
import AppHeader from '../components/ui/AppHeader';
import Button from '../components/ui/Button';
import IconButton from '../components/ui/IconButton';
import DetailsPanel from '../components/maps/DetailsPanel';
import LoadingIndicator from '../components/ui/LoadingIndicator';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import ErrorThrower from '../components/ui/ErrorThrower';
import SpeedDial from '../components/ui/SpeedDial';
import { MAPBOX_TOKEN, MAPBOX_STYLE_MAP, DEV_OPTIONS } from '../config/constants';
import styles from './MapDetail.module.css';

export default function MapDetail() {
	const { mapId } = useParams<{ mapId: string }>();
	const navigate = useNavigate();
	const isMobile = useMediaQuery('(max-width: 768px)');
	const [devError, setDevError] = useState(false);
	const mapRef = useRef<MapRef>(null);
	const [paneOpen, setPaneOpen] = useState(false);
	const hasAutoOpened = useRef(false);

	const { data: samples, isFetching: samplesLoading } = useMaps();

	const mapRow = useMemo(() => {
		if (!samples) return null;
		return samples.find((r) => r.id === mapId) ?? null;
	}, [samples, mapId]);

	const { data: config, isFetching: configLoading, refetch: refetchConfig } = useMapConfig(mapRow?.configUrl);
	const { data: geoData, isFetching: dataLoading, refetch: refetchData } = useMapData(mapRow?.dataUrl);

	const isLoading = samplesLoading || configLoading || dataLoading;
	const mapReady = !isLoading && !!config && !!geoData;

	useEffect(() => {
		if (mapReady && !hasAutoOpened.current) {
			hasAutoOpened.current = true;
			setPaneOpen(true);
		}
	}, [mapReady]);

	const recenter = useCallback(() => {
		if (!config || !mapRef.current) return;
		const { longitude, latitude, zoom, bearing, pitch } = config.config.mapState;
		mapRef.current.flyTo({ center: [longitude, latitude], zoom, bearing, pitch, duration: 1500 });
	}, [config]);

	const handleDevAction = (value: unknown) => {
		const action = value as string;
		if (action === 'error') setDevError(true);
		if (action === 'refresh') {
			refetchConfig();
			refetchData();
		}
	};

	const mapNotFound = !samplesLoading && samples && !mapRow;
	const mapStyle = config?.config.mapStyle.styleType ?? 'dark';
	const styleUrl = MAPBOX_STYLE_MAP[mapStyle] ?? MAPBOX_STYLE_MAP.dark;
	const errorMsg = mapNotFound ? 'This map does not exist.' : "We couldn't load this map.";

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
					<div className={styles.headerLeft}>
						{isMobile ? (
							<IconButton
								variant="outlined"
								accent="grayscale"
								size="sm"
								shape="square"
								icon={<BackIcon />}
								onClick={() => navigate('/maps')}
								tooltip="Back to maps"
								aria-label="Back to maps"
							/>
						) : (
							<Button
								variant="outlined"
								accent="grayscale"
								tooltip="Back to maps"
								size="sm"
								onClick={() => navigate('/maps')}
							>
								<BackIcon style={{ width: 14, height: 14 }} /> Back to maps
							</Button>
						)}
						{mapRow && (
							<h1 className={styles.headerTitle}>
								<MapPinIcon className={styles.headerIcon} /> {mapRow.label}
							</h1>
						)}
					</div>
				}
			/>

			<ErrorBoundary message={errorMsg}>
				<main id="main-content" className={styles.mapContainer}>
					{Boolean(devError || mapNotFound) && <ErrorThrower message={errorMsg} />}
					<AnimatePresence mode="wait">
						{isLoading ? (
							<div key="loader" className={styles.loadingWrapper}>
								<LoadingIndicator message="Loading map..." />
							</div>
						) : config && geoData ? (
							<motion.div
								key="map"
								className={styles.mapWrapper}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.3 }}
							>
								<Map
									ref={mapRef}
									mapboxAccessToken={MAPBOX_TOKEN}
									initialViewState={{
										longitude: config.config.mapState.longitude,
										latitude: config.config.mapState.latitude,
										zoom: config.config.mapState.zoom,
										bearing: config.config.mapState.bearing,
										pitch: config.config.mapState.pitch,
									}}
									mapStyle={styleUrl}
									style={{ width: '100%', height: '100%' }}
								>
									<Source id="map-data" type="geojson" data={geoData}>
										<Layer
											id="fill-layer"
											type="fill"
											beforeId="waterway-label"
											filter={['==', '$type', 'Polygon']}
											paint={{
												'fill-color': '#56B5BD',
												'fill-opacity': 0.4,
											}}
										/>
										<Layer
											id="fill-outline-layer"
											type="line"
											beforeId="waterway-label"
											filter={['==', '$type', 'Polygon']}
											paint={{
												'line-color': '#56B5BD',
												'line-width': 1,
											}}
										/>
										<Layer
											id="line-layer"
											type="line"
											beforeId="waterway-label"
											filter={['==', '$type', 'LineString']}
											paint={{
												'line-color': '#56B5BD',
												'line-width': 2,
											}}
										/>
										<Layer
											id="point-layer"
											type="circle"
											beforeId="waterway-label"
											filter={['==', '$type', 'Point']}
											paint={{
												'circle-color': '#8699DD',
												'circle-radius': 5,
												'circle-stroke-color': '#56B5BD',
												'circle-stroke-width': 1,
											}}
										/>
									</Source>
								</Map>

								{mapRow && (
									<DetailsPanel
										mapRow={mapRow}
										open={paneOpen}
										onToggle={() => setPaneOpen((v) => !v)}
									/>
								)}

								<div className={styles.recenterButton}>
									<IconButton
										variant="outlined"
										accent="grayscale"
										icon={<RecenterIcon />}
										onClick={recenter}
										tooltip="Reset view"
									/>
								</div>
							</motion.div>
						) : null}
					</AnimatePresence>
				</main>
			</ErrorBoundary>

			<div className={styles.devDial}>
				<SpeedDial
					icon={<WrenchIcon />}
					options={DEV_OPTIONS}
					onSelect={handleDevAction}
					direction="top-left"
					closeOnSelect={false}
					tooltip="Developer actions [⌘+D]"
					shortcutKey="d"
					tooltipDirection="right"
					iconButtonProps={{ variant: 'outlined', accent: 'grayscale', shape: 'circle' }}
				/>
			</div>
		</motion.div>
	);
}
