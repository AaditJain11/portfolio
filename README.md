# Aadit Jain — Portfolio

Personal portfolio built with **Vite**, **React**, **TypeScript**, and **Tailwind CSS**, configured for zero-backend static deployment on **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

Production build & preview:

```bash
npm run build
npm run preview
```

## Adding or Editing a Project

All project showcases are driven by a single file: `src/data/projects.json`.

To add a project:
1. Add a new object to the array in `src/data/projects.json` matching the existing fields (`id`, `title`, `subtitle`, `badge`, `badgeTone`, `description`, `highlights`, `tags`, `stack`, `links`, and `media`).
2. For image-based showcases, place images in `public/images/` and reference them as `./images/your-file.png`.
3. Optionally add `subLinks` if the project spans multiple repositories.

Profile details, links, articles, skills, and placeholder paths (`photoUrl`, `resumeUrl`) live in `src/data/site.ts`.

## Deploying to GitHub Pages

1. Push this repository to GitHub (either `AaditJain11/AaditJain11.github.io` for a root user site, or any repository such as `AaditJain11/portfolio`).
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. The included `.github/workflows/deploy.yml` workflow automatically sets `VITE_BASE_PATH` via `actions/configure-pages` and deploys `./dist`.

For a manual build targeting a subpath (for example `/portfolio/`):

```bash
VITE_BASE_PATH=/portfolio/ npm run build
```
