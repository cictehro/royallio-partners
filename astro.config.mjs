import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
const dir='src/content/work';
const first=fs.readdirSync(dir).map(f=>[f.replace('.md',''),Number(fs.readFileSync(`${dir}/${f}`,'utf8').match(/^order:\s*(\d+)/m)[1])]).sort((x,y)=>x[1]-y[1])[0][0];
const host=process.env.VERCEL_PROJECT_PRODUCTION_URL;
export default defineConfig({site:host?`https://${host}`:'http://localhost:4321',redirects:{'/work':`/work/${first}`},integrations:[sitemap()]});
