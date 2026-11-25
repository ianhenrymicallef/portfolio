import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/*
  Case studies. One Markdown file per study in src/content/work/.
  Files starting with "_" are ignored (use for drafts and templates).

  unlisted:  page exists but is left off the homepage/index and noindexed (e.g. BBH, Trestique)
  protected: page lives under /private/<slug> behind the password gate (e.g. Wells Fargo)
*/
const work = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    role: z.string().optional(),
    year: z.string().optional(),
    summary: z.string(),
    order: z.number().default(100),
    unlisted: z.boolean().default(false),
    protected: z.boolean().default(false),
  }),
});

export const collections = { work };
