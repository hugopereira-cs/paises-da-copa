/**
 * Componente de rodapé editorial com créditos e link social.
 */
export function Footer() {
	return (
		<footer className="w-full border-t border-border bg-ground">
			<div className="mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-2 px-4 py-6 text-[13px] text-ink-muted md:flex-row md:items-center md:gap-4 md:px-10">
				<p>
					2026, desenvolvido por{' '}
					<a
						href="https://www.linkedin.com/in/hugopereiradev/"
						target="_blank"
						rel="noopener noreferrer"
						className="rounded font-semibold text-ink underline decoration-border-strong underline-offset-[3px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
					>
						Hugo Pereira
					</a>
				</p>
				<p>Países da Copa 2026</p>
			</div>
		</footer>
	);
}
