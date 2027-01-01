import type { Country } from '../types/country';

interface CountryCardProps {
	/** Objeto contendo os dados do país a ser exibido */
	country: Country;
	/** Função de callback disparada ao clicar no card */
	onClick: (country: Country) => void;
}

/**
 * Componente que exibe um resumo editorial do país em formato de card interativo.
 * @param props - Propriedades do componente.
 */
export function CountryCard({ country, onClick }: CountryCardProps) {
	return (
		<button
			type="button"
			onClick={() => onClick(country)}
			aria-haspopup="dialog"
			className="group flex w-full cursor-pointer flex-col rounded-[12px] border border-border bg-surface p-2.5 text-left transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-[3px] hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground active:translate-y-0 md:p-3"
		>
			<div className="aspect-[3/2] w-full overflow-hidden rounded-[8px] border border-flag-border bg-surface-subtle">
				{country.flag && (
					<img
						src={country.flag}
						alt={`Bandeira de ${country.name}`}
						loading="lazy"
						className="block h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
					/>
				)}
			</div>
			<div className="mt-2.5 flex flex-col gap-0.5 px-0.5 md:mt-3">
				<h3 className="font-sans text-[16px] font-semibold leading-[1.3] text-ink">
					{country.name}
				</h3>
				{country.continent && (
					<p className="font-sans text-[13px] font-medium leading-[1.4] text-ink-muted">
						{country.continent}
					</p>
				)}
			</div>
		</button>
	);
}
