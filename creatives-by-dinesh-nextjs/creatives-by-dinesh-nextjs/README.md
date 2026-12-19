# Creatives by Dinesh — Next.js edition

A section-based Next.js App Router project migrated from the supplied HTML/CSS/JavaScript portfolio. It uses Next.js 16.5.3, React 19.3.1 and Tailwind CSS 4.3.5. The original copy, section order, styling, portfolio cards, FAQ, dialog and browser interactions are retained. Tailwind CSS is configured for new layout and component work; the original CSS is preserved in `app/globals.css` to avoid an unintended visual redesign during migration.

## Requirements
- Node.js 22 LTS or newer (Node 22/24 recommended)
- VS Code

## Run locally
1. Extract this folder and open it in VS Code (`File → Open Folder`).
2. Open Terminal → New Terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Where to edit
- `components/sections/Header.jsx` — logo, navigation, header
- `components/sections/Hero.jsx` — hero content
- `components/sections/About.jsx` — about section
- `components/sections/Portfolio.jsx` — portfolio cards and filters
- `components/sections/CaseStudyDialog.jsx` — case study dialog markup
- `components/sections/ServicesAndFAQ.jsx` — services, process and FAQ
- `components/sections/Testimonials.jsx` — client-results section
- `components/sections/Contact.jsx` — contact details and enquiry form
- `components/sections/Footer.jsx` — footer
- `components/SiteInteractions.jsx` — plain JavaScript interactions (menu, scroll progress, reveal, filters, case dialog, enquiry mailto)
- `app/globals.css` — original visual design CSS + Tailwind v4 import and theme tokens
- `content/structured-data.js` — SEO JSON-LD data
- `content/site-config.js` — central site details to use as you expand the project
- `app/layout.js` — title, description and Open Graph metadata
- `next.config.js` — static export and GitHub Pages repository path configuration
- `.github/workflows/deploy.yml` — automatic GitHub Pages deployment

Each section component has its own `markup` string. Edit the HTML inside that section's string. Keep existing IDs and `data-*` attributes if they are referenced by `SiteInteractions.jsx`.

## Important before publishing
1. Update `contactEmail` in `content/site-config.js` with your real email address. The contact section and enquiry interaction both read from this setting.
2. The hero currently retains the original image source path. If that source is unavailable in the browser, place the image in `public/images/` and update the hero image `src` to `/images/your-image.jpg`.
3. Test all navigation links, portfolio filters, case-study dialog and enquiry mailto locally.

## Build check
```bash
npm run build
```

## Deploy
This portfolio is configured for a **static export**, so it can deploy to GitHub Pages. The included `.github/workflows/deploy.yml` builds the site and publishes the `out/` folder whenever you push to `main`. The config automatically applies the repository subpath for normal project repositories. You can also deploy the same GitHub repository to Vercel if you prefer that workflow.

### Push to an existing GitHub repository
Commit this project as a new Next.js app in the repository root (or a dedicated subfolder). Do not mix the old standalone `index.html` deployment with the Next.js app at the same root. Keep a backup branch or copy of the old site first.

```bash
git add .
git commit -m "Migrate portfolio to Next.js and Tailwind"
git push origin main
```

For GitHub Pages: open the repository → Settings → Pages → under Build and deployment choose **GitHub Actions**. Push to `main`; then open the Actions tab and wait for the “Deploy Next.js site to GitHub Pages” workflow to finish. Your published URL will appear in Settings → Pages.

For Vercel instead: Add New → Project → Import the GitHub repository → Framework preset Next.js → Deploy.
