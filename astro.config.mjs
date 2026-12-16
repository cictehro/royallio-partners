import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
const host=process.env.VERCEL_PROJECT_PRODUCTION_URL;
export default defineConfig({site:host?`https://${host}`:'http://localhost:4321',integrations:[sitemap()]});
