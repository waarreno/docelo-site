# Site do Docelo

Site institucional do Docelo (Astro + GSAP + Lenis), com download do programa e formulário de proposta.

- `npm run dev` — prévia em http://localhost:4321/docelo-site/
- `npm run build` — gera `dist/`
- Publicação: GitHub Pages (workflow `publicar.yml`) a cada push em `main`.
- Formulário e painel (`/admin`): Supabase, projeto `docelo-site` (tabela `solicitacoes`; leitura só para e-mails em `administradores`).
- Download: lido de `versao.json` do repositório público de atualizações (sempre a última versão publicada pelo Painel do autor).
