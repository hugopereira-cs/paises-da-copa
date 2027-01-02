import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

function getInitialTheme(): 'light' | 'dark' {
	try {
		const saved = localStorage.getItem('theme');
		if (saved === 'light' || saved === 'dark') return saved;
	} catch {
		// Ignora falhas de acesso ao localStorage (ex.: modo privado restrito)
	}

	if (typeof window.matchMedia === 'function') {
		return window.matchMedia('(prefers-color-scheme: dark)').matches
			? 'dark'
			: 'light';
	}

	return 'light';
}

/**
 * Componente para alternar entre modo claro e escuro.
 */
export function ThemeToggle() {
	const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', theme);
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Ignora falhas de escrita no localStorage
		}
	}, [theme]);

	const toggleTheme = () => {
		setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
	};

	return (
		<button
			type="button"
			onClick={toggleTheme}
			className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink transition-[background-color,border-color,color] duration-200 ease-out hover:border-border-strong hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
			aria-label={
				theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'
			}
		>
			{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
		</button>
	);
}
