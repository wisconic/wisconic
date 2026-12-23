# Change request: move the site into `website/`

- **ID:** CR-2026-12-22-website-root
- **Repository:** [wisconic/wisconic](https://github.com/wisconic/wisconic)
- **Requester:** Nic Lehman (`wisconic`)
- **Date opened:** 2026-12-22
- **Status:** Merged and cut over. Production is serving from `website/`.
- **Production URL:** https://wisconic-git.vercel.app
- **Vercel project:** `wisconic` (`prj_JEm1zDKbjJk18QrPi4DXfNCdak0t`) on team `nic-lehmans-projects`

## Purpose

Keep the GitHub profile `README.md` at the repository root, and move the TanStack Start site into `website/` so later monorepo or extra deploys do not have to share the profile root.

This change request covers the repository move, local verification, and the Vercel settings that must change after merge.

## Scope

In scope:

- Move the tracked site files from the repository root into `website/`
- Leave the root profile `README.md` unchanged
- Add `website/README.md` with local install, dev, and content paths
- After merge: set Vercel Root Directory to `website`, framework to TanStack Start, Node.js to 26.x, then redeploy and verify production

Out of scope:

- npm/pnpm workspaces, `apps/`, `packages/`, Turborepo
- Custom domain
- Rewriting `vercel.json` to `vercel.ts`
- Editing the profile README

## Pre-change baseline

Recorded 2026-12-22 / 2026-12-23 UTC before the Vercel cutover.

Repository on `main` at `d091bdd` (`Restore the GitHub profile README.`):

- Profile README at repository root
- TanStack Start app files at repository root
- Site markdown in `content/`
- `vercel.json` at repository root with `"framework": "tanstack-start"`

Vercel project `wisconic`:

- Root Directory: `.`
- Framework Preset: Docusaurus (v2+)
- Node.js Version: 18.x
- Build Command: `npm run build` or `docusaurus build`
- Production alias: https://wisconic-git.vercel.app
- Custom domains: none
- GitHub homepage: https://wisconic-git.vercel.app

Production check at baseline: `https://wisconic-git.vercel.app` returned HTTP 200 with title `wisconic`.

The live site currently deploys because `vercel.json` sets the TanStack Start framework on each deployment. The dashboard preset is still the old Docusaurus value.

Vercel currently supports Node.js 22.x, 24.x, and 26.x. Node.js 26.x is the default for new projects. Node.js 18.x is discontinued for new deployments. Existing production deployments keep serving.

## Implementation

Branch: `move-site-to-website`

Repository result:

```
README.md                 # profile README, unchanged
.gitignore
.vscode/settings.json
changes/2026-12-22-move-site-to-website.md
website/
  README.md
  package.json
  package-lock.json
  vercel.json
  vite.config.ts
  content-collections.ts
  tsconfig.json
  tsr.config.json
  content/
  public/
  src/
```

App config moved with the site and stays relative to `website/`. No route, content, or URL changes.

`npm install` in `website/` recorded `engines.node >= 22` in `website/package-lock.json`.

## Local verification

Performed from `website/` on Node 24.21.0:

1. `npm install` succeeded
2. `npm run build` succeeded
3. `npm run dev` served http://localhost:3000
4. Checked:
   - `/` home
   - `/about`
   - `/blog`
   - `/blog?tag=underconstruction`
   - `/blog/overhaul`
   - `/rss.xml` (`application/rss+xml`, channel title `wisconic`, item `Overhaul`)

## Preview deployment evidence

Pull request: https://github.com/wisconic/wisconic/pull/4

Vercel preview for commit `ca5a4ab` failed while project settings still use Node 18.x and Root Directory `.`:

- Deployment: `dpl_7nQs54ewYVjawQhhdRAKAsfw1XPq`
- URL: https://wisconic-nuxz9fm21-nic-lehmans-projects.vercel.app
- Log: `Found invalid or discontinued Node.js Version: "18.x". Please set Node.js Version to 26.x in your Project Settings to use Node.js 26.`

Production remained HTTP 200 at https://wisconic-git.vercel.app after that failed preview. Existing deployments continue to serve.

## Cutover evidence

Merge:

- Pull request #4 merged at 2026-12-23T05:37:43Z
- Merge commit: `561d51b9b1077fbbd6428ea70089401cb164781d`

The automatic production deploy of `561d51b` failed on Node 18.x before settings were updated:

- Deployment: https://wisconic-il24266cq-nic-lehmans-projects.vercel.app
- Production alias stayed on the previous Ready deployment and continued to return HTTP 200

Vercel project `wisconic` was then updated with CLI 69.8.0:

- Root Directory: `website`
- Framework Preset: TanStack Start
- Node.js Version: 26.x
- Source files outside Root Directory: excluded

The failed merge deploy was rebuilt and aliased:

- Deployment: https://wisconic-d4e66ze0f-nic-lehmans-projects.vercel.app
- Inspect: https://vercel.com/nic-lehmans-projects/wisconic/E7YxKuHrmNSUZvCJ9ZKcrVbod6eP
- Alias: https://wisconic-git.vercel.app
- Result: Ready in 16s

Production checks after cutover:

- `/`, `/about`, `/blog`, `/blog/overhaul`: HTTP 200
- `/rss.xml`: HTTP 200, `application/rss+xml`, item `Overhaul`
- `/docs/hello`: 308 to `/about`

## Cutover plan

Root Directory is a Vercel project setting. It applies to every branch, including `main`. Changing it before this move is on `main` would make the next production build look in `website/` while `main` still has the app at the repository root.

Do not change Root Directory while this pull request is open.

Order:

1. Review and merge this pull request to `main`.
2. Immediately update the existing Vercel project `wisconic`. Do not create a new project. Keep https://wisconic-git.vercel.app.

```bash
vercel project update wisconic --root-directory website --framework tanstack-start --node-version 26.x --scope nic-lehmans-projects
```

3. Confirm project settings:
   - Root Directory: `website`
   - Framework Preset: TanStack Start
   - Node.js Version: 26.x
   - Include source files outside the Root Directory: off

Node 26.x is the cutover target because Vercel rejected the current 18.x setting and 26.x is the current default. `website/package.json` already allows Node `>=22`, which Vercel maps to 26.x.

4. Redeploy production from `main`.
5. Verify:
   - https://wisconic-git.vercel.app
   - https://wisconic-git.vercel.app/about
   - https://wisconic-git.vercel.app/blog
   - https://wisconic-git.vercel.app/blog/overhaul
   - https://wisconic-git.vercel.app/rss.xml

Until step 2, preview deployments for this branch fail because the project still uses Node 18.x, and they would also fail after a Node-only update because Vercel still builds from `.`.

Do not push unrelated commits to `main` between the merge and the Vercel settings update. The last successful production deployment stays live until a new production deployment succeeds.

## Rollback

If the merged site is wrong but Vercel has not been updated:

- Revert the merge on `main`. Production remains on the previous successful deployment until the next build.

If Vercel has already been updated:

1. Revert the merge on `main`, or restore Root Directory to `.` only if `main` again has the app at the repository root.
2. Redeploy production.
3. Confirm https://wisconic-git.vercel.app.

## Timeline

| When | Event | Result |
| --- | --- | --- |
| 2026-12-22 | Change request opened | Profile README stays at root; site moves to `website/` |
| 2026-12-22 | Pre-change baseline recorded | Vercel Root Directory `.`, Docusaurus preset, Node 18.x; production HTTP 200 |
| 2026-12-22 | Site files moved into `website/` | Root `README.md` unchanged |
| 2026-12-22 | Local install, build, and route checks | Home, about, blog, post, tag filter, and RSS succeeded |
| 2026-12-22 | Pull request opened | https://github.com/wisconic/wisconic/pull/4 |
| 2026-12-22 | Preview deployment `dpl_7nQs54ewYVjawQhhdRAKAsfw1XPq` | Failed on discontinued Node 18.x; production stayed HTTP 200 |
| 2026-12-22 | Merge to `main` | PR #4 merged as `561d51b` |
| 2026-12-22 | Automatic production deploy of `561d51b` | Failed on Node 18.x; previous production stayed HTTP 200 |
| 2026-12-22 | Vercel project update | Root Directory `website`, TanStack Start, Node 26.x |
| 2026-12-22 | Production redeploy `wisconic-d4e66ze0f` | Ready; https://wisconic-git.vercel.app served `/`, `/about`, `/blog`, `/blog/overhaul`, `/rss.xml` |

## Approval

- Implementation: complete on `move-site-to-website`
- Review: merged by request
- Merge: complete, PR #4
- Production cutover: complete
