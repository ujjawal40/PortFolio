# Portfolio

Personal site of Ujjawal Dwivedi — ML engineer. Built with [Astro](https://astro.build) and deployed to GitHub Pages at
**https://ujjawal40.github.io/PortFolio/**.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/PortFolio/
npm run build    # static output in dist/
```

## Where things live

| What                                                 | File                                              |
| ---------------------------------------------------- | ------------------------------------------------- |
| Name, intro, links, experience, education, interests | `src/data/profile.ts`                             |
| Featured projects                                    | `src/data/projects.ts`                            |
| Page layout                                          | `src/pages/index.astro`, `src/layouts/Base.astro` |
| Styles                                               | `src/styles/global.css`                           |

Empty sections are not rendered, so content can land one reviewed PR at a time.

## Workflow

- Every change goes through a feature branch and a pull request.
- CI (`.github/workflows/ci.yml`) type-checks and builds each PR.
- Merging to `main` deploys via `.github/workflows/deploy.yml`.
