// The dbt Studio screenshots run on the platform's own in-memory dbt server (`FakeDbtServer`, the one its Playwright
// specs use), so they need the built web app but no backend, database, Git host or engine.
// PLATFORM is the `frontend/` folder of a platform checkout; the fixtures are read from it, never copied here.
import {registerHooks} from 'node:module';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

// Every fixture is dated around this moment. The browser clock, and `Date.now()` while the fixtures load, are set to it,
// so a day in a table and "3 minutes ago" beside it agree.
export const NOW = '2026-12-10T10:00:00Z';
export const WS = 'acme';
export const PROJECT = 'p1';

let loaded;
/** The fixture modules: {FakeDbtServer, …}. */
export async function fixtures() {
  if (loaded) return loaded;
  const root = process.env.PLATFORM;
  if (!root) throw new Error('set PLATFORM to the frontend/ folder of a platform checkout');
  // Node strips the types but does not add the `.ts` the imports leave out.
  registerHooks({
    resolve(spec, ctx, next) {
      if (spec.startsWith('.') && ctx.parentURL?.endsWith('.ts')) {
        const url = new URL(`${spec}.ts`, ctx.parentURL);
        if (existsSync(fileURLToPath(url))) return {url: url.href, shortCircuit: true};
      }
      return next(spec, ctx);
    },
  });
  const load = (f) => import(pathToFileURL(join(root, 'src/components/dbt/__tests__', `${f}.ts`)).href);
  const real = Date.now;
  Date.now = () => Date.parse(NOW);
  try {
    loaded = {};
    for (const f of ['fakeDbtServer', 'fakeWorkspaceRuns', 'fakePipelineRuns', 'fakeBackfills', 'fakeObservability', 'fakeCatalog']) Object.assign(loaded, await load(f));
  } finally { Date.now = real; }
  if (loaded.WS !== WS || loaded.PROJECT !== PROJECT) throw new Error(`the fixtures use ${loaded.WS}/${loaded.PROJECT}, the shots ${WS}/${PROJECT}`);
  return loaded;
}

// The help under a SQL step's statement is older in the fixtures than on the server (crates/egret-dbt/src/pipeline_spec.rs).
const SQL_HELP = 'One statement. A template such as `{{ params.x }}` or `{{ ds }}` stands where one value goes (not in a string, a quoted name, a comment or a table/column name) and is sent as a prepared-statement parameter, never pasted into the text; `secret()` and unknown names such as `{{ vars.x }}` are refused. It should be idempotent: a retry runs it again. Cancelling the run does not stop the statement on the engine. No rows are kept.';
const REPLACE = [['One statement, written as it runs: `{{ }}` is refused, nothing is substituted into it. It should be idempotent: a retry runs it again. Cancelling the run does not stop the statement on the engine. No rows are kept.', SQL_HELP]];
const clean = (text) => REPLACE.reduce((t, [from, to]) => t.replaceAll(from, to), text);

/**
 * Answers every `/api/` call of `page` from `server`. `extra(path, method, url)` may answer first with {status, body}.
 * `now` is the browser clock, `platform` the platform permissions of the signed-in user.
 */
export async function serve(page, server, {now = NOW, platform = [], features = ['dbt', 'sql_lab', 'alerts'], extra} = {}) {
  await page.clock.install({time: new Date(now)});
  await page.route((u) => u.pathname.startsWith('/api/'), async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const path = url.pathname;
    const json = (body, status = 200) => route.fulfill({status, contentType: 'application/json', body: clean(JSON.stringify(body))});
    const own = extra?.(path, req.method(), url, server);
    if (own) return json(own.body, own.status);
    if (path === '/api/auth/me') return json({user_id: 'u1', email: 'alice@example.com', platform_roles: [], permissions: platform});
    if (path === '/api/auth/config') return json({local_login: true, oidc: false});
    if (path === '/api/me/workspaces') return json([{id: 'w1', slug: WS, name: 'Acme', status: 'active', created_at: '2026-01-01T00:00:00Z', features, permissions: [...new Set([...server.permissions, 'dbt:plan:read'])]}]);
    // The server has the Designs API and the fixtures do not: without an answer the app shows Designs as "Soon".
    if (req.method() === 'GET' && path.endsWith('/dbt/designs')) return json({items: [], next_cursor: null, counts: {draft: 0, in_review: 0, approved: 0, rejected: 0, needs_my_decision: 0}});
    // The planning API answers an empty first page so the Plan menu shows its items (the fixtures do not seed issues).
    if (req.method() === 'GET' && path.endsWith('/dbt/plan/issues')) return json({items: [], open: 0, closed: 0, next_cursor: null});
    if (path === `/api/ws/${WS}/databases`) return json(server.connections);
    if (path.startsWith(`/api/ws/${WS}/dbt/`) || path === `/api/ws/${WS}/alerts` || path === '/api/control-plane/secrets' || path === '/api/control-plane/storage') {
      const raw = req.postData();
      const r = server.handle(req.method(), path + url.search, raw ? JSON.parse(raw) : undefined);
      if (r.text !== undefined) return route.fulfill({status: r.status, contentType: path.endsWith('/log') ? 'text/plain' : 'text/event-stream', body: r.text});
      return r.body === undefined ? route.fulfill({status: r.status}) : json(r.body, r.status);
    }
    return json({error: 'not mocked'}, 404);
  });
}
