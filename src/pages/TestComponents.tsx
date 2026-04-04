import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { SunIcon, MoonIcon, StarIcon, HeartIcon } from '../components/icons';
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
