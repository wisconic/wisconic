# wisconic

The GitHub profile README stays at the repository root. The personal site lives in `website/`.

Repository guidance lives here and in `.agents/`. Read `.agents/skills/wisconic-site/SKILL.md` before changing the site. `.cursor/skills` is a symlink to `.agents/skills`.

GitHub Actions workflow work uses `.agents/skills/github-actions-hardening`, `.agents/skills/github-actions-runtime-upgrade-conventions`, and `.agents/skills/github-actions-efficiency`. Playwright test work can also load `.agents/skills/playwright-cli`. shadcn/ui work uses `.agents/skills/shadcn`.

TanStack Intent guidance for the app is in `website/AGENTS.md`. Run Intent commands from `website/`.

Old Docusaurus URLs redirect from the pathless `website/src/routes/_deprecated/` layout and from `website/vercel.json`. The `_deprecated` folder name is not part of the public path. Each route file links the original source.
