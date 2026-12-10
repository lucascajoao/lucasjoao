# Site lucasjoao.com.br: o que está pronto e o que falta

Atualizado em 16/11/2026. Tudo o que está aqui também vale para a pasta `lucasjoao-site.zip`.

## O que o site já tem

- **Três frentes na página inicial**
  - Sala de aula: Arte, Teatro e Inglês
  - Materiais didáticos: revisão, edição e autoria, em Arte, inglês e bilíngues
  - Pesquisa: publicações (dissertação, TCC e artigos futuros)
- **Clientes ("Quem já atendi")**, na página inicial e em Autoria, com estes nomes:
  - Editora Construir
  - Editora Opet
  - 2014 Soluções Editoriais
  - Poliedro
  - Fundação Vanzolini / Governo do Estado de São Paulo
  - Stellare / Multiverso das Letras
  - Editora Prosa Nova
  - Mar Aberto Soluções Editoriais (SESC/FTD)
- **Publicações** na página Pesquisa: a dissertação em destaque e uma lista "Outras publicações", que aparece quando você cadastrar o primeiro item.
- Abas: Início, Trajetória, Autoria, Pesquisa, Projetos, Escritos, Contato. Galeria aparece quando houver a primeira foto.
- Painel de edição para posts, páginas novas, fotos, clientes, publicações, projetos e experiências.

## Para fazer no computador

### 1. Publicar

- [ ] No GitHub, repositório `lucasjoao`: **Settings > Pages > Source: GitHub Actions**
- [ ] Descompactar o zip
- [ ] **Add file > Upload files**, arrastar tudo o que está dentro da pasta, **Commit changes**
- [ ] Aba **Actions**: esperar "Publicar o site" ficar verde

### 2. Ligar o painel

- [ ] Abrir `app.pagescms.org` e entrar com o GitHub
- [ ] Instalar o aplicativo do Pages CMS e dar acesso ao repositório

### 3. Logos dos clientes

- [ ] No painel, em **Clientes (logos)**, enviar o logo de cada cliente. Sem logo, o site mostra o nome.
- [ ] Preferir PNG com fundo transparente ou SVG. Os logos aparecem sobre um quadro claro.
- [ ] Confirmar com cada cliente se você pode usar o logo dele no site. Alguns contratos editoriais restringem isso.
- [ ] Conferir a grafia dos nomes acima, principalmente "Fundação Vanzolini / Governo do Estado de São Paulo" e "Mar Aberto Soluções Editoriais (SESC/FTD)".

### 4. Publicações

- [ ] Cadastrar o TCC em **Publicações (TCC, artigos)**: título, ano, instituição, resumo e link. Eu não tenho esses dados, então ele ainda não aparece no site.
- [ ] Cadastrar cada artigo quando for publicado.

### 5. Trabalhos em Autoria

A linha do tempo de Autoria ainda traz só o que estava no site antigo (Opet, Hachura, Construir, Instituto Poiesis, Camino). Faltam os trabalhos de:

- [ ] 2014 Soluções Editoriais
- [ ] Poliedro
- [ ] Fundação Vanzolini / Governo do Estado de São Paulo
- [ ] Stellare / Multiverso das Letras
- [ ] Editora Prosa Nova
- [ ] Mar Aberto Soluções Editoriais (SESC/FTD)

Para cada um: período, função (revisão, edição ou autoria), área (Arte, inglês ou bilíngue) e uma frase de descrição. Você pode cadastrar no painel, em **Autoria**, ou me passar os dados.

### 6. Revisar o que eu escrevi

- [ ] Post "A curadoria como ato pedagógico": escrito por mim a partir do resumo da dissertação. Revisar ou marcar como rascunho.
- [ ] Filtro "Inglês" em Trajetória: troquei "Bilíngue" por "Inglês" na Escola Verde, na Red House e na Escola Americana. Conferir se é assim que você quer.
- [ ] Descrição do AmigoFreela na aba Projetos.
- [ ] Página em inglês (`/en/`).
- [ ] Citação em ABNT da dissertação.

### 7. Fotos

- [ ] Foto de perfil, em **Dados gerais e página inicial**
- [ ] Fotos da galeria

### 8. Domínio

- [ ] No Registro.br, modo avançado de DNS: quatro registros A (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) e um CNAME de `www` para `lucascajoao.github.io`. Remover o redirecionamento atual.
- [ ] No GitHub: **Settings > Pages > Custom domain**: `lucasjoao.com.br`. Depois marcar **Enforce HTTPS**.
- [ ] Aba **Actions > Publicar o site > Run workflow**

## Decisões já tomadas

- Site pessoal no GitHub Pages; produtos pagos, como o AmigoFreela, ficam em outro serviço e em domínio próprio, com um cartão na aba Projetos.
- Painel: Pages CMS, para uso no computador.
- Sem anúncios no site pessoal.

## Próxima rodada com o Claude (anotado em 08/12/2026)

- [x] Site muito textual: usar as fotos da Galeria em outras partes do portfólio (página inicial, Trajetória, Autoria, Pesquisa), não só na aba Galeria.
- [x] Menu no celular (abas escondidas à direita) e botão "Ver meu trabalho" no topo.
- [x] Área de Produtos para os produtos digitais.
- [x] Página de links para a bio do Instagram (tipo Linktree), em lucasjoao.com.br/links: botões para as áreas do site e o AmigoFreela em destaque. Endereço: https://amigofreela.com.br. Logos (PNG transparente, horizontal e símbolo, versões fundo claro/escuro) em `C:\Users\User\Documents\AmigoFreela logo\png-transparente\`. Usar também no cartão da aba Projetos.

## Ideias para depois

- Material gratuito em PDF em troca do e-mail, para montar uma lista de contatos.
- Posts que respondem buscas reais de professores e editoras.
- Página "Cursos", criada pelo painel como aba nova.
