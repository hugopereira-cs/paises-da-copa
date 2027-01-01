import { Container } from './components/Container';
import { CountrySection } from './components/CountrySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TextSection } from './components/TextSection';

function App() {
	return (
		<Container>
			<Header />
			<main className="flex-1">
				<div className="mx-auto w-full max-w-[1280px] px-4 pt-6 pb-8 md:px-10 md:pt-10 md:pb-12">
					<TextSection />
					<CountrySection />
				</div>
			</main>
			<Footer />
		</Container>
	);
}

export default App;
