# Portfolio

Personal site of Ujjawal Dwivedi — ML engineer. Built with [Astro](https://astro.build) and deployed to GitHub Pages at
**https://ujjawal40.github.io/PortFolio/**.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/PortFolio/
npm run build    # static output in dist/
npm test         # unit and data tests (Vitest)
npm run check    # Astro type check
npm run format   # Prettier
npm run check:links   # internal links in dist/ (run after build)
```

## Where things live

| What                      | File                              |
| ------------------------- | --------------------------------- |
| Name, headline, intro     | `src/data/profile.ts`             |
| Roles                     | `src/data/experience.ts`          |
| Degrees                   | `src/data/education.ts`           |
| Interests                 | `src/data/interests.ts`           |
| Featured projects         | `src/data/projects.ts`            |
| Shared types              | `src/data/types.ts`               |
| Home page                 | `src/pages/index.astro`           |
| Project pages             | `src/pages/projects/[slug].astro` |
| 404 page                  | `src/pages/404.astro`             |
| Layout, head and nav      | `src/layouts/Base.astro`          |
| Components                | `src/components/`                 |
| Helpers (slug, GitHub, …) | `src/lib/`                        |
| Styles                    | `src/styles/`                     |

Empty sections are not rendered, so content can land one reviewed PR at a time.

## Workflow

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch and commit conventions.

- Every change goes through a feature branch and a pull request.
- CI (`.github/workflows/ci.yml`) runs on each PR: formatting, unit tests, type check, build, and
  internal link check.
- Merging to `main` deploys via `.github/workflows/deploy.yml`.

## Adding a project

Add an entry to `src/data/projects.ts`:

```ts
{
  name: 'Project name',
  repo: 'ujjawal40/repo-name',
  summary: 'One or two sentences on what it does.',
  tags: ['Python', 'PyTorch'],
  demo: 'https://…', // optional
}
```

The card on the home page and the page at `/projects/<slug>/` are both generated from it.
`npm test` checks the repo path, duplicates and slug clashes.

## Adding a role, degree or interest

Each lives in its own file under `src/data/` and follows the types in `src/data/types.ts`.
Sections with no entries are hidden, and the nav only links the ones that are shown.

## Design

An editorial layout in ivory and ink, with colour kept for the artwork. Colours and typefaces are CSS
variables in `src/styles/tokens.css`. The logo lives in `src/lib/logo.ts`; run `npm run icons` after changing
it to redraw the favicon, app icons and link preview.

More detail in [docs/design.md](docs/design.md).

## Project pages

Each project page shows the repository's language, star count and last push, fetched from the
GitHub API at build time (`src/lib/github.ts`). Builds pass `GITHUB_TOKEN` to raise the rate
limit. If the API can't be reached, the facts are left out and the build still succeeds.
