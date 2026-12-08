# 0x3ric3mmanu3l — Web3 Developer Portfolio

A multi-page Next.js portfolio starter built with TypeScript, Tailwind CSS v4, next-themes and Lucide icons.

## Included pages
- `/` — Homepage / positioning
- `/about` — Developer story and work interests
- `/expertise` — Technical focus and stack
- `/projects` — Project collection
- `/projects/[slug]` — Dynamic project case-study pages
- `/services` — Indicative freelance services and rates
- `/insights` — Learning-in-public editorial section
- `/contact` — Contact details and email handoff form

## Requirements
- Node.js 20.9+
- npm (or pnpm / yarn)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Before publishing — important customisation checklist
1. In `app/contact/page.tsx` and `components/site-footer.tsx`, replace `hello@example.com` with your real professional email.
2. Replace the GitHub and LinkedIn placeholder URLs with your actual profiles.
3. Add your real CV / resume and link it from the homepage or About page.
4. Replace each illustrative project with a real repository, live demo, screenshots, architecture notes, tests and what you personally implemented.
5. Update service prices to match the scope you are genuinely comfortable delivering.
6. Remove technologies you have not used, or clearly label them as learning goals.
7. Replace `metadataBase` in `app/layout.tsx` with your real domain.
8. Add a favicon, social preview image and analytics / privacy notice if needed.
9. For a production contact form, use a server-side email provider and validate inputs. The current `mailto:` form is a simple starter, not a backend form handler.
10. Do not present concept projects as completed production systems. Do not describe automated checks as a security audit.

## Design system
- Display font: Orbitron
- Body font: Nunito
- Main accent: Indigo
- Highlight: Light orange
- Default theme: Dark, with a working light/dark toggle
- Theme colours are CSS variables in `app/globals.css`.

## Deployment
Push the project to GitHub and import it into Vercel. Set the production domain and verify the build with `npm run build` before launch.


## Visual polish update
- Purple-to-orange gradient accent system.
- Higher-contrast, bolder light-theme typography and subtle white glow on dark-theme headings.
- Animated grid, floating ambient orbs, elevated code panel, hover sheen and card lift.
- Scroll progress indicator and back-to-top control.
- Mobile navigation accessibility improvements and reduced-motion support.
