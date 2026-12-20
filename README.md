# Royallio Partners website

Astro static site with one serverless function for the contact form. Deploy on Vercel by importing the repository.

## Environment variables (Vercel project settings)

- RESEND_API_KEY: API key from Resend, used to deliver contact form messages.
- CONTACT_TO: the address that receives enquiries. It is never exposed in the page.
- CONTACT_FROM: the sender address, on a domain verified in Resend.
- PUBLIC_INDEXABLE: set to true only at launch. Until then every page is noindex and robots.txt disallows crawling.
- VERCEL_PROJECT_PRODUCTION_URL: provided by Vercel when system environment variables are enabled. Used for canonical links and the sitemap.

Until the first three are set, the contact form reports that the message could not be sent.

## Content

- Projects: one markdown file per project in src/content/work
- Hero and section photography: src/assets/photo/mountains.jpg
- Contact function: api/contact.js, logic in server/contact.js
