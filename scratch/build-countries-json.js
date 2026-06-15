import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  console.log('Fetching countries data from GitHub...');
  const res = await fetch('https://raw.githubusercontent.com/fayder/restcountries/master/src/main/resources/countriesV2.json');
  const data = await res.json();

  console.log('Converting schema...');
  const mapped = data.map(c => {
    // Languages conversion
    const languages = {};
    if (c.languages) {
      c.languages.forEach(l => {
        const code = l.iso639_2 || l.iso639_1;
        if (code) {
          languages[code] = l.name;
        }
      });
    }

    // Currencies conversion
    const currencies = {};
    if (c.currencies) {
      c.currencies.forEach(curr => {
        if (curr.code) {
          currencies[curr.code] = {
            name: curr.name,
            symbol: curr.symbol || ''
          };
        }
      });
    }

    // Region mapping to continents
    let continents = [c.region || 'N/A'];
    if (c.region === 'Americas') {
      if (c.subregion === 'South America') {
        continents = ['South America'];
      } else {
        continents = ['North America'];
      }
    }

    return {
      cca3: c.alpha3Code,
      flags: {
        svg: `https://flagcdn.com/${c.alpha2Code.toLowerCase()}.svg`
      },
      continents: continents,
      languages: languages,
      currencies: currencies,
      area: c.area || 0,
      population: c.population || 0
    };
  });

  const targetPath = path.join(__dirname, '../public/countries.json');
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, JSON.stringify(mapped, null, 2), 'utf-8');
  console.log('Successfully wrote public/countries.json');
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
