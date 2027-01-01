import { countries } from '../data/countries';

/**
 * Exibe a abertura editorial da página com título display, subtítulo e contagem de seleções.
 */
export function TextSection() {
	return (
		<section className="mb-5 flex flex-col justify-between gap-2 border-b border-border pb-5 md:mb-6 md:flex-row md:items-end md:gap-6 md:pb-6">
			<div className="max-w-[720px]">
				<h1 className="font-display text-[34px] font-bold leading-[1.05] tracking-[-0.035em] text-ink md:text-[48px]">
					Países da Copa <span className="text-accent">2026</span>
				</h1>
				<p className="mt-2.5 max-w-[64ch] text-[16px] text-ink-muted md:mt-3">
					Selecione um país para consultar continente, população, área, moeda e
					idiomas.
				</p>
			</div>
			<p className="whitespace-nowrap text-[13px] font-medium text-ink-muted tabular-nums md:pb-1">
				{countries.length} seleções
			</p>
		</section>
	);
}
