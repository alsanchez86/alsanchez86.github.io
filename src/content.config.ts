import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { Skill, type SkillValue } from '@/constants/skill';

const skills = Object.values(Skill) as [SkillValue, ...Array<SkillValue>];

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      image: z.optional(image()),
      skills: z.array(z.enum(skills)).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
