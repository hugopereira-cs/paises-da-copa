describe('Países da Copa 2026 - Fluxos principais (Positivos)', () => {
	beforeEach(() => {
		cy.visit('/', {
			onBeforeLoad(win) {
				win.localStorage.setItem('theme', 'light');
			},
		});
	});

	it('carrega o cabeçalho, a abertura editorial, os 48 países e o rodapé', () => {
		cy.contains('header', 'Copa 2026').should('be.visible');
		cy.contains('h1', 'Países da Copa 2026').should('be.visible');
		cy.contains('48 seleções').should('be.visible');

		cy.get('section[aria-label="Lista de países participantes"] button').should(
			'have.length',
			48,
		);

		cy.get('footer a')
			.should('contain.text', 'Hugo Pereira')
			.and('have.attr', 'target', '_blank')
			.and('have.attr', 'rel', 'noopener noreferrer');
	});

	it('abre o modal de um país, exibe os detalhes traduzidos e fecha por botão, ESC e backdrop', () => {
		cy.contains('button', 'Brasil').click();

		cy.get('[role="dialog"]')
			.should('be.visible')
			.within(() => {
				cy.contains('h2', 'Brasil').should('be.visible');
				cy.contains('BRA').should('be.visible');
				cy.contains('América do Sul').should('be.visible');
				cy.contains('212.559.417').should('be.visible');
				cy.contains('8.515.767 km²').should('be.visible');
				cy.contains('Real brasileiro (R$)').should('be.visible');
				cy.contains('Português').should('be.visible');
				cy.get('img[alt="Bandeira de Brasil"]').should(
					'have.attr',
					'src',
					'https://flagcdn.com/br.svg',
				);
			});

		// Fecha pelo botão de fechar
		cy.get('button[aria-label="Fechar modal"]').click();
		cy.get('[role="dialog"]').should('not.exist');

		// Reabre e fecha com a tecla Escape
		cy.contains('button', 'Argentina').click();
		cy.get('[role="dialog"]').should('be.visible');
		cy.get('body').type('{esc}');
		cy.get('[role="dialog"]').should('not.exist');

		// Reabre e fecha clicando no backdrop
		cy.contains('button', 'França').click();
		cy.get('[role="dialog"]').should('be.visible');
		cy.get('[data-testid="modal-backdrop"]').click({ force: true });
		cy.get('[role="dialog"]').should('not.exist');
	});

	it('aplica overrides de bandeira para Inglaterra e Escócia e traduz idiomas sem códigos crus', () => {
		cy.contains('button', 'Inglaterra')
			.find('img')
			.should('have.attr', 'src', 'https://flagcdn.com/gb-eng.svg');

		cy.contains('button', 'Escócia')
			.find('img')
			.should('have.attr', 'src', 'https://flagcdn.com/gb-sct.svg');

		// Valida tradução de idiomas que antes retornavam códigos ISO crus ("Bar" / "Ber")
		cy.contains('button', 'Áustria').click();
		cy.get('[role="dialog"]').should('contain.text', 'Alemão austro-bávaro');
		cy.get('body').type('{esc}');

		cy.contains('button', 'Marrocos').click();
		cy.get('[role="dialog"]').should('contain.text', 'Berbere');
		cy.get('body').type('{esc}');
	});

	it('alterna entre modo claro e escuro e persiste a preferência após recarregar', () => {
		cy.get('html').should('have.attr', 'data-theme', 'light');
		cy.get('button[aria-label="Ativar modo escuro"]').click();

		cy.get('html').should('have.attr', 'data-theme', 'dark');
		cy.get('button[aria-label="Ativar modo claro"]').should('be.visible');

		cy.reload();

		cy.get('html').should('have.attr', 'data-theme', 'dark');
		cy.get('button[aria-label="Ativar modo claro"]').should('be.visible');
	});

	it('adapta corretamente ao viewport mobile sem overflow horizontal', () => {
		cy.viewport(390, 844);
		cy.get('section[aria-label="Lista de países participantes"] button').should(
			'have.length',
			48,
		);

		cy.document().then((doc) => {
			expect(doc.documentElement.scrollWidth).to.be.at.most(
				doc.documentElement.clientWidth,
			);
		});

		cy.contains('button', 'Brasil').click();
		cy.get('[role="dialog"]').should('be.visible');
		cy.get('button[aria-label="Fechar modal"]').click();
		cy.get('[role="dialog"]').should('not.exist');
	});
});
