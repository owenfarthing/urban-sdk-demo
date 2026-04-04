import { useQueryClient } from '@tanstack/react-query';
import SpeedDial from '../ui/SpeedDial';
import { WrenchIcon } from '../icons';
import { DEV_OPTIONS } from '../../config/constants';
import type { Accent } from '../ui/Button';

interface DevSpeedDialProps {
	onErrorRequest: () => void;
	accent?: Accent | 'grayscale' | 'primary';
}

export default function DevSpeedDial({ onErrorRequest, accent = 'teal' }: DevSpeedDialProps) {
	const queryClient = useQueryClient();

	const handleDevAction = (value: unknown) => {
		const action = value as string;
		if (action === 'error') onErrorRequest();
		if (action === 'refresh') {
			// resetQueries removes cached data so isLoading returns to true on the next fetch,
			// forcing loading states to show instead of just isFetching (background refetch).
			queryClient.resetQueries();
		}
	};

	return (
		<SpeedDial
			icon={<WrenchIcon />}
			options={DEV_OPTIONS}
			onSelect={handleDevAction}
			direction="top-left"
			tooltip="Developer actions [⌘+D]"
			shortcutKey="d"
			tooltipDirection="right"
			iconButtonProps={{ variant: 'outlined', accent, shape: 'circle' }}
		/>
	);
}
