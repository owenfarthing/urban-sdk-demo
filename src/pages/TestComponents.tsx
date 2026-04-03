import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import AppHeader from '../components/ui/AppHeader';
import Button from '../components/ui/Button';
import IconButton from '../components/ui/IconButton';
import TextField from '../components/ui/TextField';
import AutoComplete from '../components/ui/AutoComplete';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import Slider from '../components/ui/Slider';
import Popper from '../components/ui/Popper';
import styles from './TestComponents.module.css';

const SunIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
		<circle cx="12" cy="12" r="5" />
		<line x1="12" y1="1" x2="12" y2="3" />
		<line x1="12" y1="21" x2="12" y2="23" />
		<line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
		<line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
		<line x1="1" y1="12" x2="3" y2="12" />
		<line x1="21" y1="12" x2="23" y2="12" />
		<line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
		<line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
	</svg>
);

const MoonIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
		<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
	</svg>
);

const StarIcon = () => (
	<svg viewBox="0 0 24 24" fill="currentColor">
		<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
	</svg>
);

const HeartIcon = () => (
	<svg viewBox="0 0 24 24" fill="currentColor">
		<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
	</svg>
);

const SAMPLE_CITIES = [
	'Jacksonville',
	'Miami',
	'Tampa',
	'Orlando',
	'St. Petersburg',
	'Tallahassee',
	'Fort Lauderdale',
	'Cape Coral',
	'Gainesville',
	'Pensacola',
];

export default function TestComponents() {
	const { theme, toggleTheme } = useTheme();

	const [textValue, setTextValue] = useState('');
	const [autoValue, setAutoValue] = useState('');
	const [modalOpen, setModalOpen] = useState(false);
	const [sliderA, setSliderA] = useState(40);
	const [sliderB, setSliderB] = useState(70);
	const [popperOpen, setPopperOpen] = useState(false);
	const popperAnchorRef = useRef<HTMLButtonElement>(null);

	return (
		<div className={styles.page}>
			<AppHeader
				left={<h1 className={styles.headerTitle}>Component Library</h1>}
				right={
					<IconButton
						variant="outlined"
						accent="periwinkle"
						icon={theme === 'dark' ? <SunIcon /> : <MoonIcon />}
						onClick={toggleTheme}
						size="md"
					/>
				}
			/>

			<main className={styles.main}>
				{/* Buttons */}
				<motion.section
					className={styles.section}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.1 }}
				>
					<h2 className={styles.sectionTitle}>Buttons</h2>
					<div className={styles.row}>
						<Button variant="filled" accent="teal">
							Teal Filled
						</Button>
						<Button variant="filled" accent="periwinkle">
							Periwinkle
						</Button>
						<Button variant="filled" accent="steel">
							Steel Filled
						</Button>
						<Button variant="filled" accent="peach">
							Peach Filled
						</Button>
					</div>
					<div className={styles.row}>
						<Button variant="outlined" accent="teal">
							Teal Outlined
						</Button>
						<Button variant="outlined" accent="periwinkle">
							Periwinkle
						</Button>
						<Button variant="outlined" accent="steel">
							Steel Outlined
						</Button>
						<Button variant="outlined" accent="peach">
							Peach Outlined
						</Button>
					</div>
					<div className={styles.row}>
						<Button variant="filled" accent="teal" disabled>
							Disabled
						</Button>
					</div>
				</motion.section>

				{/* Icon Buttons */}
				<motion.section
					className={styles.section}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.15 }}
				>
					<h2 className={styles.sectionTitle}>Icon Buttons</h2>
					<div className={styles.row}>
						<IconButton variant="filled" accent="teal" icon={<StarIcon />} />
						<IconButton variant="filled" accent="periwinkle" icon={<HeartIcon />} />
						<IconButton variant="filled" accent="steel" icon={<StarIcon />} />
						<IconButton variant="filled" accent="peach" icon={<HeartIcon />} />
					</div>
					<div className={styles.row}>
						<IconButton variant="outlined" accent="teal" icon={<StarIcon />} />
						<IconButton variant="outlined" accent="periwinkle" icon={<HeartIcon />} />
						<IconButton variant="outlined" accent="steel" icon={<StarIcon />} />
						<IconButton variant="outlined" accent="peach" icon={<HeartIcon />} />
					</div>
				</motion.section>

				{/* Inputs */}
				<motion.section
					className={styles.section}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.2 }}
				>
					<h2 className={styles.sectionTitle}>Inputs</h2>
					<div className={styles.inputRow}>
						<TextField
							label="Text Field"
							placeholder="Type something..."
							value={textValue}
							onChange={setTextValue}
						/>
						<AutoComplete
							label="Auto Complete"
							placeholder="Search cities..."
							value={autoValue}
							onChange={setAutoValue}
							options={SAMPLE_CITIES}
						/>
					</div>
				</motion.section>

				{/* Sliders */}
				<motion.section
					className={styles.section}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.22 }}
				>
					<h2 className={styles.sectionTitle}>Sliders</h2>
					<div className={styles.inputRow}>
						<Slider label={`Teal — ${sliderA}`} value={sliderA} onChange={setSliderA} accent="teal" />
						<Slider
							label={`Periwinkle — ${sliderB}`}
							value={sliderB}
							onChange={setSliderB}
							accent="periwinkle"
						/>
					</div>
					<div className={styles.inputRow}>
						<Slider label="Steel (disabled)" value={50} onChange={() => {}} accent="steel" disabled />
						<Slider label="Peach" value={60} onChange={() => {}} accent="peach" />
					</div>
				</motion.section>

				{/* Popper */}
				<motion.section
					className={styles.section}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.24 }}
				>
					<h2 className={styles.sectionTitle}>Popper</h2>
					<div className={styles.row}>
						<Button
							variant="filled"
							accent="teal"
							ref={popperAnchorRef}
							onClick={() => setPopperOpen((v) => !v)}
						>
							Toggle Popper
						</Button>
						<Popper
							open={popperOpen}
							onClose={() => setPopperOpen(false)}
							anchorEl={popperAnchorRef.current}
						>
							<p className={styles.cardText}>
								This popper grows in with a spring bounce and closes on outside click or Escape.
							</p>
						</Popper>
					</div>
				</motion.section>

				{/* Cards */}
				<motion.section
					className={styles.section}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.25 }}
				>
					<h2 className={styles.sectionTitle}>Cards</h2>
					<div className={styles.row}>
						<Card variant="floating" padding={24}>
							<div>
								<h3 className={styles.cardTitle}>Floating Card</h3>
								<p className={styles.cardText}>Subtle border with a box shadow for elevated content.</p>
							</div>
						</Card>
						<Card variant="outlined" padding={24}>
							<div>
								<h3 className={styles.cardTitle}>Outlined Card</h3>
								<p className={styles.cardText}>
									Transparent background with a strong border for grouped content.
								</p>
							</div>
						</Card>
					</div>
				</motion.section>

				{/* Modal */}
				<motion.section
					className={styles.section}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3 }}
				>
					<h2 className={styles.sectionTitle}>Modal</h2>
					<Button variant="filled" accent="periwinkle" onClick={() => setModalOpen(true)}>
						Open Modal
					</Button>
					<Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Demo Modal">
						<p>
							This is a modal with backdrop blur, animated entry/exit, Escape key support, and overlay
							click to close.
						</p>
					</Modal>
				</motion.section>
			</main>
		</div>
	);
}
