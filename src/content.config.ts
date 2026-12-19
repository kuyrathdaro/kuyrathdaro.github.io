import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// YAML reads a full date as a Date and a bare year as a number, so turn both back into text.
const dateText = z.preprocess(
	(value) => (value instanceof Date ? value.toISOString().slice(0, 10) : typeof value === 'number' ? String(value) : value),
	z
		.string()
		.regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'Write the date as 2026-01-31, 2026-01, or 2026')
		.refine((text) => !Number.isNaN(Date.parse(text)), 'This date does not exist'),
);

// One Markdown file per entry. Files starting with "_" are ignored.
const journal = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: './src/content/journal' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// Leave out the day, or the month too, when it is unknown.
			date: dateText,
			description: z.string().optional(),
			image: image().optional(),
			imageAlt: z.string().optional(),
			// Set this to link to something published on another site.
			url: z.url().optional(),
		}),
});

export const collections = { journal };
