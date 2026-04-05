import { useEffect, useRef, useState } from 'react';
import type { MapRef } from 'react-map-gl/mapbox';
import { useParams, useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import Map, { Source, Layer } from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import useMaps from '../hooks/react-query/useMaps';
import useMapConfig from '../hooks/react-query/useMapConfig';
import useMapData from '../hooks/react-query/useMapData';
import { useIsMobileWidth } from '../hooks/useMediaQuery';
import { RecenterIcon, BackIcon, MapPinIcon } from '../components/icons';
import AppHeader from '../components/ui/AppHeader';
import Button from '../components/ui/Button';
import IconButton from '../components/ui/IconButton';
import DetailsPanel from '../components/maps/DetailsPanel';
import DevSpeedDial from '../components/maps/DevSpeedDial';
import { MAP_LAYERS } from '../components/maps/mapLayers';
import LoadingIndicator from '../components/ui/LoadingIndicator';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import ErrorThrower from '../components/ui/ErrorThrower';
import { MAPBOX_TOKEN, MAPBOX_STYLE_MAP } from '../config/constants';
import styles from './MapDetail.module.css';

export default function MapDetail() {
	const { mapId } = useParams<{ mapId: string }>();
	const navigate = useNavigate();
	const isMobile = useIsMobileWidth();
	const [devError, setDevError] = useState(false);
	const mapRef = useRef<MapRef>(null);
	const [paneOpen, setPaneOpen] = useState(false);
	const hasAutoOpened = useRef(false);
	const [mapLoaded, setMapLoaded] = useState(false);

	const { data: samples, isLoading: samplesLoading } = useMaps();

	const mapRow = samples?.find((r) => r.id === mapId) ?? null;

	const { data: config, isLoading: configLoading } = useMapConfig(mapRow?.configUrl);
	const { data: geoData, isLoading: dataLoading } = useMapData(mapRow?.dataUrl);

	const dataReady = !samplesLoading && !configLoading && !dataLoading && !!config && !!geoData;
	const mapReady = dataReady && mapLoaded;

	useEffect(() => {
		setMapLoaded(false);
	}, [mapRow?.configUrl, mapRow?.dataUrl]);

	useEffect(() => {
		if (!mapReady || hasAutoOpened.current) return;
		hasAutoOpened.current = true;
		const frame = requestAnimationFrame(() => setPaneOpen(true));
		return () => cancelAnimationFrame(frame);
	}, [mapReady]);

	const recenter = () => {
		if (!config || !mapRef.current) return;
		const { longitude, latitude, zoom, bearing, pitch } = config.config.mapState;
		mapRef.current.flyTo({ center: [longitude, latitude], zoom, bearing, pitch, duration: 1500 });
	};

	const mapNotFound = !samplesLoading && samples && !mapRow;
	const showLoader = !mapReady && !devError && !mapNotFound;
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
								{!isMobile && (
									<>
										<MapPinIcon className={styles.headerIcon} />{' '}
									</>
								)}
								{mapRow.label}
							</h1>
						)}
					</div>
				}
			/>

			<ErrorBoundary message={errorMsg}>
				<main id="main-content" className={styles.mapContainer}>
					{Boolean(devError || mapNotFound) && <ErrorThrower message={errorMsg} />}
					{config && geoData && (
						<motion.div
							className={styles.mapWrapper}
							initial={{ opacity: 0 }}
							animate={{ opacity: mapLoaded ? 1 : 0 }}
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
								onLoad={() => setMapLoaded(true)}
							>
								<Source id="map-data" type="geojson" data={geoData}>
									{MAP_LAYERS.map((layer) => (
										<Layer key={layer.id} {...layer} />
									))}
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
					)}
					<AnimatePresence>
						{showLoader && (
							<motion.div
								key="loader"
								className={styles.loadingOverlay}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.3 }}
							>
								<LoadingIndicator message="Loading map..." />
							</motion.div>
						)}
					</AnimatePresence>
				</main>
			</ErrorBoundary>

			<div className={styles.devDial}>
				<DevSpeedDial onErrorRequest={() => setDevError(true)} accent="grayscale" />
			</div>
		</motion.div>
	);
}
