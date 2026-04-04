import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import ErrorBoundary from './components/ui/ErrorBoundary';
import Maps from './pages/Maps';
import MapDetail from './pages/MapDetail';
import TestComponents from './pages/TestComponents';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 5 * 60 * 1000,
			refetchOnMount: true,
			refetchOnWindowFocus: false,
			refetchOnReconnect: false,
		},
	},
});

function AnimatedRoutes() {
	const location = useLocation();
	return (
		<AnimatePresence mode="wait">
			<Routes location={location} key={location.pathname}>
				<Route path="/" element={<Navigate to="/maps" replace />} />
				<Route path="/maps" element={<Maps />} />
				<Route path="/maps/:mapId" element={<MapDetail />} />
				<Route path="/test" element={<TestComponents />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</AnimatePresence>
	);
}

export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<ThemeProvider>
				<ErrorBoundary>
					<BrowserRouter>
						<AnimatedRoutes />
					</BrowserRouter>
				</ErrorBoundary>
			</ThemeProvider>
		</QueryClientProvider>
	);
}
