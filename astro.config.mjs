import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { readFileSync } from 'node:fs';

// Endereço do site. Fora do GitHub (no seu computador) vale o domínio próprio.
let site = 'https://lucasjoao.com.br';
let base = '/';

// No GitHub, o endereço é descoberto sozinho: se o domínio próprio estiver
// configurado em Settings > Pages, o site usa o domínio; se não estiver,
// usa usuario.github.io/repositorio. Nada precisa ser editado aqui.
const repo = process.env.GITHUB_REPOSITORY;
if (repo) {
  const [dono, nome] = repo.split('/');
  site = `https://${dono}.github.io`;
  base = nome.toLowerCase() === `${dono.toLowerCase()}.github.io` ? '/' : `/${nome}`;
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/pages`, {
      headers: {
        accept: 'application/vnd.github+json',
        ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });
    if (r.ok) {
      const dados = await r.json();
      if (dados.html_url) {
        const url = new URL(dados.html_url);
        site = url.origin;
        base = url.pathname.replace(/\/$/, '') || '/';
      }
    }
  } catch {
    // Sem resposta do GitHub: fica o endereço padrão calculado acima.
  }
  console.log(`Endereço do site: ${site}${base}`);
}

// Faz imagens e links dos textos (que o painel grava como /media/...) funcionarem
// também quando o site está em usuario.github.io/repositorio.
function prefixarBase() {
  const b = base.replace(/\/$/, '');
  const visitar = (no) => {
    if (no.type === 'element' && no.properties) {
      for (const k of ['src', 'href']) {
        const v = no.properties[k];
        if (b && typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && !v.startsWith(b + '/')) {
          no.properties[k] = b + v;
        }
      }
    }
    (no.children || []).forEach(visitar);
  };
  return visitar;
}

// A galeria só entra no mapa do site quando tem pelo menos uma foto.
const galeria = JSON.parse(readFileSync(new URL('./src/data/galeria.json', import.meta.url), 'utf-8'));
const temFotos = galeria.itens.some((f) => f.imagem);

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => temFotos || !pagina.includes('/galeria/') })],
  markdown: { processor: unified({ rehypePlugins: [prefixarBase] }) },
});
