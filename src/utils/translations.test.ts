import { describe, expect, it } from 'vitest';
import {
	translateContinent,
	translateCurrency,
	translateLanguage,
} from './translations';

describe('translateContinent', () => {
	it('traduz todos os continentes mapeados para português', () => {
		expect(translateContinent('Africa')).toBe('África');
		expect(translateContinent('Antarctica')).toBe('Antártida');
		expect(translateContinent('Asia')).toBe('Ásia');
		expect(translateContinent('Europe')).toBe('Europa');
		expect(translateContinent('North America')).toBe('América do Norte');
		expect(translateContinent('Oceania')).toBe('Oceania');
		expect(translateContinent('South America')).toBe('América do Sul');
	});

	it('retorna o valor original quando o continente não está mapeado ou está vazio', () => {
		expect(translateContinent('Atlantis')).toBe('Atlantis');
		expect(translateContinent('N/A')).toBe('N/A');
		expect(translateContinent('')).toBe('');
	});
});

describe('translateLanguage', () => {
	it('traduz códigos ISO conhecidos com a primeira letra capitalizada', () => {
		expect(translateLanguage('por', 'Portuguese')).toBe('Português');
		expect(translateLanguage('eng', 'English')).toBe('Inglês');
		expect(translateLanguage('spa', 'Spanish')).toBe('Espanhol');
		expect(translateLanguage('fra', 'French')).toBe('Francês');
		expect(translateLanguage('jpn', 'Japanese')).toBe('Japonês');
	});

	it('normaliza espaços e maiúsculas no código do idioma', () => {
		expect(translateLanguage('  POR  ', 'Portuguese')).toBe('Português');
	});

	it('traduz idiomas da Copa 2026 sem suporte no Intl.DisplayNames sem expor código cru', () => {
		expect(translateLanguage('bar', 'Austro-Bavarian German')).toBe(
			'Alemão austro-bávaro',
		);
		expect(translateLanguage('ber', 'Berber')).toBe('Berbere');
		expect(translateLanguage('smi', 'Sami')).toBe('Sami');
		expect(translateLanguage('nzs', 'New Zealand Sign Language')).toBe(
			'Língua de sinais da Nova Zelândia',
		);
	});

	it('retorna o fallback quando o código é desconhecido, inválido ou vazio', () => {
		expect(translateLanguage('zzz', 'Idioma Desconhecido')).toBe(
			'Idioma Desconhecido',
		);
		expect(translateLanguage('!!!', 'Fallback Inválido')).toBe(
			'Fallback Inválido',
		);
		expect(translateLanguage('', 'Fallback Vazio')).toBe('Fallback Vazio');
	});
});

describe('translateCurrency', () => {
	it('traduz códigos de moeda conhecidos e anexa o símbolo', () => {
		expect(translateCurrency('BRL', 'R$')).toBe('Real brasileiro (R$)');
		expect(translateCurrency('USD', '$')).toBe('Dólar americano ($)');
		expect(translateCurrency('EUR', '€')).toBe('Euro (€)');
		expect(translateCurrency('gbp', '£')).toBe('Libra esterlina (£)');
	});

	it('omite parênteses quando o símbolo é ausente ou composto apenas de espaços', () => {
		expect(translateCurrency('BRL', '')).toBe('Real brasileiro');
		expect(translateCurrency('BRL', '   ')).toBe('Real brasileiro');
		expect(translateCurrency('BRL', undefined)).toBe('Real brasileiro');
	});

	it('faz fallback seguro para códigos de moeda desconhecidos ou inválidos', () => {
		expect(translateCurrency('XYZ', '¤')).toBe('XYZ (¤)');
		expect(translateCurrency('123', '$')).toBe('123 ($)');
		expect(translateCurrency('INVALID_CODE', '')).toBe('INVALID_CODE');
	});
});
