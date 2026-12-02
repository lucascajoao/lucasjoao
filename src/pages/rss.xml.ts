import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import site from '../data/site.json';
import { u } from '../lib/url';

export async function GET(context: APIContext) {
  const posts = (await getCollection('escritos', (p) => !p.data.rascunho))
    .sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
  return rss({
    title: `Escritos de ${site.nomeCurto}`,
    description: 'Textos sobre arte, educação e curadoria.',
    site: new URL(u('/'), context.site).href,
    items: posts.map((p) => ({
      title: p.data.titulo,
      description: p.data.resumo,
      pubDate: p.data.data,
      link: new URL(u(`/escritos/${p.id}/`), context.site).href,
    })),
    customData: '<language>pt-BR</language>',
  });
}
