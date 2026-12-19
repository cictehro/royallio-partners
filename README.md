# Royallio Partners website

Astro static site. Deploy on Vercel by importing the repository.

## Environment variables

- PUBLIC_FORM_ENDPOINT: the URL a contact form submission is posted to (for example a Formspree endpoint). Without it the form shows that it is not connected and cannot send.
- PUBLIC_INDEXABLE: set to true only at launch. Until then every page is noindex and robots.txt disallows crawling.
- VERCEL_PROJECT_PRODUCTION_URL: provided by Vercel when system environment variables are enabled. Used for canonical links and the sitemap.

## Content

- Contact details: src/config.ts
- Projects: one markdown file per project in src/content/work
- Hero photograph: add src/assets/hero.jpg (a licensed photograph) and it replaces the placeholder landscape automatically.
