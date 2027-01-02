import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useCountries } from './useCountries';

const mockApiCountries = [
	{
		cca3: 'BRA',
		flags: { svg: 'https://flagcdn.com/br.svg' },
		continents: ['South America'],
		languages: { por: 'Portuguese' },
		currencies: { BRL: { name: 'Brazilian real', symbol: 'R$' } },
		area: 8515767,
		population: 212559409,
	},
	{
		cca3: 'GBR',
		flags: { svg: 'https://flagcdn.com/gb.svg' },
		continents: ['Europe'],
		languages: { eng: 'English' },
		currencies: { GBP: { name: 'British pound', symbol: '£' } },
		area: 242900,
		population: 67215293,
	},
];

describe('useCountries', () => {
	it('carrega, mescla, traduz e aplica overrides de bandeira para Inglaterra e Escócia', async () => {
		const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(JSON.stringify(mockApiCountries), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		const { result } = renderHook(() => useCountries());

		expect(result.current.loading).toBe(true);
		expect(result.current.error).toBeNull();

		await waitFor(() => {
			expect(result.current.loading).toBe(false);
		});

		expect(fetchSpy).toHaveBeenCalledWith(
			expect.stringMatching(/\/countries\.json$/),
			expect.objectContaining({ signal: expect.any(AbortSignal) }),
		);
		expect(result.current.error).toBeNull();
		expect(result.current.data).toHaveLength(48);

		const brasil = result.current.data.find((c) => c.name === 'Brasil');
		expect(brasil).toMatchObject({
			code: 'BRA',
			flag: 'https://flagcdn.com/br.svg',
			continent: 'América do Sul',
			languages: ['Português'],
			currencies: ['Real brasileiro (R$)'],
			area: 8515767,
			population: 212559409,
		});

		const inglaterra = result.current.data.find((c) => c.name === 'Inglaterra');
		expect(inglaterra?.flag).toBe('https://flagcdn.com/gb-eng.svg');

		const escocia = result.current.data.find((c) => c.name === 'Escócia');
		expect(escocia?.flag).toBe('https://flagcdn.com/gb-sct.svg');

		// País ausente na resposta parcial mantém apenas dados locais sem quebrar
		const argentina = result.current.data.find((c) => c.name === 'Argentina');
		expect(argentina).toEqual({ id: 5, name: 'Argentina', code: 'ARG' });
	});

	it('trata campos opcionais ausentes no JSON sem lançar exceções', async () => {
		vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(
				JSON.stringify([
					{
						cca3: 'BRA',
					},
				]),
				{ status: 200 },
			),
		);

		const { result } = renderHook(() => useCountries());

		await waitFor(() => {
			expect(result.current.loading).toBe(false);
		});

		expect(result.current.error).toBeNull();
		const brasil = result.current.data.find((c) => c.name === 'Brasil');
		expect(brasil?.flag).toBeUndefined();
		expect(brasil?.continent).toBe('N/A');
		expect(brasil?.languages).toEqual([]);
		expect(brasil?.currencies).toEqual([]);
	});

	it('define mensagem de erro quando o servidor retorna status HTTP de falha (ex.: 500)', async () => {
		const consoleErrorSpy = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});
		vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('Internal Server Error', { status: 500 }),
		);

		const { result } = renderHook(() => useCountries());

		await waitFor(() => {
			expect(result.current.loading).toBe(false);
		});

		expect(result.current.error).toBe(
			'Não foi possível carregar os dados dos países.',
		);
		expect(consoleErrorSpy).toHaveBeenCalled();
	});

	it('define mensagem de erro quando ocorre falha de rede', async () => {
		const consoleErrorSpy = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});
		vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(
			new TypeError('Failed to fetch'),
		);

		const { result } = renderHook(() => useCountries());

		await waitFor(() => {
			expect(result.current.loading).toBe(false);
		});

		expect(result.current.error).toBe(
			'Não foi possível carregar os dados dos países.',
		);
		expect(consoleErrorSpy).toHaveBeenCalled();
	});

	it('define mensagem de erro quando o JSON retornado é inválido ou não é um array', async () => {
		const consoleErrorSpy = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});
		vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(JSON.stringify({ invalid: true }), { status: 200 }),
		);

		const { result } = renderHook(() => useCountries());

		await waitFor(() => {
			expect(result.current.loading).toBe(false);
		});

		expect(result.current.error).toBe(
			'Não foi possível carregar os dados dos países.',
		);
		expect(consoleErrorSpy).toHaveBeenCalled();
	});

	it('aborta a requisição pendente ao desmontar o hook sem registrar erro espúrio', () => {
		const consoleErrorSpy = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});
		let capturedSignal: AbortSignal | undefined;

		vi.spyOn(globalThis, 'fetch').mockImplementation((_url, init) => {
			capturedSignal = init?.signal ?? undefined;
			return new Promise((_resolve, reject) => {
				init?.signal?.addEventListener('abort', () => {
					reject(new DOMException('Aborted', 'AbortError'));
				});
			});
		});

		const { unmount } = renderHook(() => useCountries());
		expect(capturedSignal?.aborted).toBe(false);

		unmount();
		expect(capturedSignal?.aborted).toBe(true);
		expect(consoleErrorSpy).not.toHaveBeenCalled();
	});
});
