import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per entry. Files starting with "_" are ignored.
const journal = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: './src/content/journal' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			// Show just the year when the exact day is unknown.
			yearOnly: z.boolean().default(false),
			description: z.string().optional(),
			image: image().optional(),
			imageAlt: z.string().optional(),
			// Set this to link to something published on another site.
			url: z.url().optional(),
		}),
});

export const collections = { journal };
