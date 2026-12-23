# Harshal Harad — Product & Development Portfolio

A responsive React, Vite and Tailwind CSS portfolio with pre-rendered project case studies. The design uses graphite surfaces, cyan accents, editorial typography and the supplied photographs. There is no separate logo or monogram.

## Local development

Use Node.js 24 or newer.

~~~sh
npm ci
npm run dev
~~~

Open the address printed by Vite.

## Production

~~~sh
npm run build
npm run preview
~~~

The output is in dist/. The build pre-renders the homepage, three project pages and a 404 page. The pages remain readable with JavaScript disabled. Product details use native disclosure controls.

To create a single offline preview, run npm run build:portable. The resulting portfolio-preview.html embeds the fonts and images and uses query links for case studies.

## Deployment

Deploy this repository to Vercel or Netlify. Both configuration files specify npm run build and dist as the output directory.

Set SITE_URL to the public site origin before building to enable canonical URLs, absolute social images and a populated sitemap. For example, in PowerShell:

~~~powershell
$env:SITE_URL = "https://your-domain.example"
npm run build
~~~

The placeholder domain above is an example. Without SITE_URL, canonical URLs are omitted and the sitemap remains empty. The robots, llms and profile files are still generated.

## Content

Edit src/data/data.js to update the profile, navigation, product-thinking prompts, skills, projects and links. The optional email and resume fields are empty because neither was supplied. Add a resume URL or file path to enable the download. Experience, certification and achievement entries can be added as objects with title and detail fields.

The supplied profile supports the degree, project descriptions and technologies. Product management is presented as an aspiration. No employment history, certifications, awards or metrics have been added.

Project previews are rendered from the supplied repositories. The supplied e-commerce live URL displayed a differently named storefront during preparation, so the case study notes that discrepancy. Update the live link and its note when the correct deployment is available.

Images are optimized WebP files in public/images/. The original photographs were used for the hero and personal archive. Font licenses are in public/licenses/. To regenerate images, run `node scripts/prepare-images.mjs <directory>` with `portrait-outdoors.jpg`, `portrait-front.jpg`, `portrait-occasion.jpg`, `ecommerce-repository-crop.png`, `calculator-project.png` and `tic-tac-toe-project.png` in that directory.

## Discovery

The build generates per-page titles and descriptions, Open Graph and Twitter metadata, JSON-LD for the person, website and projects, robots.txt, sitemap.xml, llms.txt and profile.md. Content is pre-rendered as HTML. Set SITE_URL for production discovery files to use the final domain.

## Validation

~~~sh
npm run build
npm run verify
npm run verify:lighthouse
~~~

The browser checks use an installed Chrome or Edge on Windows, or the executable specified by BROWSER_PATH. They cover desktop and mobile navigation, case studies, reduced motion, no-JavaScript rendering, console messages and discovery files. The optional Lighthouse run reports performance, accessibility and SEO. Screenshots are written to verification/.
