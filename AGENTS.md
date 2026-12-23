# wisconic

The GitHub profile README stays at the repository root. The personal site lives in `website/`.

Repository guidance lives here and in `.agents/`. Read `.agents/skills/wisconic-site/SKILL.md` before changing the site. `.cursor/skills` is a symlink to `.agents/skills`.

GitHub Actions workflow work uses `.agents/skills/github-actions-hardening`, `.agents/skills/github-actions-runtime-upgrade-conventions`, and `.agents/skills/github-actions-efficiency`. Playwright test work can also load `.agents/skills/playwright-cli`. shadcn/ui work uses `.agents/skills/shadcn`.

TanStack Intent guidance for the app is in `website/AGENTS.md`. Run Intent commands from `website/`.

Old Docusaurus URLs redirect from the pathless `website/src/routes/_deprecated/` layout and from `website/vercel.json`. The `_deprecated` folder name is not part of the public path. Each route file links the original source.

## Standards

The site toolchain is Vite+ in `website/`. Run every install, check, and test from that directory.

- Format and lint: `npm run check` (`vp check`). Style follows Vite+/Oxfmt defaults, with `semi: true` in `website/vite.config.ts`.
- Unit tests: `npm run test:unit`. Files: `src/**/*.test.ts`. Import from `vite-plus/test`.
- Component tests: `npm run test:browser`. Files: `src/**/*.browser.test.tsx`. Browser Mode uses Playwright Chromium.
- Keep test fixtures generic. Do not copy current post titles, slugs, or page copy into unit or component tests.
- End-to-end tests: `npm run test:e2e`. Playwright against the preview server, or `PREVIEW_URL` for a deploy.
- Build: `npm run build`. Typecheck also runs inside `npm run check`; `npm run typecheck` remains available.

CI runs build, check, Vitest, and Playwright on Node 26. Do not skip those gates.
