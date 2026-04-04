export default function SortIcon({ className }: { className?: string }) {
	return (
		<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
			<path d="M7 4v16" />
			<path d="M7 4l-3 3" />
			<path d="M7 4l3 3" />
			<path d="M17 20V4" />
			<path d="M17 20l-3-3" />
			<path d="M17 20l3-3" />
		</svg>
	);
}
