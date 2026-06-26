import { defineCollection, z } from 'astro:content';

const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    heroSubtitle: z.string().optional(),
    ctaLabel: z.string().optional()
  })
});

const programs = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    description: z.string()
  })
});

export const collections = { pages, programs };
