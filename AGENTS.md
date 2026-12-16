## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)


# AGENTS.md

## Project: Minimalist Software Engineer Portfolio

### 1. Objective

Build a premium, minimalist personal portfolio website for a Software Engineer using Astro.

The website should feel polished, editorial, modern, and professional.

The design should take inspiration from award-winning portfolio websites, particularly minimalist typography-driven designs.

**Important:** This is Version 1. Prioritize simplicity. Interactive experiences and advanced animations will be introduced in future versions.

### 2. Technology Stack

- Astro
- TypeScript
- Vanilla CSS
- Lucide icons (only when necessary)
- GitHub Pages for hosting
- GitHub Actions for deployment

Avoid unnecessary dependencies.

Do not introduce React unless explicitly requested.

Do not use Tailwind CSS unless explicitly requested.

### 3. Design Direction

Design philosophy:
- Minimalist
- Editorial
- Typography-driven
- Clean composition
- Generous whitespace
- Subtle visual details
- Mobile-first and responsive

Visual inspiration:
- Awwwards-quality personal portfolios
- Swiss typography
- Editorial website layouts
- Minimalist developer portfolios

#### Color palette

Use a restrained color palette:

- Background: `#F7F6F2`
- Primary text: `#171717`
- Secondary text: `#777777`
- Borders: `#E5E3DE`
- Accent: `#8A8A80`

Avoid excessive colors, gradients, glassmorphism, and glowing effects.

#### Typography

Preferred fonts:
- Geist
- Inter
- System UI

Typography should establish visual hierarchy through size, weight, spacing, and alignment.

Use large headlines and restrained body text.

### 4. Website Structure

Build a single-page portfolio.

Navigation should contain only:

- About
- Contact

All sections must be accessible through anchor links.

#### Section 1: Hero

Display:

- Personal name
- Professional title: Software Engineer
- Short introduction
- Location (optional)
- GitHub link
- LinkedIn link

Example headline:

"Building software with purpose."

Example description:

"I build reliable applications, backend systems, and digital solutions that solve real-world problems."

Keep the hero visually dominant.

#### Section 2: About

Provide a short professional introduction.

Focus on:
- Software engineering
- Problem-solving
- System design
- Continuous learning
- Building reliable applications

Keep the content concise.

#### Section 3: Technical Skills

Organize skills into categories:

- Backend
- Frontend
- Database
- Tools & Infrastructure

Use simple text-based lists instead of colorful skill badges.

Only display technologies confirmed by the owner.

#### Section 4: Selected Work

Do not expose confidential company projects, source code, internal systems, or proprietary information.

Display a minimal placeholder:

"Currently working on things that aren't ready to share publicly."

Use a subtle "Coming Soon" label.

Do not fabricate projects or achievements.

#### Section 5: Experience

Display professional experience in a simple editorial layout.

Include:
- Job title
- Company name (only if approved)
- Employment period
- Short description of responsibilities

Do not reveal confidential company information.

#### Section 6: Contact

Display:
- Email
- GitHub
- LinkedIn

Keep the contact section simple.

#### Footer

Include:
- Copyright
- Personal name
- "Built with Astro"

### 5. Component Architecture

Use reusable Astro components.

Suggested structure:

```text
src/
├── components/
│   ├── Navbar.astro
│   ├── Hero.astro
│   ├── About.astro
│   ├── Skills.astro
│   ├── Projects.astro
│   ├── Experience.astro
│   ├── Contact.astro
│   └── Footer.astro
├── layouts/
│   └── Layout.astro
├── pages/
│   └── index.astro
├── styles/
│   └── global.css
└── content/
    └── profile.ts
```

Keep personal information in a centralized configuration file where practical.

### 6. UI / UX Requirements

- Responsive on mobile, tablet, and desktop.
- Consistent spacing system.
- Clear typography hierarchy.
- Accessible color contrast.
- Semantic HTML.
- Smooth anchor navigation.
- Subtle hover transitions.
- No unnecessary loading screens.
- No excessive animations.
- No unnecessary navigation tabs.
- No horizontal scrolling on mobile.

The design must feel intentional, not like a generic portfolio template.

### 7. Performance

- Use Astro static generation.
- Minimize JavaScript.
- Avoid large animation libraries.
- Optimize images.
- Use appropriate font loading.
- Avoid unnecessary external dependencies.

### 8. SEO

Include:
- Page title
- Meta description
- Open Graph metadata
- Favicon
- Semantic heading structure

### 9. GitHub Pages Deployment

Configure Astro for GitHub Pages.

Support:
- Custom domain (optional).
- GitHub repository deployment.
- Correct base path.
- GitHub Actions deployment workflow.

Do not hardcode deployment paths throughout the application.

### 10. Code Quality

- Use TypeScript where appropriate.
- Keep components small and maintainable.
- Avoid duplicated CSS.
- Use CSS variables for design tokens.
- Follow Astro conventions.
- Keep code readable.
- Do not introduce unnecessary abstractions.

### 11. Future Development

Do not implement these features in Version 1:

- 3D experiences
- Custom cursor
- Complex scroll animations
- WebGL
- Interactive project showcases
- Theme switching
- Heavy animation libraries

Keep the architecture flexible enough to introduce these features in Version 2.

### 12. Final Acceptance Criteria

The project is complete when:

1. The portfolio looks polished and professional.
2. All sections work on one page.
3. Navigation works correctly.
4. Mobile responsiveness is excellent.
5. No confidential company information is exposed.
6. Projects display a Coming Soon placeholder.
7. The website builds successfully.
8. GitHub Pages deployment is configured.
9. Performance remains lightweight.

**Final design principle: Less interface, better execution.**