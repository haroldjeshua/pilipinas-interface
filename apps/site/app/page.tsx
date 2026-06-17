import Link from "next/link";

export default function Home() {
	return (
		<main className="min-h-dvh flex flex-col items-center justify-center px-6 py-16" style={{ backgroundColor: "var(--ph-surface-page)", color: "var(--ph-text-primary)" }}>
			{/* PH flag colors as accent — provisional */}
			<div className="flex gap-1.5 mb-8" aria-hidden="true">
				<svg
					width={100}
					height={100}
					viewBox="0 0 100 100"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<rect width={100} height={100} rx={8} fill="black" />
					<path
						d="M10 27C10 24.7909 11.7909 23 14 23H31C33.2091 23 35 24.7909 35 27V73C35 75.2091 33.2091 77 31 77H14C11.7909 77 10 75.2091 10 73V27Z"
						fill="white"
					/>
					<path
						d="M16.5 26.937C16.5 28.0416 15.6046 28.937 14.5 28.937C13.3954 28.937 12.5 28.0416 12.5 26.937C12.5 25.8324 13.3954 24.937 14.5 24.937C15.6046 24.937 16.5 25.8324 16.5 26.937Z"
						fill="#FED141"
					/>
					<path
						d="M43 48C40.7909 48 39 46.2091 39 44V27C39 24.7909 40.7909 23 43 23H85C87.2091 23 89 24.7909 89 27V44C89 46.2091 87.2091 48 85 48H43Z"
						fill="#0032A0"
					/>
					<path
						d="M43 77C40.7909 77 39 75.2091 39 73V56C39 53.7909 40.7909 52 43 52H85C87.2091 52 89 53.7909 89 56V73C89 75.2091 87.2091 77 85 77H43Z"
						fill="#BF0D3E"
					/>
					<path
						d="M19.6367 26.118C19.7511 25.7661 20.2489 25.7661 20.3633 26.118C20.4144 26.2754 20.5611 26.382 20.7265 26.382C21.0966 26.382 21.2504 26.8555 20.9511 27.0729C20.8172 27.1702 20.7612 27.3426 20.8123 27.5C20.9266 27.8519 20.5239 28.1445 20.2245 27.9271C20.0906 27.8298 19.9094 27.8298 19.7755 27.9271C19.4761 28.1445 19.0734 27.8519 19.1877 27.5C19.2388 27.3426 19.1828 27.1702 19.0489 27.0729C18.7496 26.8555 18.9034 26.382 19.2735 26.382C19.4389 26.382 19.5856 26.2754 19.6367 26.118Z"
						fill="#FED141"
					/>
					<path
						d="M24.6367 26.118C24.7511 25.7661 25.2489 25.7661 25.3633 26.118C25.4144 26.2754 25.5611 26.382 25.7265 26.382C26.0966 26.382 26.2504 26.8555 25.9511 27.0729C25.8172 27.1702 25.7612 27.3426 25.8123 27.5C25.9266 27.8519 25.5239 28.1445 25.2245 27.9271C25.0906 27.8298 24.9094 27.8298 24.7755 27.9271C24.4761 28.1445 24.0734 27.8519 24.1877 27.5C24.2388 27.3426 24.1828 27.1702 24.0489 27.0729C23.7496 26.8555 23.9034 26.382 24.2735 26.382C24.4389 26.382 24.5856 26.2754 24.6367 26.118Z"
						fill="#FED141"
					/>
					<path
						d="M29.6367 26.118C29.7511 25.7661 30.2489 25.7661 30.3633 26.118C30.4144 26.2754 30.5611 26.382 30.7265 26.382C31.0966 26.382 31.2504 26.8555 30.9511 27.0729C30.8172 27.1702 30.7612 27.3426 30.8123 27.5C30.9266 27.8519 30.5239 28.1445 30.2245 27.9271C30.0906 27.8298 29.9094 27.8298 29.7755 27.9271C29.4761 28.1445 29.0734 27.8519 29.1877 27.5C29.2388 27.3426 29.1828 27.1702 29.0489 27.0729C28.7496 26.8555 28.9034 26.382 29.2735 26.382C29.4389 26.382 29.5856 26.2754 29.6367 26.118Z"
						fill="#FED141"
					/>
				</svg>
			</div>

			<h1 className="text-4xl font-semibold mb-3 text-pretty text-center">
				Pilipinas Interface
			</h1>

			<p className="text-base mb-8 text-balance text-center max-w-md" style={{ color: "var(--ph-text-secondary)" }}>
				A design and frontend foundation for Filipino builders
			</p>

			<span className="block w-12 h-px mb-8" style={{ backgroundColor: "var(--ph-border-default)" }} />

			<p className="text-sm text-center max-w-sm leading-relaxed text-pretty" style={{ color: "var(--ph-text-tertiary)" }}>
				Colors, typography, interaction patterns, foundational components and
				documented thinking — so the next Filipino builder doesn&apos;t start
				from zero.
			</p>

			<nav className="mt-12 flex gap-8 text-xs font-medium" style={{ color: "var(--ph-text-tertiary)" }}>
				<Link href="/docs/knowledge/research" style={{ color: "var(--ph-text-link)" }} className="hover:opacity-80 transition-opacity">
					Research
				</Link>
				<Link href="/docs/foundations/patterns" style={{ color: "var(--ph-text-link)" }} className="hover:opacity-80 transition-opacity">
					Patterns
				</Link>
				<Link href="/docs/foundations/tokens" style={{ color: "var(--ph-text-link)" }} className="hover:opacity-80 transition-opacity">
					Tokens
				</Link>
			</nav>

			<div className="mt-8">
				<span className="inline-flex items-center gap-2 text-xs" style={{ color: "var(--ph-text-tertiary)" }}>
					<span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--ph-status-success)" }} />
					Building in public
				</span>
			</div>
		</main>
	);
}
