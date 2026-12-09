import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/' }),
  schema: z.object({
    title: z.string().optional(),
    date: z.string(),
  }),
});

export const collections = {
  blogs: blogsCollection,
};
