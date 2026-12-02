# Site lucasjoao.com.br

Site pessoal de Lucas Correa Araújo João. Feito em Astro, publicado no GitHub Pages e editado pelo painel Pages CMS.

## Publicar pela primeira vez

1. No GitHub, abra o repositório do site e vá em **Settings > Pages**. Em **Source**, escolha **GitHub Actions**.
2. Volte para a aba **Code**, clique em **Add file > Upload files** e arraste para a página **tudo o que está dentro desta pasta** (inclusive a pasta `.github` e o arquivo `.pages.yml`). Clique em **Commit changes**.
3. Abra a aba **Actions** e espere a tarefa "Publicar o site" ficar verde (cerca de dois minutos). O site novo já está no ar.

Se a pasta `.github` não subir junto, crie o arquivo à mão: **Add file > Create new file**, digite o nome `.github/workflows/deploy.yml` e cole o conteúdo do arquivo de mesmo nome desta pasta.

O arquivo `index.html` antigo pode ficar no repositório ou ser apagado; ele deixa de ser usado.

## Editar pelo painel

1. Abra **app.pagescms.org** e entre com sua conta do GitHub.
2. Quando o painel pedir, instale o aplicativo do Pages CMS na sua conta e dê acesso a este repositório.
3. Abra o repositório no painel. O menu mostra:
   - **Escritos (posts):** cada texto ganha endereço próprio. "Rascunho" ligado esconde o texto do site.
   - **Páginas (abas novas):** cada página criada vira uma aba no topo do site.
   - **Galeria de fotos:** a aba Galeria aparece sozinha quando houver a primeira foto.
   - **Clientes (logos):** sem logo, o site mostra o nome do cliente.
   - **Publicações (TCC, artigos):** aparecem na página Pesquisa, abaixo da dissertação.
   - **Projetos, Docência, Autoria, Formação, Competências, Serviços, Seminários e eventos.**
   - **Dados gerais e página inicial:** nome, frases da abertura, foto de perfil, "Em cartaz agora", contatos.
4. Ao salvar, o site é atualizado sozinho em um ou dois minutos.

## Domínio próprio

O site descobre sozinho em que endereço está. Enquanto o domínio só redireciona, ele funciona em `usuario.github.io/repositorio`. Para o Google enxergar `lucasjoao.com.br` como o endereço de verdade:

1. No Registro.br, em DNS, use o **modo avançado** e crie quatro registros **A** para o domínio, com os valores `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`, e um registro **CNAME** de `www` para `lucascajoao.github.io`. Remova o redirecionamento atual.
2. No GitHub, em **Settings > Pages > Custom domain**, digite `lucasjoao.com.br`, salve e, quando liberar, marque **Enforce HTTPS**.
3. Na aba **Actions**, abra "Publicar o site" e clique em **Run workflow**, para o site ser remontado com o endereço novo.

## Onde fica cada coisa

- `src/content/escritos/` e `src/content/paginas/`: textos e páginas (Markdown).
- `src/data/`: listas e dados do site (JSON).
- `public/media/`: imagens enviadas pelo painel.
- `src/pages/`, `src/layouts/`, `src/styles/`: páginas, moldura e visual.
- `.pages.yml`: configuração do painel. `.github/workflows/deploy.yml`: publicação automática.
