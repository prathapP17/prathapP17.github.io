import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tag = z.enum(['Sustainability', 'Analytics', 'Tools']);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      tags: z.array(tag).min(1),
      kind: z.enum(['case-study', 'card']),
      order: z.number(),
      featured: z.boolean().default(false),
      context: z.string().optional(), // e.g. "MBA · group project"
      sharing: z.string().optional(), // e.g. "Extracts only"
      builtWith: z.array(z.string()).default([]),
      github: z.url().optional(),
      availability: z.string().optional(),
      glance: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    location: z.string(),
    period: z.string(),
    context: z.string().optional(),
    order: z.number(),
    skills: z.array(z.string()).default([]),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    degree: z.string(),
    school: z.string(),
    location: z.string(),
    period: z.string(),
    status: z.string().optional(),
    order: z.number(),
  }),
});

const leadership = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/leadership' }),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    period: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { projects, experience, education, leadership };
