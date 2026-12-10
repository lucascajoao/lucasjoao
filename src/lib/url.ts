const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Endereço interno do site, já com o prefixo correto. Links externos passam intactos. */
export function u(caminho: string): string {
  if (!caminho) return base + '/';
  if (/^([a-z]+:|#|\/\/)/i.test(caminho)) return caminho;
  return base + (caminho.startsWith('/') ? caminho : '/' + caminho);
}

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export function dataLonga(d: Date): string {
  return `${d.getUTCDate()} de ${MESES[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
}

/** Abas fixas do site: uma página criada no painel não pode usar um destes endereços. */
export const RESERVADOS = ['trajetoria', 'autoria', 'pesquisa', 'projetos', 'galeria', 'escritos', 'contato', 'links', 'en', '404', 'media', 'rss.xml', 'robots.txt'];
