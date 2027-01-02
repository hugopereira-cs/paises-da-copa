import { describe, expect, it } from 'vitest';
import rawJsonData from '../../public/countries.json';
import { translateContinent, translateLanguage } from '../utils/translations';
import { countries } from './countries';

interface RawCountryJson {
	cca3: string;
	flags: { svg: string };
	continents: string[];
	languages: Record<string, string>;
	currencies: Record<string, { name: string; symbol: string }>;
	area: number;
	population: number;
}

const rawJson = rawJsonData as unknown as RawCountryJson[];

describe('Integridade dos dados dos países (countries.ts & public/countries.json)', () => {
	it('possui exatamente 48 seleções com IDs sequenciais únicos e nomes não vazios', () => {
		expect(countries).toHaveLength(48);

		const ids = countries.map((c) => c.id);
		expect(new Set(ids).size).toBe(48);
		expect(ids[0]).toBe(1);
		expect(ids[47]).toBe(48);

		const names = countries.map((c) => c.name.trim());
		expect(names.every((n) => n.length > 0)).toBe(true);
		expect(new Set(names).size).toBe(48);
	});

	it('possui códigos CCA3 válidos e sem duplicatas inesperadas (apenas GBR para Inglaterra/Escócia)', () => {
		const codeCounts = new Map<string, number>();

		for (const country of countries) {
			expect(country.code).toMatch(/^[A-Z]{3}$/);
			codeCounts.set(country.code, (codeCounts.get(country.code) ?? 0) + 1);
		}

		const duplicatedCodes = [...codeCounts.entries()]
			.filter(([, count]) => count > 1)
			.map(([code]) => code);

		expect(duplicatedCodes).toEqual(['GBR']);
	});

	it('corresponde integralmente aos registros de public/countries.json sem campos corrompidos', () => {
		const jsonByCode = new Map(rawJson.map((entry) => [entry.cca3, entry]));

		for (const country of countries) {
			const record = jsonByCode.get(country.code);
			expect(record, `Código ausente no JSON: ${country.code}`).toBeDefined();
			expect(record?.flags.svg).toMatch(/^https?:\/\//);
			expect(record?.continents.length).toBeGreaterThan(0);
			expect(translateContinent(record?.continents[0] ?? '')).not.toBe('');
			expect(Object.keys(record?.languages ?? {}).length).toBeGreaterThan(0);
			expect(Object.keys(record?.currencies ?? {}).length).toBeGreaterThan(0);
			expect(record?.area).toBeGreaterThan(0);
			expect(record?.population).toBeGreaterThan(0);
		}
	});

	it('traduz todos os idiomas presentes em public/countries.json sem retornar códigos ISO crus', () => {
		for (const record of rawJson) {
			for (const [code, fallback] of Object.entries(record.languages)) {
				const translated = translateLanguage(code, fallback);
				expect(translated.toLowerCase()).not.toBe(code.toLowerCase());
				expect(translated.trim().length).toBeGreaterThan(0);
			}
		}
	});
});
