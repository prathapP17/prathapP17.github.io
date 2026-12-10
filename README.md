# prathapp17.github.io

Personal portfolio of Prathap Prakash. Static site built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + build to dist/
```

A project-local Node 24 is installed as a dev dependency, so the npm scripts work even if your system Node is older.

## Editing content

| What | Where |
|---|---|
| Name, headline, email, links, skills, languages, certifications | `src/data/site.ts` |
| Projects and case studies | `src/content/projects/*.md` |
| Jobs | `src/content/experience/*.md` |
| Degrees | `src/content/education/*.md` |
| Leadership and community | `src/content/leadership/*.md` |
| About page text | `src/pages/about.astro` |
| Photo / resume | `src/assets/prathap.jpg` / `public/resume.pdf` |

Each content file's fields are checked by `src/content.config.ts`, so a missing or mistyped field fails the build instead of breaking the site.

## Deploy

Every push to `main` builds and publishes the site through GitHub Actions (`.github/workflows/deploy.yml`).
