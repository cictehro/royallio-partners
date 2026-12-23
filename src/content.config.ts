import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
const work=defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/work'}),schema:({image})=>z.object({title:z.string(),order:z.number(),category:z.string(),scope:z.string(),capabilities:z.array(z.string()).default([]),challenge:z.string().optional(),objective:z.string().optional(),outcome:z.string().optional(),testimonial:z.object({quote:z.string(),name:z.string(),role:z.string(),company:z.string()}).optional(),status:z.string().default('Independent project'),summary:z.string(),headline:z.string(),description:z.string(),features:z.array(z.string()).default([]),cover:image(),details:z.array(z.object({src:image(),alt:z.string()})).default([]),alt:z.string(),gallery:z.array(z.object({src:image(),alt:z.string()})).default([])})});
export const collections={work};
