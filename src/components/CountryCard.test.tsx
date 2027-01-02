import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Country } from '../types/country';
import { CountryCard } from './CountryCard';

const fullCountry: Country = {
	id: 10,
	name: 'Brasil',
	code: 'BRA',
	flag: 'https://flagcdn.com/br.svg',
	continent: 'América do Sul',
	languages: ['Português'],
	currencies: ['Real brasileiro (R$)'],
	area: 8515767,
	population: 212559409,
};

describe('CountryCard', () => {
	it('renderiza nome, continente, bandeira e dispara onClick com o país', async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();

		render(<CountryCard country={fullCountry} onClick={onClick} />);

		const button = screen.getByRole('button', { name: /Brasil/i });
		expect(button).toHaveAttribute('aria-haspopup', 'dialog');
		expect(screen.getByText('América do Sul')).toBeInTheDocument();

		const img = screen.getByRole('img', { name: 'Bandeira de Brasil' });
		expect(img).toHaveAttribute('src', 'https://flagcdn.com/br.svg');
		expect(img).toHaveAttribute('loading', 'lazy');

		await user.click(button);
		expect(onClick).toHaveBeenCalledTimes(1);
		expect(onClick).toHaveBeenCalledWith(fullCountry);
	});

	it('renderiza sem quebrar quando bandeira e continente estão ausentes', () => {
		const minimalCountry: Country = {
			id: 99,
			name: 'Seleção Teste',
			code: 'TST',
		};

		render(<CountryCard country={minimalCountry} onClick={vi.fn()} />);

		expect(
			screen.getByRole('heading', { name: 'Seleção Teste' }),
		).toBeInTheDocument();
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
	});
});
