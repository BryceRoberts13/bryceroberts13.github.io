import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const aboutCollection = defineCollection({
  loader: glob({ base: './src/content', pattern: 'about.md' }),
});

const projectsCollection = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    topic: z.enum(['code', 'leather', 'wood', 'film']),
    /** Word for the prompt, as in "cd wallets" */
    command: z.string(),
    /** ASCII object from src/scripts/ascii.ts */
    shape: z.string(),
    /** Names from src/data/photos.ts */
    photos: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    github: z.string().url().optional(),
    /** Nothing written yet, so keep it out of the latest list */
    stub: z.boolean().default(false),
    /** Id of the project that took over. This one moves to the archive and says so. */
    replacedBy: reference('projects').optional(),
  })
});

const gardenCollection = defineCollection({
  loader: glob({ base: './src/content/garden', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()).default([]),
  })
});

const puzzlesCollection = defineCollection({
  loader: glob({ base: './src/content/puzzles', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    /** Catalog id from src/data/puzzles.ts, e.g. 2026-02 */
    month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
    draft: z.boolean().default(false),
  })
});

export const collections = {
  about: aboutCollection,
  projects: projectsCollection,
  garden: gardenCollection,
  puzzles: puzzlesCollection,
};
