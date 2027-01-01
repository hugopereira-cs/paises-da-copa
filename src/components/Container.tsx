import type { ReactNode } from 'react';

interface ContainerProps {
	/** Elementos filhos que serão renderizados dentro do container */
	children: ReactNode;
}

/**
 * Componente de layout principal que estrutura a página de ponta a ponta.
 * @param props - Propriedades do componente.
 */
export function Container({ children }: ContainerProps) {
	return (
		<div className="flex min-h-screen w-full flex-col bg-ground text-ink">
			{children}
		</div>
	);
}
