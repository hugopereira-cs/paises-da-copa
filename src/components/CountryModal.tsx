import { AnimatePresence, motion } from 'framer-motion';
import { Coins, Globe, MapPin, Maximize, Users, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Country } from '../types/country';

interface CountryModalProps {
	/** País selecionado para exibição. Se nulo, o modal é fechado. */
	country: Country | null;
	/** Função disparada para fechar o modal. */
	onClose: () => void;
}

/**
 * Componente de modal editorial animado que exibe informações detalhadas de um país.
 * @param props - Propriedades do componente.
 */
export function CountryModal({ country, onClose }: CountryModalProps) {
	const closeButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!country) return;

		const previouslyFocused =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const timer = setTimeout(() => {
			closeButtonRef.current?.focus();
		}, 100);

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				onClose();
			}
		};

		window.addEventListener('keydown', handleKeyDown);

		return () => {
			clearTimeout(timer);
			document.body.style.overflow = previousOverflow;
			window.removeEventListener('keydown', handleKeyDown);
			previouslyFocused?.focus();
		};
	}, [country, onClose]);

	return (
		<AnimatePresence>
			{country && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
					role="dialog"
					aria-modal="true"
					aria-labelledby="modal-title"
				>
					<motion.div
						data-testid="modal-backdrop"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
						onClick={onClose}
						className="absolute inset-0 bg-scrim backdrop-blur-[6px]"
					/>

					<motion.div
						initial={{ scale: 0.96, opacity: 0, y: 12 }}
						animate={{ scale: 1, opacity: 1, y: 0 }}
						exit={{ scale: 0.96, opacity: 0, y: 12 }}
						transition={{ type: 'spring', damping: 28, stiffness: 320 }}
						className="relative max-h-[90dvh] w-full max-w-[560px] overflow-y-auto rounded-[18px] border border-border bg-surface shadow-[0_24px_64px_rgba(10,18,14,0.24)]"
					>
						<button
							ref={closeButtonRef}
							type="button"
							onClick={onClose}
							aria-label="Fechar modal"
							className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink transition-[background-color,border-color] duration-150 ease-out hover:border-border-strong hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
						>
							<X size={18} />
						</button>

						<div className="flex items-center justify-center border-b border-border bg-surface-subtle px-4 py-5 sm:px-6 sm:py-7">
							<div className="inline-flex items-center justify-center overflow-hidden rounded-[8px] border border-flag-border bg-surface shadow-[0_8px_24px_rgba(10,18,14,0.08)]">
								{country.flag && (
									<img
										src={country.flag}
										alt={`Bandeira de ${country.name}`}
										className="block h-[124px] w-auto max-w-full object-contain sm:h-[156px]"
									/>
								)}
							</div>
						</div>

						<div className="p-5 sm:px-7 sm:py-6">
							<div className="mb-4 flex items-baseline justify-between gap-4">
								<h2
									id="modal-title"
									className="font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-ink"
								>
									{country.name}
								</h2>
								<span className="shrink-0 font-display text-[13px] font-semibold tracking-[0.06em] text-accent">
									{country.code}
								</span>
							</div>

							<div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-6">
								<InfoItem
									icon={<Globe size={15} />}
									label="Continente"
									value={country.continent}
								/>
								<InfoItem
									icon={<Users size={15} />}
									label="População"
									value={country.population?.toLocaleString('pt-BR')}
								/>
								<InfoItem
									icon={<Maximize size={15} />}
									label="Área"
									value={
										country.area !== undefined
											? `${country.area.toLocaleString('pt-BR')} km²`
											: undefined
									}
								/>
								<InfoItem
									icon={<Coins size={15} />}
									label="Moeda"
									value={country.currencies?.join(', ')}
								/>
								<InfoItem
									icon={<MapPin size={15} />}
									label="Idiomas"
									value={country.languages?.join(', ')}
									fullWidth
								/>
							</div>
						</div>
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
}

interface InfoItemProps {
	/** Ícone a ser exibido ao lado do rótulo */
	icon: React.ReactNode;
	/** Rótulo da informação */
	label: string;
	/** Valor da informação */
	value?: string | number;
	/** Se verdadeiro, o item ocupa toda a largura disponível */
	fullWidth?: boolean;
}

/**
 * Componente auxiliar para exibir um campo editorial separado por divisória fina dentro do modal.
 */
function InfoItem({ icon, label, value, fullWidth }: InfoItemProps) {
	const displayValue = value !== undefined && value !== '' ? value : 'N/A';

	return (
		<div
			className={`flex flex-col gap-1 border-t border-border py-4 ${fullWidth ? 'sm:col-span-2' : ''}`}
		>
			<div className="flex items-center gap-2 text-ink-muted">
				<span className="shrink-0 text-accent">{icon}</span>
				<span className="font-sans text-[13px] font-medium leading-[1.3]">
					{label}
				</span>
			</div>
			<p className="font-sans text-[16px] font-semibold leading-[1.45] text-ink tabular-nums">
				{displayValue}
			</p>
		</div>
	);
}
