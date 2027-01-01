import logo from '../assets/logo.png';
import { ThemeToggle } from './ThemeToggle';

/**
 * Componente de cabeçalho editorial da aplicação.
 * Contém o logotipo, a marca principal e o alternador de temas.
 */
export function Header() {
	return (
		<header className="sticky top-0 z-30 w-full border-b border-border bg-ground/95 backdrop-blur-sm">
			<div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-4 py-3 md:px-10 md:py-4">
				<div className="flex min-w-0 items-center gap-3">
					<img
						src={logo}
						alt="Logo Países da Copa 2026"
						className="block h-[30px] w-[30px] shrink-0 object-contain md:h-[34px] md:w-[34px]"
					/>
					<span className="whitespace-nowrap font-display text-[18px] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
						Copa 2026
					</span>
				</div>

				<div className="flex shrink-0 items-center">
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}
