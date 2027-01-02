import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { Container } from './Container';
import { Footer } from './Footer';
import { Header } from './Header';
import { TextSection } from './TextSection';

describe('Componentes estruturais e integração da App', () => {
	it('renderiza Container com seus elementos filhos', () => {
		render(
			<Container>
				<span>Conteúdo principal</span>
			</Container>,
		);

		expect(screen.getByText('Conteúdo principal')).toBeInTheDocument();
	});

	it('renderiza Header com logotipo, marca e alternador de tema', () => {
		render(<Header />);

		expect(
			screen.getByRole('img', { name: 'Logo Países da Copa 2026' }),
		).toBeInTheDocument();
		expect(screen.getByText('Copa 2026')).toBeInTheDocument();
		expect(
			screen.getByRole('button', { name: /Ativar modo/i }),
		).toBeInTheDocument();
	});

	it('renderiza TextSection com título editorial e contagem de 48 seleções', () => {
		render(<TextSection />);

		expect(
			screen.getByRole('heading', { level: 1, name: /Países da Copa 2026/i }),
		).toBeInTheDocument();
		expect(screen.getByText('48 seleções')).toBeInTheDocument();
	});

	it('renderiza Footer com link externo seguro', () => {
		render(<Footer />);

		const link = screen.getByRole('link', { name: 'Hugo Pereira' });
		expect(link).toHaveAttribute(
			'href',
			'https://www.linkedin.com/in/hugopereiradev/',
		);
		expect(link).toHaveAttribute('target', '_blank');
		expect(link).toHaveAttribute('rel', 'noopener noreferrer');
	});

	it('integra a aplicação completa preservando cabeçalho e rodapé mesmo quando o fetch falha', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Offline'));

		render(<App />);

		await waitFor(() => {
			expect(screen.getByRole('alert')).toHaveTextContent(
				'Não foi possível carregar os dados dos países.',
			);
		});

		expect(screen.getByText('Copa 2026')).toBeInTheDocument();
		expect(
			screen.getByRole('heading', { level: 1, name: /Países da Copa 2026/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole('link', { name: 'Hugo Pereira' }),
		).toBeInTheDocument();
	});
});
