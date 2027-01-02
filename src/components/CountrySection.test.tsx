import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CountrySection } from './CountrySection';

describe('CountrySection', () => {
	it('exibe indicador de carregamento, renderiza os 48 países e abre/fecha o modal', async () => {
		let resolveFetch: ((res: Response) => void) | undefined;
		vi.spyOn(globalThis, 'fetch').mockImplementation(
			() =>
				new Promise<Response>((resolve) => {
					resolveFetch = resolve;
				}),
		);

		const user = userEvent.setup();
		render(<CountrySection />);

		expect(
			screen.getByRole('status', { name: 'Carregando países' }),
		).toBeInTheDocument();

		resolveFetch?.(
			new Response(
				JSON.stringify([
					{
						cca3: 'BRA',
						flags: { svg: 'https://flagcdn.com/br.svg' },
						continents: ['South America'],
						languages: { por: 'Portuguese' },
						currencies: { BRL: { name: 'Brazilian real', symbol: 'R$' } },
						area: 8515767,
						population: 212559409,
					},
				]),
				{ status: 200 },
			),
		);

		await waitFor(() => {
			expect(
				screen.getByRole('region', { name: 'Lista de países participantes' }),
			).toBeInTheDocument();
		});

		const cards = screen.getAllByRole('button');
		expect(cards).toHaveLength(48);

		await user.click(screen.getByRole('button', { name: /Brasil/i }));
		expect(screen.getByRole('dialog')).toBeInTheDocument();
		expect(screen.getByText('212.559.409')).toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: 'Fechar modal' }));
		await waitFor(() => {
			expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		});
	});

	it('exibe alerta de erro acessível quando a carga dos países falha', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('Not Found', { status: 404 }),
		);

		render(<CountrySection />);

		const alert = await screen.findByRole('alert');
		expect(alert).toHaveTextContent(
			'Não foi possível carregar os dados dos países.',
		);
		expect(
			screen.queryByRole('region', { name: 'Lista de países participantes' }),
		).not.toBeInTheDocument();
	});
});
