# AGENTS.md

Instructions for AI agents working on this repository. This file is the single source: `CLAUDE.md` and `GEMINI.md` only point here, so edit this file and not those.

## Project

The personal website of Rathdaro Kuy (Daro): software engineer, self-taught ethical hacker, and guitar player. It is a static Astro site with a one-page portfolio and a journal, live at https://kuyrathdaro.github.io.

The site should feel polished, editorial, and intentional, not like a generic portfolio template.

**Design principle: less interface, better execution.**

## Commands

Requires Node.js 22.23.4 or newer.

| Command | Purpose |
| --- | --- |
| `npx astro dev --background` | Start the dev server at http://localhost:4321. Always use background mode. |
| `npx astro dev status` / `logs` / `stop` | Manage the background server |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Preview the production build |

There is no test suite or linter. Run `npm run build` after every change; it also validates journal frontmatter.

Docker (`docker compose up --build`) is an alternative for local development only. It is not used for deployment.

## Working rules

- Changes reach `main` only through a pull request. Never push to `main` directly.
- Merge a pull request only when the owner has typed that it should be merged. Do not turn on auto-merge.
- Never put tokens, passwords, keys, or other secrets in the repository. It is public, and so is its history.
- Never delete files, branches, or data automatically. Ask the owner first.

## Technology

- Astro with static output, and strict TypeScript
- Tailwind CSS 4 through its Vite plugin. There is no Tailwind config file; design tokens are in the `@theme` block of `src/styles/global.css`.
- Geist and Geist Mono, self-hosted through Fontsource
- Small vanilla scripts inside Astro components, and the Web Audio API for the guitar player

Do not add React, another UI framework, an animation library, or any other dependency unless the owner asks for it.

## Structure

```text
src/
├── assets/               Images processed by Astro
├── components/           Page sections and shared components
├── content/
│   ├── profile.ts        Personal details, experience, projects, and skills
│   ├── topics.ts         Tailwind classes for each topic color
│   ├── icons.ts          SVG paths for contact icons
│   └── journal/          One Markdown file per journal entry
├── content.config.ts     Journal schema
├── layouts/Layout.astro  HTML shell and metadata
├── pages/
│   ├── index.astro       Home page
│   └── journal/          Journal list and entry pages
├── styles/global.css     Design tokens and base styles
└── utils/date.ts         Date formatting
public/audio/guitar/      Guitar recordings
```

The About section is written directly in `src/pages/index.astro`, not in its own component.

## Pages

The home page shows these sections in order: Hero, About (01), Skills (02), Experience (03), Projects (04), Journal (05), Contact (06). When adding, removing, or reordering sections, keep the section numbers and the links in `Navbar.astro` in step.

- The navbar links to every section except the hero. It highlights the current section, and collapses into a menu on small screens.
- About includes the interactive guitar chord player.
- Projects shows the entries under `projects` in `profile.ts` as a carousel, one at a time. When there is more than one, the edge of the next project shows beside the current one, with previous and next buttons beside the heading and dots below. Visitors can also swipe, or drag with a mouse. There is no visible scroll bar. Add only real projects the owner has provided. Each entry has a screenshot of the real project in `src/assets/projects/` with alt text; the screenshot and title link to the project. An entry can also have a `video`: a short silent MP4 made from the demo GIF in the project's README, with the same 8:5 shape. It plays over the screenshot while on screen, has a pause button, and does not start by itself for visitors who prefer reduced motion.
- `/journal/` lists all entries, newest first. Entries with a `url` open on the external site and get no page of their own.

## Content rules

- Never invent projects, achievements, skills, employers, or experience. Only publish what the owner has confirmed.
- Never expose confidential company projects, source code, internal systems, or proprietary information.
- Name a company only with the owner's approval. Those already in `profile.ts` are published.
- Keep the project cards hardcoded in `profile.ts`. Do not fetch card data from other repositories, at build time or in the browser.
- Keep `README.md` in its current form, and do not write company names in it.
- Keep personal information in `src/content/profile.ts`, not hardcoded in components.
- Write in a plain, concise, first-person voice.

### Adding a journal entry

1. Copy `src/content/journal/_template.md` to a new file in the same folder. The file name becomes the URL.
2. Set `title` and `date`. Use `2026-01-31`, `2026-01`, or `2026`, depending on how much of the date is known. Do not guess the missing parts.
3. Optionally set `description`, `image` with `imageAlt`, or `url` for a post published elsewhere. Put images beside the Markdown file.

Files starting with `_` are not published.

## Design

- Dark and light themes, driven by typography, with generous whitespace and a narrow text column (`max-w-2xl`).
- Use the tokens in `global.css` through Tailwind classes such as `bg-page`, `text-muted`, and `border-line`. Do not hardcode colors in components.
- Set hierarchy with size, weight, and spacing. Use Geist Mono for small details such as dates and section numbers.
- Avoid gradients, glassmorphism, glows, and extra colors.
- The theme follows the visitor's device until they use the switch in the navbar, which is remembered. The script in `Layout.astro` sets `data-theme`; the `light:` variant targets the light theme. Check every visual change in both themes.
- The hero has one portrait per theme: `avatar-dark.jpg` and `avatar-light.jpg` in `src/assets/`.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `page` | `#121212` | `#fafafa` | Background |
| `surface` | `#1b1b1b` | `#f0f0f0` | Raised panels |
| `fg` | `#ededed` | `#171717` | Headings and main text |
| `soft` | `#d4d4d4` | `#404040` | Softer text |
| `muted` | `#a1a1a1` | `#5c5c5c` | Secondary text |
| `line` | `#2c2c2c` | `#dedede` | Borders and dividers |
| `control` | `#454545` | `#a3a3a3` | Control borders |
| `accent` | `#b79bff` | `#6d3fe0` | Main accent: hovers, labels, section numbers |
| `build` | `#ff5f57` | `#c9281f` | Software engineering |
| `break` | `#00e5ff` | `#00707d` | Security |
| `play` | `#ff9100` | `#a85100` | Guitar |
| `on-color` | `#17120a` | `#ffffff` | Text on top of `accent` and `play` |

Use the three topic colors only for their own topic. Tailwind cannot find class names assembled at runtime, so take them from `topics.ts` or write them out in full.

## Code

- Prefer Tailwind utilities. Use a component `<style>` block for what utilities express poorly, such as keyframes, complex layout, or rendered Markdown.
- Keep components small and readable. Avoid duplication and unnecessary abstractions.
- Ship as little JavaScript as possible. Use Astro's `Image` component for images in `src/`.

## Quality bar

- Works on mobile, tablet, and desktop, with no horizontal scrolling.
- Semantic HTML, a logical heading order, readable contrast, visible keyboard focus, and useful labels and alt text.
- Animation stays subtle and respects `prefers-reduced-motion`.
- Every page has a title, meta description, and Open Graph metadata through `Layout.astro`.

## Out of scope

Do not add these unless the owner asks:

- 3D experiences or WebGL
- Custom cursors
- Complex scroll animations
- Interactive project showcases
- Loading screens

## Deployment

Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`, so treat a push to `main` as publishing. The site is served from the domain root, with its URL set in `astro.config.mjs`. Links assume that root; moving to a subpath would mean setting Astro's `base` and updating them.

## Astro documentation

Full documentation: https://docs.astro.build

Consult the relevant guide before working on:

- [Pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling and Tailwind](https://docs.astro.build/en/guides/styling/)
