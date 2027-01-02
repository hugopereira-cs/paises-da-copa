import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Country } from '../types/country';
import { CountryModal } from './CountryModal';

const brasil: Country = {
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

describe('CountryModal', () => {
	it('não renderiza o diálogo quando country é null', () => {
		render(<CountryModal country={null} onClose={vi.fn()} />);

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(document.body.style.overflow).toBe('');
	});

	it('exibe todas as informações formatadas e trava o scroll do body ao abrir', () => {
		render(<CountryModal country={brasil} onClose={vi.fn()} />);

		const dialog = screen.getByRole('dialog');
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(screen.getByRole('heading', { name: 'Brasil' })).toBeInTheDocument();
		expect(screen.getByText('BRA')).toBeInTheDocument();
		expect(screen.getByText('América do Sul')).toBeInTheDocument();
		expect(screen.getByText('212.559.409')).toBeInTheDocument();
		expect(screen.getByText('8.515.767 km²')).toBeInTheDocument();
		expect(screen.getByText('Real brasileiro (R$)')).toBeInTheDocument();
		expect(screen.getByText('Português')).toBeInTheDocument();
		expect(
			screen.getByRole('img', { name: 'Bandeira de Brasil' }),
		).toHaveAttribute('src', brasil.flag);
		expect(document.body.style.overflow).toBe('hidden');
	});

	it('fecha o modal ao clicar no botão de fechar, no backdrop ou pressionar Escape', async () => {
		const user = userEvent.setup();
		const onClose = vi.fn();

		render(<CountryModal country={brasil} onClose={onClose} />);

		await user.click(screen.getByRole('button', { name: 'Fechar modal' }));
		expect(onClose).toHaveBeenCalledTimes(1);

		await user.click(screen.getByTestId('modal-backdrop'));
		expect(onClose).toHaveBeenCalledTimes(2);

		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onClose).toHaveBeenCalledTimes(3);
	});

	it('não fecha o modal ao pressionar outras teclas além de Escape', () => {
		const onClose = vi.fn();
		render(<CountryModal country={brasil} onClose={onClose} />);

		fireEvent.keyDown(window, { key: 'Enter' });
		fireEvent.keyDown(window, { key: 'a' });

		expect(onClose).not.toHaveBeenCalled();
	});

	it('move o foco para o botão fechar ao abrir e restaura foco e overflow ao fechar', () => {
		vi.useFakeTimers();

		const trigger = document.createElement('button');
		trigger.textContent = 'Abrir';
		document.body.appendChild(trigger);
		trigger.focus();

		const { rerender } = render(
			<CountryModal country={brasil} onClose={vi.fn()} />,
		);

		vi.advanceTimersByTime(100);
		expect(screen.getByRole('button', { name: 'Fechar modal' })).toHaveFocus();

		rerender(<CountryModal country={null} onClose={vi.fn()} />);

		expect(document.body.style.overflow).toBe('');
		expect(trigger).toHaveFocus();

		trigger.remove();
		vi.useRealTimers();
	});

	it('exibe N/A para campos ausentes ou vazios e não renderiza imagem sem bandeira', () => {
		const incompleteCountry: Country = {
			id: 99,
			name: 'País Incompleto',
			code: 'INC',
			languages: [],
			currencies: [],
		};

		render(<CountryModal country={incompleteCountry} onClose={vi.fn()} />);

		expect(screen.queryByRole('img')).not.toBeInTheDocument();
		expect(screen.getAllByText('N/A')).toHaveLength(5);
	});

	it('exibe corretamente valores numéricos iguais a zero em vez de N/A', () => {
		const zeroCountry: Country = {
			id: 100,
			name: 'Território Zero',
			code: 'ZER',
			area: 0,
			population: 0,
		};

		render(<CountryModal country={zeroCountry} onClose={vi.fn()} />);

		expect(screen.getByText('0')).toBeInTheDocument();
		expect(screen.getByText('0 km²')).toBeInTheDocument();
	});
});
