import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const texto = z.string().nullish().transform((v) => v ?? '');

const escritos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/escritos' }),
  schema: z.object({
    titulo: z.string(),
    data: z.coerce.date(),
    temas: z.array(z.string()).nullish().transform((v) => v ?? []),
    resumo: texto,
    capa: texto,
    rascunho: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    titulo: z.string(),
    resumo: texto,
    menu: z.boolean().nullish().transform((v) => v ?? true),
    ordem: z.number().nullish().transform((v) => v ?? 0),
    rascunho: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

export const collections = { escritos, paginas };
