# Deploying Pump

Pump is a static site: HTML, CSS and plain scripts, no bundler, no build step. A commit
is the release. Two ways to publish it, pick one and keep it.

## 1. Cloudflare Pages, connected to the repo (no CI file)

Cloudflare dashboard → Workers & Pages → the `pump-app` project → Settings → Builds &
deployments → Connect to Git → `mahallahome/pump`.

- Framework preset: **None**
- Build command: *(empty)*
- Build output directory: `/`
- Production branch: `release/prod`

From then on every push to `release/prod` publishes, and every other branch gets its own preview
at `https://<branch>.pump-app.pages.dev`.

## 2. GitHub Actions (`.github/workflows/deploy.yml`, already in the repo)

Use this when the Pages project stays in "Direct Upload" mode. Two repository secrets:

| Secret | Where it comes from |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare → My Profile → API Tokens → Create Token → "Edit Cloudflare Workers" template, then add **Cloudflare Pages: Edit**. Scope it to the account and the `pump-app` project. |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → Workers & Pages → Account ID (right-hand column). |

The workflow checks out the commit, runs `node --check` on every script at the repo root,
copies the site into `dist/` (everything except `supabase/`, `push-server/`, `docs/`,
`.github/`), and runs `wrangler pages deploy dist --project-name=pump-app`.

- Push to `release/prod` → production deploy.
- Push to any other branch → preview deploy at `https://<branch>.pump-app.pages.dev`.

## Rolling back

Every deploy is a commit, so the rollback is the commit: `git revert <sha>` and push, or
re-run an older commit's workflow from the Actions tab. Cloudflare also keeps the last
deployments in the project's Deployments tab.

## Notes

- `version.json` drives the in-app "a new build exists" check (`v75-update.js`). Whoever
  cuts the release bumps `build` there together with the `?v=` parameters in `index.html`
  and the `CACHE` name in `sw.js`. The workflow does not touch any of them.
- `_headers` at the repo root is deployed with the site and applies Cloudflare Pages
  response headers.
- Nothing here runs a database migration. Supabase SQL lives in `supabase/migrations/`
  and is applied separately.
