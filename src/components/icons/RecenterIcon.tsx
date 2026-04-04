export default function RecenterIcon({ className }: { className?: string }) {
	return (
		<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
			<circle cx="12" cy="12" r="3" />
			<path d="M12 2v4" />
			<path d="M12 18v4" />
			<path d="M2 12h4" />
			<path d="M18 12h4" />
		</svg>
	);
}
