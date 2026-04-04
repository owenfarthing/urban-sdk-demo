import { useTheme } from '../../context/ThemeContext';
import { SunIcon, MoonIcon } from '../icons';
import IconButton from './IconButton';

export default function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();

	return (
		<IconButton
			variant="outlined"
			accent="periwinkle"
			icon={theme === 'dark' ? <SunIcon /> : <MoonIcon />}
			onClick={toggleTheme}
			size="sm"
			tooltip="Switch theme"
		/>
	);
}
