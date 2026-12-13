import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const clases = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/clases' }),
  schema: z.object({
    numero: z.number().int().min(1),
    titulo: z.string(),
    teoria: z.string(),
    resumen: z.string(),
    tomado: z.array(z.string()).default([]),
  }),
});

export const collections = { clases };
