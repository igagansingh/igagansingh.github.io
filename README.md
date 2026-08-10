# igagansingh.com

Personal portfolio + blog, built with [Astro](https://astro.build).

## Stack

- **Astro 7** — static site generation, content collections
- **TypeScript** — strict mode
- **Content collections** — `blog` and `trips` in `src/content/`
- **Deploy** — GitHub Pages via `.github/workflows/deploy.yml` (respects the `CNAME`)

## Content

| Where                | What                                      |
| :------------------- | :---------------------------------------- |
| `src/content/blog/`  | Blog posts (frontmatter + markdown body)  |
| `src/content/trips/` | Travel entries (story + photo gallery)    |
| `src/data/resume.ts` | Resume data (experience, education, skills) |
| `src/data/projects.ts` | Featured projects                       |
| `src/data/site.ts`   | Site metadata, social links               |

### Adding a blog post

Create a file in `src/content/blog/` (e.g. `2026-05-01-my-post.md`):

```md
---
title: My post
subtitle: Optional subtitle
date: 2026-05-01
tags: [auth, mcp]
category: tech   # or life
author: Gagandeep Singh
description: One-liner used for cards + SEO.
---
Body here in markdown.
```

### Adding a trip

Create a file in `src/content/trips/`, drop photos into `public/img/travel/<trip>/`, and list them in the `gallery` frontmatter array:

```md
---
title: Somewhere
place: Somewhere, Country
date: 2026-01-20
summary: One line for the card.
heroImage: /img/travel/somewhere/hero.jpg
gallery:
  - /img/travel/somewhere/hero.jpg
highlights:
  - First highlight
---
Story body here.
```

## Commands

```sh
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Notes

- Site config (title, socials, resume path) lives in `src/data/site.ts`.
- To deploy, the GitHub Pages source must be set to **GitHub Actions** (Settings → Pages → Source), and the domain `igagansingh.com` is served via the `public/CNAME` file.
