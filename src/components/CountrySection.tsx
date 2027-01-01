import { useState } from 'react';
import { useCountries } from '../hooks/useCountries';
import type { Country } from '../types/country';
import { CountryCard } from './CountryCard';
import { CountryModal } from './CountryModal';

/**
 * Seção principal que gerencia a grade de países e o estado do modal.
 */
export function CountrySection() {
	const { data: countries, loading, error } = useCountries();
	const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

	const handleCountryClick = (country: Country) => {
		setSelectedCountry(country);
	};

	if (loading) {
		return (
			<div className="flex flex-1 items-center justify-center py-20">
				<div className="h-10 w-10 animate-spin rounded-full border-[3px] border-border border-t-accent" />
			</div>
		);
	}

	if (error) {
		return (
			<div className="flex flex-1 items-center justify-center py-20 text-[16px] text-red-600 dark:text-red-400">
				<p>{error}</p>
			</div>
		);
	}

	return (
		<>
			<section
				aria-label="Lista de países participantes"
				className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-5"
			>
				{countries.map((country) => (
					<CountryCard
						key={country.id}
						country={country}
						onClick={handleCountryClick}
					/>
				))}
			</section>

			<CountryModal
				country={selectedCountry}
				onClose={() => setSelectedCountry(null)}
			/>
		</>
	);
}
