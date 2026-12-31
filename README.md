# Rathdaro Kuy — Software Engineer & Ethical Hacker

A minimalist personal portfolio for a software engineer, self-taught ethical hacker, and guitar player. Built as a fast Astro site with a journal, a violet accent and a small interactive guitar chord player.

## Features

- Responsive home page with anchor navigation, plus a journal for posts and photos.
- Dark and light themes with a violet accent, and one color each for build, break, and play.
- Interactive guitar chord diagrams for C, G, Am, Em, and F, with finger numbers, strumming, and fingerpicking playback.
- Real acoustic guitar recordings, one per note, loaded chord by chord as the player nears the screen.
- Skills, experience, and contact information kept easy to customize.
- Static output suitable for GitHub Pages deployment.

## Tech stack

- [Astro](https://astro.build/) with strict TypeScript
- [Tailwind CSS](https://tailwindcss.com/) for utility styling
- Web Audio API for guitar playback

## Getting started

Use Node.js 22.23.4 or newer. From the project root:

```sh
npm install
npm run dev -- --background
```

Astro serves the site locally at `http://localhost:4321`. Stop the background server with `npx astro dev stop`, check it with `npx astro dev status`, or view its output with `npx astro dev logs`.

### With Docker

With Docker running, you don't need Node.js installed:

```sh
docker compose up --build
```

The site opens at the same address, `http://localhost:4321`. Edits in `src/` and `public/` show up without a rebuild. After changing `package.json` or `astro.config.mjs`, run the command again. Stop it with `docker compose down`.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev -- --background` | Start the local development server in the background |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run astro -- --help` | Show Astro CLI help |

## Customize the portfolio

- Update the introduction, social links, and personal details in `src/content/profile.ts`.
- Add a journal entry by copying `src/content/journal/_template.md` to a new file in the same folder, such as `my-first-post.md`. Put any image beside it. Files starting with `_` are not published.
- Edit the page sections in `src/pages/index.astro` and reusable components in `src/components/`.
- Adjust global colors and base styles in `src/styles/global.css`.
- Change chord shapes and guitar behavior in `src/components/GuitarPlayer.astro`.

Replace the example experience details and contact placeholders with information you want to publish.

## Credits

Guitar recordings in `public/audio/guitar` come from the University of Iowa Electronic Music Studios, through [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)). They were trimmed, leveled, and compressed for this site.

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the static site and deploys it to GitHub Pages when changes are pushed to `main`. The Astro site URL is configured in `astro.config.mjs`.

## Learn more

- [Astro documentation](https://docs.astro.build)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
