import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Códigos CCA3 dos 48 países participantes da Copa 2026.
 * Fonte: src/data/countries.ts
 * Nota: Escócia e Inglaterra compartilham o código GBR da API —
 * seus overrides de bandeira são aplicados no useCountries.ts.
 */
const CCA3_LIST = [
  'ZAF', 'DEU', 'SAU', 'DZA', 'ARG', 'AUS', 'AUT', 'BEL',
  'BIH', 'BRA', 'CPV', 'CAN', 'QAT', 'COL', 'KOR', 'CIV',
  'HRV', 'CUW', 'EGY', 'ECU', 'GBR', 'ESP', 'USA', 'FRA',
  'GHA', 'HTI', 'NLD', 'IRN', 'IRQ', 'JPN', 'JOR', 'MAR',
  'MEX', 'NOR', 'NZL', 'PAN', 'PRY', 'PRT', 'COD', 'CZE',
  'SEN', 'SWE', 'CHE', 'TUN', 'TUR', 'URY', 'UZB',
];

// A API aceita até 20 códigos por requisição no endpoint /alpha — usamos /all com filtro local.
const FIELDS = 'cca3,flags,continents,languages,currencies,area,population';
const API_URL = `https://restcountries.com/v3.1/all?fields=${FIELDS}`;

async function main() {
  console.log('Buscando dados da RestCountries API v3.1...');

  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error(`Erro na API: ${res.status} ${res.statusText}`);
  }

  /** @type {any[]} */
  const allCountries = await res.json();
  console.log(`Total retornado pela API: ${allCountries.length} países`);

  // Filtrar apenas os 48 países da lista
  const cca3Set = new Set(CCA3_LIST);
  const filtered = allCountries.filter((c) => cca3Set.has(c.cca3));
  console.log(`Países filtrados: ${filtered.length}`);

  if (filtered.length !== CCA3_LIST.length) {
    const found = new Set(filtered.map((c) => c.cca3));
    const missing = CCA3_LIST.filter((code) => !found.has(code));
    console.warn(`⚠️  Códigos não encontrados na API: ${missing.join(', ')}`);
  }

  // Garantir que o schema seja exatamente o que o useCountries.ts espera (interface ApiCountry)
  const output = filtered.map((c) => ({
    cca3: c.cca3,
    flags: {
      svg: c.flags?.svg ?? '',
    },
    continents: c.continents ?? [],
    languages: c.languages ?? {},
    currencies: Object.fromEntries(
      Object.entries(c.currencies ?? {}).map(([code, info]) => [
        code,
        { name: info.name ?? '', symbol: info.symbol ?? '' },
      ])
    ),
    area: c.area ?? 0,
    population: c.population ?? 0,
  }));

  const targetPath = path.join(__dirname, '../public/countries.json');
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, JSON.stringify(output, null, 2), 'utf-8');

  console.log(`✅ public/countries.json gerado com ${output.length} países.`);
}

main().catch((err) => {
  console.error('Erro:', err);
  process.exit(1);
});
