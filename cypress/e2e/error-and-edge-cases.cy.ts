describe('Países da Copa 2026 - Cenários de erro e borda (Negativos)', () => {
	it('exibe alerta de erro acessível quando countries.json retorna HTTP 500', () => {
		cy.intercept('GET', '**/countries.json', {
			statusCode: 500,
			body: 'Internal Server Error',
		}).as('getCountries500');

		cy.visit('/');
		cy.wait('@getCountries500');

		cy.get('[role="alert"]')
			.should('be.visible')
			.and('contain.text', 'Não foi possível carregar os dados dos países.');
		cy.get('section[aria-label="Lista de países participantes"]').should(
			'not.exist',
		);
	});

	it('exibe alerta de erro e mantém cabeçalho/rodapé em falha de rede', () => {
		cy.intercept('GET', '**/countries.json', { forceNetworkError: true }).as(
			'getCountriesNetworkError',
		);

		cy.visit('/');
		cy.wait('@getCountriesNetworkError');

		cy.get('[role="alert"]')
			.should('be.visible')
			.and('contain.text', 'Não foi possível carregar os dados dos países.');
		cy.contains('header', 'Copa 2026').should('be.visible');
		cy.contains('footer', 'Hugo Pereira').should('be.visible');
	});

	it('trata graciosamente JSON malformado retornado com status 200', () => {
		cy.intercept('GET', '**/countries.json', {
			statusCode: 200,
			headers: { 'content-type': 'application/json' },
			body: '{json-quebrado',
		}).as('getCountriesMalformed');

		cy.visit('/');
		cy.wait('@getCountriesMalformed');

		cy.get('[role="alert"]')
			.should('be.visible')
			.and('contain.text', 'Não foi possível carregar os dados dos países.');
	});

	it('trata graciosamente payload JSON que não é um array', () => {
		cy.intercept('GET', '**/countries.json', {
			statusCode: 200,
			body: { unexpected: true },
		}).as('getCountriesInvalidShape');

		cy.visit('/');
		cy.wait('@getCountriesInvalidShape');

		cy.get('[role="alert"]')
			.should('be.visible')
			.and('contain.text', 'Não foi possível carregar os dados dos países.');
	});

	it('exibe fallback N/A no modal quando os dados do país vêm parciais ou ausentes', () => {
		cy.intercept('GET', '**/countries.json', {
			statusCode: 200,
			body: [
				{
					cca3: 'BRA',
				},
			],
		}).as('getCountriesPartial');

		cy.visit('/');
		cy.wait('@getCountriesPartial');

		cy.contains('button', 'Brasil').click();
		cy.get('[role="dialog"]')
			.should('be.visible')
			.within(() => {
				cy.contains('h2', 'Brasil').should('be.visible');
				cy.contains('N/A').should('be.visible');
			});
	});

	it('recupera de valor inválido salvo no localStorage de tema', () => {
		cy.visit('/', {
			onBeforeLoad(win) {
				win.localStorage.setItem('theme', 'tema-inexistente');
			},
		});

		cy.get('html')
			.invoke('attr', 'data-theme')
			.should('match', /^(light|dark)$/);
	});
});
