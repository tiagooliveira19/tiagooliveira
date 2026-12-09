# Tiago Oliveira — Currículo (GitHub Pages)

Página estática de apresentação profissional publicada no GitHub Pages, com suporte bilíngue (**PT/EN**), **tema claro/escuro**, filtro interativo de experiência por perfil e visualização/download de currículos em PDF.

**Stack:** Vite · React · TypeScript · Material UI (MUI) · Vitest · ESLint

## Desenvolvimento local

```bash
npm install
npm run dev
```

Outros scripts disponíveis:

```bash
npm run lint       # ESLint (TypeScript + React)
npm run typecheck  # Checagem estrita de tipos (tsc --noEmit)
npm test           # Testes automatizados (Vitest + Testing Library)
npm run build      # Typecheck + build de produção em dist/
npm run preview    # Preview local do build de produção
```

## Currículos (PDFs)

Os arquivos ficam em [`public/cvs/`](public/cvs/) e são validados automaticamente nos testes (`src/test/content.test.ts`):

**Português**
- `cv-backend-engineer-pt.pdf`
- `cv-tech-lead-pt.pdf`
- `cv-product-owner-pt.pdf`
- `cv-fullstack-engineer-pt.pdf`

**English**
- `cv-en.pdf`

## Deploy no GitHub Pages

1. Faça merge/push para a branch `master`.
2. Em **Settings → Pages**, mantenha a fonte em **GitHub Actions**.
3. O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) executa `lint`, `typecheck`, `test`, `build` e publica `dist/`.
4. PRs e pushes em `develop` são validados por [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

URL publicada: `https://tiagooliveira19.github.io/tiagooliveira/`

## Idioma e tema

- Idioma padrão: português (`?lang=pt` ou `?lang=en`).
- Idioma e tema ficam salvos em `localStorage`.
- Na primeira visita, o tema respeita `prefers-color-scheme`.

## Contato

- LinkedIn: https://www.linkedin.com/in/otiagooliveira/
- GitHub: https://github.com/tiagooliveira19
- E-mail: tiagooliveira.work@hotmail.com
