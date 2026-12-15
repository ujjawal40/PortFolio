# Contributing

## Branches and pull requests

1. Branch from `main` with a short prefix: `feat/`, `fix/`, `content/` or `docs/`.
2. Keep each pull request to one section or one concern.
3. Fill in the pull request template; personal content needs Ujjawal's approval before merge.
4. Merge with a merge commit (not squash) once CI is green. Merging deploys the site.

## Commits

- One logical change per commit, and every commit should build.
- Subject in the imperative, under ~70 characters: "Add skip link", not "Added skip link".
- Use the body to say why when it isn't obvious from the diff.

## Before pushing

```bash
npm run format
npm test
npm run check
npm run build && npm run check:links
```
