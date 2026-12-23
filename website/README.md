# website

TanStack Start personal site. Markdown lives in `content/`. UI primitives come from shadcn/ui on Base UI. Vite+ is the toolchain for format, lint, typecheck, and Vitest.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

- Blog posts: `content/blog/*.md`
- Pages: `content/pages/*.md`

The slug is the filename.

## Checks

```bash
npm run build
npm run check
npm run test
npm run test:e2e
```

`npm run check` formats, lints, and typechecks. `npm run test` runs Vitest unit tests and Chromium component tests. `npm run test:e2e` runs Playwright.

`PREVIEW_URL=https://example.vercel.app npm run test:e2e` runs the same Playwright checks against a deployed preview.

Format style is single quotes, no semicolons, 2-space indent, and print width 100.

## Intent

TanStack package skills are enabled in `package.json`. From this directory:

```bash
npm run intent -- list
```

## Deprecated URLs

`src/routes/_deprecated/` is a pathless TanStack layout. The folder name stays out of the public URL. Child routes still match the old Docusaurus paths and redirect. `vercel.json` repeats the same redirects for production. Each route file links the original source and the commit that removed it.

`/timeline` redirects to `/blog/overhaul`.

## Node

CI and Vercel use Node.js 26.x. `engines.node` stays `>=22`.

## Build

```bash
npm run build
```
