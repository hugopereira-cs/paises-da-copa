import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle';

function mockMatchMedia(matches: boolean) {
	Object.defineProperty(window, 'matchMedia', {
		writable: true,
		configurable: true,
		value: vi.fn().mockImplementation((query: string) => ({
			matches,
			media: query,
			onchange: null,
			addListener: vi.fn(),
			removeListener: vi.fn(),
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			dispatchEvent: vi.fn(),
		})),
	});
}

describe('ThemeToggle', () => {
	it('inicia no modo claro por padrão e alterna para modo escuro persistindo no localStorage', async () => {
		mockMatchMedia(false);
		const user = userEvent.setup();

		render(<ThemeToggle />);

		const button = screen.getByRole('button', { name: 'Ativar modo escuro' });
		expect(document.documentElement.getAttribute('data-theme')).toBe('light');
		expect(localStorage.getItem('theme')).toBe('light');

		await user.click(button);

		expect(
			screen.getByRole('button', { name: 'Ativar modo claro' }),
		).toBeInTheDocument();
		expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
		expect(localStorage.getItem('theme')).toBe('dark');
	});

	it('respeita o tema salvo previamente no localStorage', () => {
		mockMatchMedia(false);
		localStorage.setItem('theme', 'dark');

		render(<ThemeToggle />);

		expect(
			screen.getByRole('button', { name: 'Ativar modo claro' }),
		).toBeInTheDocument();
		expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
	});

	it('respeita a preferência do sistema (prefers-color-scheme: dark) quando não há tema salvo', () => {
		mockMatchMedia(true);

		render(<ThemeToggle />);

		expect(
			screen.getByRole('button', { name: 'Ativar modo claro' }),
		).toBeInTheDocument();
		expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
	});

	it('ignora valores inválidos no localStorage e usa a preferência do sistema', () => {
		mockMatchMedia(true);
		localStorage.setItem('theme', 'sepia-invalido');

		render(<ThemeToggle />);

		expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
		expect(localStorage.getItem('theme')).toBe('dark');
	});

	it('não quebra quando o localStorage lança SecurityError', async () => {
		mockMatchMedia(false);
		vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
			throw new DOMException('Blocked', 'SecurityError');
		});
		vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
			throw new DOMException('Blocked', 'SecurityError');
		});

		const user = userEvent.setup();
		render(<ThemeToggle />);

		const button = screen.getByRole('button', { name: 'Ativar modo escuro' });
		await user.click(button);

		expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
	});
});
