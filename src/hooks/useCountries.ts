import { useEffect, useState } from 'react';
import { countries as localCountries } from '../data/countries';
import type { Country } from '../types/country';
import {
	translateContinent,
	translateCurrency,
	translateLanguage,
} from '../utils/translations';

interface ApiCountry {
	cca3: string;
	flags?: { svg?: string };
	continents?: string[];
	languages?: Record<string, string>;
	currencies?: Record<string, { name?: string; symbol?: string }>;
	area?: number;
	population?: number;
}

/**
 * Hook customizado para carregar informações dos países a partir do arquivo estático
 * `public/countries.json`. O hook mescla os dados estáticos (id, name, code) com as
 * informações adicionais obtidas do JSON (bandeira, continente, idiomas, moedas,
 * área e população).
 *
 * @returns {{ data: Country[]; loading: boolean; error: string | null }}
 *          Um objeto contendo a lista de países, o estado de carregamento e
 *          uma mensagem de erro, se houver.
 */
export function useCountries() {
	const [data, setData] = useState<Country[]>(localCountries);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const controller = new AbortController();

		const fetchCountries = async () => {
			try {
				const baseUrl = (import.meta.env.BASE_URL || '/').replace(
					/([^/])$/,
					'$1/',
				);
				const response = await fetch(`${baseUrl}countries.json`, {
					signal: controller.signal,
				});
				if (!response.ok) throw new Error(`HTTP ${response.status}`);

				const apiCountries: unknown = await response.json();
				if (!Array.isArray(apiCountries)) {
					throw new Error('Formato de dados inválido');
				}

				const typedCountries = apiCountries as ApiCountry[];

				const mergedData: Country[] = localCountries.map((local) => {
					const apiData = typedCountries.find((c) => c?.cca3 === local.code);
					if (!apiData) return local;

					// Bandeira padrão – sobrescreve para Inglaterra/Escócia quando necessário
					let flag = apiData.flags?.svg;
					if (local.name === 'Inglaterra') {
						flag = 'https://flagcdn.com/gb-eng.svg';
					} else if (local.name === 'Escócia') {
						flag = 'https://flagcdn.com/gb-sct.svg';
					}

					const languages = Object.entries(apiData.languages || {}).map(
						([code, name]) => translateLanguage(code, name),
					);
					const currencies = Object.entries(apiData.currencies || {}).map(
						([code, info]) => translateCurrency(code, info?.symbol),
					);

					return {
						...local,
						flag,
						continent: translateContinent(apiData.continents?.[0] || 'N/A'),
						languages,
						currencies,
						area: apiData.area,
						population: apiData.population,
					};
				});

				if (!controller.signal.aborted) {
					setData(mergedData);
					setError(null);
				}
			} catch (err) {
				if (controller.signal.aborted) return;
				console.error('Erro ao buscar países:', err);
				setError('Não foi possível carregar os dados dos países.');
			} finally {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			}
		};

		fetchCountries();

		return () => {
			controller.abort();
		};
	}, []);

	return { data, loading, error };
}
