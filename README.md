# Kuyrath Daro — Software Engineer & Guitar Player

A minimalist, dark personal portfolio for a software engineer who also plays guitar. Built as a fast, single-page Astro site with a warm amber accent and a small interactive guitar chord player.

## Features

- Responsive single-page layout with anchor navigation for Home, Skills, Experience, Projects, and Contact.
- Dark visual theme with amber details and monospace section labels.
- Interactive six-string fretboard with Em9, Cmaj9, Am11, and Dadd9 presets.
- Guitar notes synthesized in the browser with the Web Audio API. The site does not load audio files or use external music APIs.
- Skills, experience, and contact information kept easy to customize.
- Static output suitable for GitHub Pages deployment.

## Tech stack

- [Astro](https://astro.build/) with strict TypeScript
- [Tailwind CSS](https://tailwindcss.com/) for utility styling
- Web Audio API for client-side guitar tones

## Getting started

Use Node.js 22.23.4 or newer. From the project root:

```sh
npm install
npm run dev -- --background
```

Astro serves the site locally at `http://localhost:4321`. Stop the background server with `npx astro dev stop`, check it with `npx astro dev status`, or view its output with `npx astro dev logs`.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev -- --background` | Start the local development server in the background |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run astro -- --help` | Show Astro CLI help |

## Customize the portfolio

- Update the introduction, social links, and personal details in `src/content/profile.ts`.
- Edit the page sections in `src/pages/index.astro` and reusable components in `src/components/`.
- Adjust global colors and base styles in `src/styles/global.css`.
- Change chord shapes and guitar behavior in `src/components/GuitarPlayer.astro`.

Replace the example experience details and contact placeholders with information you want to publish.

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the static site and deploys it to GitHub Pages when changes are pushed to `main`. The Astro site URL is configured in `astro.config.mjs`.

## Learn more

- [Astro documentation](https://docs.astro.build)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
