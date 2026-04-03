import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { ThemeProvider } from './context/ThemeContext';
import ErrorBoundary from './components/ui/ErrorBoundary';
import Home from './pages/Home';
import TestComponents from './pages/TestComponents';
import NotFound from './pages/NotFound';

export default function App() {
	return (
		<ThemeProvider>
			<ErrorBoundary>
				<BrowserRouter>
					<Routes>
						<Route path="/" element={<Navigate to="/home" replace />} />
						<Route path="/home" element={<Home />} />
						<Route path="/test" element={<TestComponents />} />
						<Route path="*" element={<NotFound />} />
					</Routes>
				</BrowserRouter>
			</ErrorBoundary>
		</ThemeProvider>
	);
}
