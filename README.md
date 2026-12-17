# Arpita Sahoo — Dark Developer Portfolio

A responsive single-page React portfolio with an electric-blue terminal hero, animated code panel, About, Services, Projects, and Contact sections.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Personalize before publishing
1. In `src/App.jsx`, replace `YOUR_EMAIL@example.com` with your real email address (there are two occurrences).
2. Replace the placeholder GitHub and LinkedIn URLs with your profiles.
3. Update each project's `github` and `demo` URLs in the `projects` array. The current GitHub links are placeholders.
4. Check project descriptions and technology lists to make sure they match your final implementations.
5. If you have a resume PDF, add it under `public/` and add a Download Resume link in the hero.
6. Update the title and meta description in `index.html` if desired.

## Contact form behavior
The form validates required fields and opens the visitor's email application using a `mailto:` link. It does not send messages directly from the website. For a production form, connect it to a backend endpoint or a form service.

## Tech stack
- React + Vite
- Tailwind CSS v4 (Vite plugin)
- Framer Motion
- Lucide React
- Custom CSS for the bespoke visual design

## Deployment
You can deploy this project to Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.
