import projetos from '../data/projetos.json';

/** Garante que o endereço digitado no painel (ex.: amigofreela.com.br) vire um link externo válido. */
export function linkExterno(link?: string): string {
  if (!link) return '';
  return /^[a-z]+:\/\//i.test(link) ? link : `https://${link.replace(/^\/+/, '')}`;
}

export const produtos = projetos.itens.map((p) => ({ ...p, link: linkExterno(p.link) }));

/** O primeiro produto da lista do painel é o destaque (página inicial e página de links). */
export const destaque = produtos[0];
