---
name: wisconic-site
description: Work on the wisconic personal site. Use when editing website/, Content Collections, Vercel deploys, the GitHub profile README boundary, or overhaul tracking for this repository.
---

# wisconic site

## Boundaries

- The GitHub profile `README.md` stays at the repository root. Do not turn it into site docs.
- The TanStack Start app lives in `website/`. Run install, dev, build, check, Intent, Vitest, and Playwright from `website/`.
- Vercel Root Directory is `website`. Framework is TanStack Start. Node.js is 26.x.
- `website/package.json` sets `engines.node` to `>=22`. Vercel maps that range to 26.x.
- Production URL: https://wisconic-git.vercel.app
- Public overhaul tracking: https://github.com/wisconic/wisconic/issues/5
- The overhaul plan lives in `website/content/blog/overhaul.md` as process-step slices, not a dated calendar. Keep later ideas in issues. Old `/timeline` links redirect to `/blog/overhaul`.
- Repository guidance lives in `AGENTS.md` and `.agents/`. `.cursor/skills` is a symlink to `.agents/skills`.

## Content

- Pages: `website/content/pages/*.md`
- Posts: `website/content/blog/*.md`
- The slug is the filename.
- Collections are defined in `website/content-collections.ts` and generated into `website/.content-collections/`.
- Post tags are the enum in `website/src/lib/tags.ts` and the matching Zod enum in `content-collections.ts`. Keep those two lists aligned.

## Routing

- File routes live in `website/src/routes/`.
- Load page and post data in route loaders. Do not read collections in the component when a loader can own that data.
- Blog tag filters use validated search params and `loaderDeps`.
- Missing posts throw `notFound()` from the loader.
- Old Docusaurus URLs are kept by `website/src/routes/_deprecated/`. That folder is a pathless TanStack layout: the `_deprecated` segment does not appear in the public path. Each child route still matches the original URL and redirects. `website/vercel.json` repeats the same redirects for production. Each child file links the original Docusaurus source and the commit that removed it.

## Agent guidance

- Load TanStack package skills through Intent in `website/`. Start with `website/AGENTS.md`.
- Prefer the local `wisconic-site` skill in `.agents/skills/` for repository layout, then the matching TanStack skill for Router, Start, Markdown, Highlight, or Devtools work.
- For shadcn/ui work, load `.agents/skills/shadcn/SKILL.md`. Run `npx shadcn@latest` from `website/`.
- For `.github/workflows/`, load `github-actions-hardening`, `github-actions-runtime-upgrade-conventions`, and `github-actions-efficiency` from `.agents/skills/`.
- For Playwright tests, `playwright-cli` in `.agents/skills/` is available. Run the suite from `website/` with `npm run test:e2e`.
- Vite+ owns format, lint, typecheck, and Vitest. Config is `website/vite.config.ts`. Keep test imports on `vite-plus/test`.

## Standards

From `website/`:

```bash
npm run build
npm run check
npm run test
npm run test:e2e
```

- `npm run check` is the format, lint, and typecheck gate.
- `npm run test` runs Vitest unit tests and Chromium component tests.
- `npm run test:e2e` runs Playwright against the preview build.
- Format style follows Vite+/Oxfmt defaults, with `semi: true`.
- Keep unit and component fixtures generic. E2e should assert routes and behavior, not current post copy.
- CI runs those four commands on Node 26 after installing Chromium. On `ubuntu-latest`, install the Playwright Chromium build without `--with-deps`; the runner already has the browser libraries, and `--with-deps` only fetches extra fonts through apt.

Set `PREVIEW_URL` to run the same Playwright checks against a Vercel preview or production URL.
