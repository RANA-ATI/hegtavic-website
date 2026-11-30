# Hegtavic — website

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Geist Sans / Geist Mono.
Design system ported 1:1 from the original Hegtavic site (graphite / surface / ink tokens, light–sunken–dark section grounds).

## Run
```bash
npm install
npm run dev                 # http://localhost:3000
npm run build && npm start  # production
```

## Where to edit
| What | File |
| --- | --- |
| Company details, email, phones, Clutch, social profiles (`sameAs`) | `src/lib/site.ts` |
| Expertise pages (copy, approach, FAQs, SEO title/description) | `src/lib/expertise.ts` |
| Case studies, client projects, Clutch testimonials | `src/lib/work.ts` |
| Process, partner models, principles, industries | `src/lib/content.ts` |
| Open roles (+ Google Jobs markup) | `src/app/careers/page.tsx` |
| Design tokens | `src/app/globals.css` |

Adding an expertise page or case study = adding one object; the page, menu, sitemap, structured data and share image are generated.

## SEO built in
- Unique title, description and canonical URL on every page; Open Graph + Twitter cards
- Generated share images per expertise page and case study (Geist, brand style); `og-default.png` elsewhere
- JSON-LD: Organization, WebSite, WebPage/AboutPage/ContactPage/CollectionPage, Service, Article, FAQPage, BreadcrumbList, JobPosting
- `sitemap.xml`, `robots.txt` (preview deployments are disallowed), web manifest, icons
- Fully static pages, `next/image`, self-hosted fonts, semantic headings (one H1 per page), accessible nav and forms
- Security headers incl. HSTS; permanent redirects for common alternative URLs

## Contact form
Enquiries are delivered to `hegtavic@gmail.com` (override with `CONTACT_TO_EMAIL`). Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and a verified `CONTACT_FROM_EMAIL`.
Without a key the form logs submissions in development and shows the email address in production.

## Launch checklist
1. Set `NEXT_PUBLIC_SITE_URL` to the final domain (default `https://www.hegtavic.com`).
2. Deploy (Vercel recommended), attach the domain.
3. Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
4. Add LinkedIn and other profiles to `sameAs` in `src/lib/site.ts`.
