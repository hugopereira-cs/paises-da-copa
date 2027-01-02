# 🏆 Países da Copa 2026

[![CI](https://github.com/hugopereira-cs/paises-da-copa/actions/workflows/ci.yml/badge.svg)](https://github.com/hugopereira-cs/paises-da-copa/actions/workflows/ci.yml)

Uma SPA (Single Page Application) moderna, acessível e responsiva dedicada a apresentar informações detalhadas sobre as 48 seleções participantes da Copa do Mundo de 2026. ⚽🌍

> 🌐 **Deploy em Produção (Vercel):** _[Atualizar com a URL de produção após conectar o repositório na Vercel]_

## 📸 Capturas de Tela

### Desktop — Modo Claro
![Visualização Desktop em modo claro exibindo a grade editorial das seleções da Copa 2026](docs/screenshots/desktop-light.png)

### Desktop — Modo Escuro com Modal de Detalhes
![Visualização Desktop em modo escuro com o modal de detalhes do Brasil aberto](docs/screenshots/desktop-dark-modal.png)

### Mobile — Layout Responsivo
![Visualização Mobile exibindo a grade responsiva de países](docs/screenshots/mobile-view.png)

## ✨ Funcionalidades

- 🌍 **Exploração Completa**: Visualize todas as 48 seleções participantes em uma grade editorial responsiva com carregamento otimizado das bandeiras.
- 🌓 **Modo Escuro & Claro**: Alternância instantânea via `[data-theme]` com persistência segura no `localStorage` e detecção automática de `prefers-color-scheme`.
- 🇧🇷 **Internacionalização (i18n)**: Tradução dinâmica de continentes, idiomas e moedas para Português (`pt-BR`) usando `Intl.DisplayNames` com fallback explícito para códigos não cobertos pela ICU/CLDR.
- 📊 **Detalhes Técnicos**: Modal interativo alimentado por `public/countries.json` com população, área em km², moedas e idiomas formatados em `pt-BR`.
- ✨ **Experiência Fluida**: Animações de mola (`spring`) e transições suaves com Framer Motion, respeitando `prefers-reduced-motion`.
- ♿ **Acessibilidade (a11y)**: Gerenciamento e restauração de foco no modal, fechamento por `Escape`/backdrop/botão, estados semânticos (`role="dialog"`, `role="alert"`, `<output>`), atributos ARIA e navegação por teclado.
- 📱 **Design Responsivo**: Layout mobile-first adaptado de smartphones a monitores widescreen sem overflow horizontal.

## 🛠️ Tecnologias Utilizadas

- **React 19** + **TypeScript** — Interface declarativa com tipagem estrita.
- **Vite 8** — Build e servidor de desenvolvimento de alta performance.
- **Tailwind CSS 4** — Estilização com tokens semânticos via `@theme` e variáveis CSS.
- **Framer Motion** — Animações declarativas de modal e transições.
- **Lucide React** — Ícones consistentes e leves.
- **Biome** — Linter e formatador unificado.
- **Vitest** + **Testing Library** — Testes unitários, de integração de componentes e cobertura (`v8`).
- **Cypress** — Testes end-to-end (E2E) contra o build de produção.
- **GitHub Actions** & **Vercel** — Pipeline de CI automatizado e hospedagem SPA.

## 🔧 Destaques Técnicos

- **Precisão nas Bandeiras**: Como a base de países utiliza o código `GBR` para o Reino Unido, o hook `useCountries` aplica *overrides* via **FlagCDN** para exibir as bandeiras corretas da **Inglaterra** (`gb-eng.svg`) e da **Escócia** (`gb-sct.svg`).
- **Traduções Nativas sem Códigos Crus**: Utilizamos `Intl.DisplayNames` com `{ fallback: 'none' }` combinado a um mapeamento complementar para idiomas das seleções da Copa 2026 sem entrada padrão na ICU (`bar`, `ber`, `smi`, `nzs`), evitando exibir siglas técnicas no modal.
- **Resiliência a Falhas**: Cancelamento de requisições com `AbortController`, validação do payload JSON, fallback `N/A` para campos ausentes e tratamento defensivo de `localStorage`.

## 🚀 Como Executar o Projeto

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/hugopereira-cs/paises-da-copa.git
   cd paises-da-copa
   ```
2. **Instalar as dependências:**
   ```bash
   npm install
   ```
3. **Executar em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```
4. **Gerar e visualizar o build de produção:**
   ```bash
   npm run build
   npm run preview
   ```

## 🧪 Testes & Qualidade

O projeto conta com suítes de testes **positivos e negativos** em dois níveis:

| Comando | Descrição |
| --- | --- |
| `npm run check` | Executa lint e verificação de formatação com o Biome |
| `npm run check:fix` | Aplica correções automáticas de lint/formatação do Biome |
| `npm run typecheck` | Valida a tipagem TypeScript da aplicação e dos testes Cypress |
| `npm test` | Executa todos os testes unitários e de componentes com Vitest |
| `npm run test:watch` | Executa o Vitest em modo interativo (*watch*) |
| `npm run test:coverage` | Executa o Vitest e gera relatório de cobertura (`v8`) em `coverage/` |
| `npm run test:e2e` | Sobe o build de produção (`vite preview`) e executa a suíte E2E no Cypress |
| `npm run cy:open` | Abre a interface interativa do Cypress |

### O que é testado

- **Vitest (`src/**/*.test.{ts,tsx}`)**:
  - Tradutores (`translateContinent`, `translateLanguage`, `translateCurrency`) — casos válidos, normalização, códigos desconhecidos/inválidos e símbolos ausentes.
  - Integridade dos dados (`countries.ts` × `public/countries.json`) — validação das 48 seleções, códigos CCA3 e garantia de que nenhum idioma vaze como código ISO cru.
  - Hook `useCountries` — carregamento, merge, overrides de Inglaterra/Escócia, `AbortController`, erros HTTP, falha de rede, JSON inválido e payload fora de formato.
  - Componentes (`App`, `Header`, `TextSection`, `Footer`, `Container`, `ThemeToggle`, `CountryCard`, `CountryModal`, `CountrySection`) — interações, foco, teclado, valores `0` vs `N/A`, erros de `localStorage` e alertas de erro acessíveis.
- **Cypress (`cypress/e2e/*.cy.ts`)**:
  - Fluxos positivos: renderização das 48 seleções, abertura/fechamento do modal (botão, `Escape` e backdrop), overrides de bandeira, tradução de idiomas, alternância/persistência de tema e layout mobile sem overflow horizontal.
  - Fluxos negativos: erro HTTP 500, falha de rede, JSON malformado, payload não-array, dados parciais com fallback `N/A` e recuperação de valor inválido no `localStorage`.

## 🔄 CI & Deploy na Vercel

### Integração Contínua (GitHub Actions)

A cada `push` ou `pull_request` para a branch `main`, o workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) executa dois jobs independentes:

1. **Lint, Typecheck, Unit Tests & Build**: `npm run check` → `npm run typecheck` → `npm run test:coverage` → `npm run build`.
2. **Cypress E2E Tests**: realiza o build de produção, inicia o `vite preview` e executa toda a suíte E2E no Chrome headless.

### Hospedagem na Vercel

O projeto está configurado para servir a partir da raiz (`/`) com [`vercel.json`](vercel.json) pronto para SPA Vite:

1. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório `hugopereira-cs/paises-da-copa`.
2. Mantenha o preset **Vite** (Build Command: `npm run build`, Output Directory: `dist`).
3. Após o primeiro deploy, a integração nativa GitHub ↔ Vercel gerará **Preview Deploys** automáticos em cada Pull Request e **Production Deploys** automáticos a cada merge na `main`.
4. Atualize o link de produção no topo deste `README.md`.

## 📂 Estrutura de Pastas

```text
.
├── .github/workflows/
│   └── ci.yml                  # Pipeline de CI (Biome, TypeScript, Vitest, Build, Cypress)
├── cypress/
│   ├── e2e/                    # Testes E2E positivos e negativos
│   └── support/                # Configuração de suporte do Cypress
├── docs/screenshots/           # Snapshots exibidos no README
├── public/
│   ├── countries.json          # Dados estáticos das seleções
│   └── favicon.svg
├── src/
│   ├── assets/                 # Imagens estáticas
│   ├── components/             # Componentes de UI e seus testes Vitest
│   ├── data/                   # Lista das 48 seleções e testes de integridade
│   ├── hooks/                  # Hook useCountries e testes
│   ├── test/                   # Setup global do Vitest/Testing Library
│   ├── types/                  # Interfaces TypeScript
│   ├── utils/                  # Utilitários de tradução e testes
│   ├── App.tsx
│   ├── index.css               # Tokens semânticos e tema claro/escuro
│   └── main.tsx
├── biome.json                  # Configuração de lint e formatação
├── cypress.config.ts           # Configuração do Cypress
├── vercel.json                 # Configuração de deploy SPA na Vercel
├── vite.config.ts              # Configuração do Vite
└── vitest.config.ts            # Configuração do Vitest e cobertura
```

---

Desenvolvido com ❤️ por [Hugo Pereira](https://www.linkedin.com/in/hugopereiradev/) 🚀
