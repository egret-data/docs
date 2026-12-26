# Egret documentation

Source of [egret-data.github.io/docs](https://egret-data.github.io/docs/): one site with two sections,
**Platform** ([`platform/`](platform)) and **Engine** ([`engine/`](engine)). Built with
[Docusaurus](https://docusaurus.io/); English is canonical, Vietnamese is a reference translation.

```bash
npm ci
npm start        # live preview at http://localhost:3000/docs/
npm run build    # production build; fails on broken links
```

## Layout

| Path | Content |
|---|---|
| `platform/` | Platform docs, organised by purpose: introduction, quick start, deployment, guides, administration, reference, FAQ, known issues |
| `engine/` | Engine docs |
| `i18n/vi/` | Vietnamese translations (`npm run write-translations -- --locale vi`) |

## Contributing

User-visible changes in [egret-data/platform](https://github.com/egret-data/platform) or
[egret-data/engine](https://github.com/egret-data/engine) must ship with a docs PR here. UI changes
include refreshed screenshots. Use [Conventional Commits](https://www.conventionalcommits.org/).

## Screenshots

Screenshots are captured from a running, seeded demo instance only (never real emails, tokens or secrets)
with Playwright and the re-runnable script in this repository:

- `scripts/screenshots.mjs` logs in once and captures the entries in `scripts/shots/<area>.mjs`. Each
  file exports `shots`: an array of `{id, path, prepare?, settle?, fullPage?, clip?}` definitions, and
  its header comment says which seeded objects the area assumes.
- Run it with `BASE` set to the app URL (for the Docker demo stack,
  `BASE=http://egret.localtest.me:18080`): `BASE=... node scripts/screenshots.mjs [shot-id ...]`.
  Passing shot ids captures only those; with none it captures every entry. `STATE=<file>` reuses a
  saved Playwright storage state so repeated runs stay under the login rate limit. Output goes to
  `static/img/platform/<id>.png`; reference it as `/img/platform/<id>.png`.
- To add or change a screenshot, add or edit its entry in the matching `scripts/shots/<area>.mjs` file
  and re-run the script. Do not hand-edit images. The seed scripts each area needs are in `scripts/`
  (`scripts/seed-*.mjs`, `seed-*.sh`), and `scripts/shots/admin-demo-data.md` lists the order and demo
  data for the admin shots.
- Seed order on an empty demo stack: the stack's own `deploy/demo/seed.sh` and `seed-dbt.sh`, then `seed-admin.mjs`
  (and `seed-admin-engines.mjs` for the admin shots),
  `seed-charts-deep.mjs`, `seed-sql-datasets.mjs`, `seed-dashboards.mjs`, `seed-sql-charts-lists.mjs`, `seed-docs-states.mjs`,
  `TRAFFIC=1 seed-data-api.mjs`, `seed-alerts.mjs --run`, `seed-alert-history.sql`, `seed-apps.mjs` and `seed-get-started.mjs`.
  Some shots sign in as someone else: `STATE_VIEWER` (`viewer@egret.local`) and `STATE_READER` (`bao.tran@egret.local`).
- A few captures need a staged state and have their own script: `scripts/capture-*.mjs`.
- Viewport, cropping, file naming and alt-text rules are in [STYLE.md](STYLE.md#screenshots).

Install the Playwright browser once with `npx playwright install chromium` if it is not present.

Licensed under the [Apache License 2.0](LICENSE).
