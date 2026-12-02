# Contexto do projeto: site lucasjoao.com.br

Site pessoal de Lucas Correa Araújo João (professor, autor de materiais didáticos e pesquisador, Santos, SP). Lucas é leigo em programação: explique em português, passo a passo, sem jargão.

## Stack
- Astro (site estático), publicado no GitHub Pages pelo workflow `.github/workflows/deploy.yml` (usa `withastro/action`).
- Painel de edição: Pages CMS (`app.pagescms.org`), configurado em `.pages.yml`.
- Repositório no GitHub: `lucascajoao/lucasjoao`. Domínio: `lucasjoao.com.br` (Registro.br).
- `astro.config.mjs` descobre sozinho o endereço (domínio próprio ou usuario.github.io/repositorio) pela API do GitHub Pages.

## Estrutura
- `src/data/*.json`: dados editáveis (site, docência, autoria, formação, competências, serviços, eventos, projetos, galeria, clientes, publicações).
- `src/content/escritos/` e `src/content/paginas/`: posts e páginas novas (Markdown). Páginas viram abas no menu.
- `src/pages/`: páginas fixas. `src/layouts/Base.astro`: moldura, SEO, scripts de filtro/tema/copiar.
- `src/styles/site.css`: visual. Dois temas: "quadro" (verde-escuro com lima, padrão) e "papel" (creme com verde-escuro e laranja).
- `public/media/`: imagens enviadas pelo painel.

## Comandos
- `npm install`, depois `npm run dev` para ver em http://localhost:4321, `npm run build` para compilar.

## Decisões já tomadas
- Três frentes: sala de aula (Arte, Teatro, Inglês); materiais didáticos (revisão, edição e autoria em Arte, inglês e bilíngues); pesquisa (dissertação, TCC, artigos).
- Clientes editoriais listados em `src/data/clientes.json` (logos ainda não enviados).
- Produtos pagos (ex.: AmigoFreela) ficam fora do GitHub Pages, em domínio próprio, com cartão na aba Projetos.
- Sem anúncios no site.

## Primeira tarefa no Claude Code
O arquivo de publicação automática não pôde ser gravado direto na pasta `.github` ao copiar o projeto. Ele está em `mover-para-github/deploy.yml`: crie `.github/workflows/deploy.yml` com esse conteúdo e apague a pasta `mover-para-github`.

## Pendências
Ver `PENDENCIAS.md`. O site ainda não foi enviado ao GitHub nem o DNS foi configurado.
