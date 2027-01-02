// Screenshots for the dbt Studio pages about runs, environments and jobs, releases, change requests and CI (area: dbt-studio).
// Same in-memory server and helpers as dbt-studio.mjs; the comment there says how to run them.
import {PROJECT, WS} from '../dbt-mock.mjs';
import {mergeGate} from '../dbt-gate.mjs';
import {DEPLOY, ENVS, OBS, POLICY, WIDTH, around, both, observed, prod, release, runs, seen, shot, steps, testid} from './dbt-studio.mjs';

/** Answers that take the place of the fixture's, tried in order. */
export const first = (...fns) => (...a) => { for (const f of fns) { const r = f(...a); if (r) return r; } return undefined; };
export const text = (t) => async (page) => page.getByText(t).first().waitFor();
export const button = (name) => async (page) => page.getByRole('button', {name}).first().click();
/** `crop` for the part of a page between the top of one element and the bottom of another, as wide as the page's content. */
export const slice = (from, to) => ({pad: 0, crop: async (page) => {
  const m = await page.locator('main').boundingBox(), a = await from(page).boundingBox(), b = await to(page).boundingBox();
  const right = Math.min(m.x + m.width - 16, Math.max(a.x + a.width, b.x + b.width) + 16), x = Math.max(m.x + 8, Math.min(a.x, b.x) - 16);
  return {x, y: a.y - 16, width: right - x, height: b.y + b.height - a.y + 32};
}, within: 'main'});

// ---------------------------------------------------------------- the Runs tab and a run of a job
const NIGHTLY = {id: 'job1', project_id: PROJECT, environment_id: 'env1', name: 'nightly', enabled: true, steps: ['build', 'test'], generate_docs: true, defer_to: null, timeout_s: 3600, schedule: {cron: '0 6 * * *', timezone: 'UTC'}, api_trigger: false, on_overlap: 'skip', notifications: {}, last_run: null, next_run_at: '2026-12-11T06:00:00Z', created_at: '2026-12-01T00:00:00Z', updated_at: '2026-12-01T00:00:00Z'};
const step = (index, command, status) => ({index, command, status, invocation_id: null});
const jobRun = (id, o) => ({id, job_id: 'job1', environment_id: 'env1', status: 'success', git_sha: release(1).sha, release_id: 'rel1', triggered_by: {kind: 'schedule', user: null}, error: null, overlap_skipped: false, steps: [step(0, 'dbt build', 'success'), step(1, 'dbt test', 'success')], artifacts: [], ...o});
const FILES = [{name: 'manifest.json', size: 48213}, {name: 'catalog.json', size: 9120}, {name: 'run_results.json', size: 6144}];
const RESULTS = {elapsed_time: 4.2, results: [
  {unique_id: 'model.shop.orders', status: 'success', execution_time: 1.5, message: 'OK', adapter_response: {rows_affected: 120450}},
  {unique_id: 'test.shop.not_null_orders_id', status: 'fail', execution_time: 0.2, message: 'Got 3 results'},
  {unique_id: 'model.shop.customers', status: 'skipped', execution_time: 0, message: 'Skipped'},
]};
const col = (name, description) => ({name, description});
const doc = (name, description, columns, depends) => ({unique_id: `model.shop.${name}`, name, resource_type: 'model', package_name: 'shop', description, original_file_path: `models/marts/${name}.sql`, schema: 'marts', config: {materialized: 'table'}, tags: ['daily'], depends_on: {nodes: depends}, columns});
const MANIFEST = {
  nodes: {
    'model.shop.orders': doc('orders', 'One row per order', {id: col('id', 'Order id'), customer_id: col('customer_id', 'The customer who placed it'), amount: col('amount', 'Order total')}, ['source.shop.raw.orders']),
    'model.shop.customers': doc('customers', 'One row per customer', {id: col('id', 'Customer id')}, ['source.shop.raw.customers']),
  },
  sources: {'source.shop.raw.orders': {unique_id: 'source.shop.raw.orders', name: 'orders', source_name: 'raw', resource_type: 'source', description: 'Orders as the shop writes them', columns: {}}},
  macros: {},
};
const CATALOG = {nodes: {'model.shop.orders': {columns: {id: {type: 'BIGINT', index: 1}, customer_id: {type: 'BIGINT', index: 2}, amount: {type: 'DECIMAL(18,2)', index: 3}}}, 'model.shop.customers': {columns: {id: {type: 'BIGINT', index: 1}}}}, sources: {}};
const DOCS_SITE = '<!doctype html><html><body style="font-family:system-ui;margin:0"><div style="background:#00796b;color:#fff;padding:12px 16px;font-weight:600">dbt Docs · shop</div><div style="display:flex"><div style="width:220px;border-right:1px solid #ddd;padding:12px;font-size:14px"><b>Project</b><ul><li>staging</li><li>marts<ul><li>orders</li><li>customers</li></ul></li></ul></div><div style="padding:16px 24px;font-size:14px"><h2>orders</h2><p>One row per order.</p></div></div></body></html>';
const jobs = (f) => {
  const s = new f.FakeDbtServer({permissions: ['dbt:read', 'dbt:environment:read', 'dbt:job:read', 'dbt:job:run', 'dbt:run:read', 'dbt:release:read']});
  s.releases.push(release(1));
  s.environments.push(prod({run_as: {principal: 'svc_dbt_acme_prod'}, job_count: 1}));
  s.jobs.push(NIGHTLY);
  s.runs.push(
    jobRun('5d20c7e1', {status: 'running', triggered_by: {kind: 'user', user: 'u1'}, queued_at: '2026-12-10T09:56:00Z', started_at: '2026-12-10T09:56:05Z', finished_at: null, steps: [step(0, 'dbt build', 'running'), step(1, 'dbt test', 'queued')]}),
    jobRun('b81f3a96', {status: 'error', queued_at: '2026-12-10T08:00:00Z', started_at: '2026-12-10T08:00:05Z', finished_at: '2026-12-10T08:03:10Z', steps: [step(0, 'dbt build', 'error'), step(1, 'dbt test', 'cancelled')], artifacts: [FILES[2]]}),
    jobRun('07ce94d2', {queued_at: '2026-12-09T08:00:00Z', started_at: '2026-12-09T08:00:05Z', finished_at: '2026-12-09T08:02:00Z', artifacts: [...FILES, {name: 'index.html', size: 1482000}]}),
  );
  s.runLogs.set('b81f3a96/0', ['Running with dbt=1.9.4', '1 of 3 OK created sql table model marts.orders', '2 of 3 FAIL 3 not_null_orders_id', '3 of 3 SKIP relation marts.customers', 'Done. PASS=1 WARN=0 ERROR=1 SKIP=1 TOTAL=3']);
  s.artifactBodies = {'manifest.json': MANIFEST, 'catalog.json': CATALOG, 'run_results.json': RESULTS};
  return s;
};
const history = (f) => { const s = jobs(f); s.runs.shift(); s.runs.unshift(jobRun('c3a90b57', {triggered_by: {kind: 'user', user: 'u1'}, queued_at: '2026-12-10T08:52:00Z', started_at: '2026-12-10T08:52:04Z', finished_at: '2026-12-10T08:54:31Z', artifacts: FILES})); return s; };
const DARK768 = {theme: 'dark', width: WIDTH.narrow};
const RUNS_TAB = `${PROJECT}?tab=runs`;
const openRun = (what) => `${PROJECT}/runs/07ce94d2/${what}`;
const openDoc = steps(button(/^orders/), async (page) => page.getByRole('heading', {name: 'orders'}).waitFor());
const jobRuns = [
  ...both('runs', RUNS_TAB, jobs, text('5d20c7e1')),
  shot('run-history-light', RUNS_TAB, history, text('c3a90b57')),
  shot('run-history-dark', RUNS_TAB, history, text('c3a90b57'), DARK768),
  shot('run-dark', `${PROJECT}/runs/b81f3a96`, jobs, text(/FAIL 3 not_null_orders_id/), {theme: 'dark'}),
  shot('run-results-light', `${PROJECT}/runs/b81f3a96/results`, jobs, text(/Got 3 results/)),
  shot('run-results-dark', `${PROJECT}/runs/b81f3a96/results`, jobs, text(/Got 3 results/), DARK768),
  shot('run-docs-light', openRun('docs'), jobs, openDoc),
  shot('run-docs-dark', openRun('docs'), jobs, openDoc, DARK768),
  shot('docs-site-frame-light', openRun('docs'), jobs, async (page) => {
    await page.route('**/artifacts/index.html', (r) => r.fulfill({status: 200, contentType: 'text/html; charset=utf-8', body: DOCS_SITE}));
    await page.getByRole('button', {name: 'dbt docs site'}).click();
    await page.frameLocator('iframe[title="dbt docs site"]').getByText('dbt Docs · shop').waitFor();
  }, {height: 640, settle: 2500}),
];

// ---------------------------------------------------------------- runs of the whole workspace
const all = runs(['dbt:read', 'dbt:run:read', 'dbt:cr:read']);
const row = (id) => seen(`run-row-${id}`);
const workspaceRuns = [
  ...both('workspace-runs', 'runs', all, row('r-running')),
  ...both('workspace-runs-backfill', 'runs', all, steps(row('r-running'), button('Show partitions of daily_sales'), row('c2'), async (page) => page.getByRole('switch', {name: /Include CI/}).click(), row('ci1')), {height: 1300}),
  ...both('runs-waiting', 'runs?status=waiting', all, row('r-waiting')),
  shot('runs-rejected-light', 'runs', all, row('b-rej')),
  shot('workspace-runs-model', 'runs?model=fct_revenue&since=all', all, row('r-failed')),
];

// ---------------------------------------------------------------- environments and jobs
const STAGE = prod({id: 'env2', name: 'stage', deployment_type: 'staging', git_ref: 'release', target_schema: 'stage', run_as: {principal: 'svc_dbt_acme_stage'}, release_id: null, state: {run_id: 'c3a90b57', at: '2026-12-09T06:02:00Z'}});
const ENV_ADMIN = ['dbt:read', 'dbt:environment:read', 'dbt:environment:manage', 'dbt:environment:set_run_as', 'dbt:job:read', 'dbt:job:manage', 'dbt:job:run', 'dbt:run:read', 'dbt:release:read', 'dbt:policy:manage'];
const project = (permissions, tweak) => (f) => {
  const s = new f.FakeDbtServer({permissions});
  s.environments.push(prod({run_as: {principal: 'svc_dbt_acme_prod'}, env_vars: {REGION: 'eu'}, state: {run_id: '07ce94d2', at: '2026-12-10T06:02:00Z'}}), STAGE);
  s.releases.push(release(2), release(1, {running_in: [{environment_id: 'env1', name: 'prod'}]}));
  s.jobs.push(
    {...NIGHTLY, last_run: {id: '07ce94d2', status: 'success', queued_at: '2026-12-10T06:00:00Z', finished_at: '2026-12-10T06:02:00Z'}},
    {...NIGHTLY, id: 'job2', environment_id: 'env2', name: 'adhoc', enabled: false, steps: ['run', 'test'], generate_docs: false, timeout_s: 1800, schedule: null, api_trigger: true, on_overlap: 'queue', next_run_at: null},
  );
  tweak?.(s);
  return s;
};
const POLICY_WRITER = ['policy:read', 'policy:update'];
// The fixture names fixed days for the next runs; these follow the browser clock.
const schedule = (path, method) => (method === 'POST' && path.endsWith('/jobs/validate-schedule') ? {status: 200, body: {valid: true, error: null, next_fire_times: [11, 12, 13, 14, 15].map((d) => `2026-12-${d}T06:00:00Z`)}} : undefined);
const JOBS = {serve: {extra: schedule}};
const SA = 'svc_dbt_acme_prod';
const people = (path, method, url) => {
  const cp = path.replace('/api/control-plane', '');
  if (cp === '/perm/people') return {status: 200, body: {items: [{kind: 'user', key: 'u-sa', label: SA, detail: 'service account', username: SA, serviceAccount: true}], total: 1}};
  if (cp === '/perm/people/users/u-sa') return {status: 200, body: {id: 'u-sa', email: `${SA}@service.egret.local`, name: SA, username: SA, status: 'active', serviceAccount: true, groups: [], roles: [], workspaces: [], standsFor: [], clearances: []}};
  if (cp === '/governance/catalogs') return {status: 200, body: [{id: 'c1', name: 'analytics'}]};
  if (cp !== '/principals') return undefined;
  const q = (url.searchParams.get('q') ?? '').toLowerCase();
  const items = [{kind: 'user', name: 'ana@example.com', label: 'Ana Silva', username: 'ana'}];
  if (url.searchParams.get('include_service_accounts') === 'true') items.push({kind: 'user', name: `${SA}@service.egret.local`, label: SA, username: SA, service_account: true});
  return {status: 200, body: items.filter((r) => `${r.label} ${r.username}`.toLowerCase().includes(q))};
};
const GRANT = `/governance/people/users/by-name/${SA}?grant=build`;
const grants = {height: 1150, serve: {platform: POLICY_WRITER, extra: people}};
const built = async (page) => page.getByRole('dialog').getByRole('checkbox', {name: 'Build'}).and(page.locator('[data-state="checked"], :checked')).waitFor();
const newEnv = async (page) => {
  await page.getByRole('button', {name: 'Environment', exact: true}).click();
  const d = page.getByRole('dialog');
  await d.getByLabel('Name', {exact: true}).fill('stage');
  await d.getByLabel('Target catalog').fill('analytics');
  await d.getByLabel('Target schema').fill('stage');
  await d.getByRole('button', {name: 'Secret', exact: true}).click();
  await d.getByLabel('Secret variable 1 name').fill('WAREHOUSE_PASS');
  await d.getByRole('combobox', {name: 'Secret 1'}).click();
  await page.getByRole('option', {name: 'warehouse-password'}).click();
};
const FORM = {height: 1700};
const secrets = (s) => { s.environments.length = 0; s.jobs.length = 0; s.workspaceSecrets = ['warehouse-password']; };
const edit = (name) => steps(button(`Edit ${name}`), async (page) => page.getByRole('dialog').waitFor());
const environments = [
  ...both('environments', ENVS, project(ENV_ADMIN), async (page) => page.getByText('svc_dbt_acme_prod').locator('visible=true').first().waitFor(), {width: WIDTH.wide, serve: {platform: POLICY_WRITER}}),
  shot('environment-secrets-light', ENVS, project([...ENV_ADMIN, 'secret:use'], secrets), newEnv, {...FORM, serve: {platform: ['secret:read']}}),
  shot('environment-secret-not-found-light', ENVS, project([...ENV_ADMIN, 'secret:use'], secrets), async (page) => {
    await newEnv(page);
    // Somebody deletes the secret before the form is saved.
    await page.route('**/environments', (r) => (r.request().method() === 'POST' ? r.fulfill({status: 422, contentType: 'application/json', body: JSON.stringify({error: 'a workspace secret named in secret_env does not exist', code: 'secret_not_found', details: {variables: ['WAREHOUSE_PASS']}})}) : r.fallback()));
    await page.getByRole('dialog').getByRole('button', {name: 'Create'}).click();
    await page.getByText(/There is no secret called/).waitFor();
  }, {...FORM, serve: {platform: ['secret:read']}}),
  ...both('environment-grant-link', ENVS, project(ENV_ADMIN, (s) => { s.environments.pop(); }), async (page) => page.getByRole('link', {name: `Grant access to ${SA}`}).waitFor(), {serve: {platform: POLICY_WRITER}}),
  ...both('grant-build', GRANT, project(ENV_ADMIN), built, grants),
  ...both('picker-service-account', GRANT, project(ENV_ADMIN), steps(built, async (page) => {
    await page.getByRole('dialog').getByRole('combobox', {name: 'Include user search'}).fill('svc_dbt');
    await page.getByRole('option', {name: new RegExp(SA)}).waitFor();
  }), {...grants, settle: 1200}),
  shot('environment-form-light', ENVS, project([...ENV_ADMIN, 'secret:use']), edit('prod'), FORM),
  ...both('jobs', `${PROJECT}?tab=jobs`, project(ENV_ADMIN), text('nightly'), JOBS),
  shot('jobs-390', `${PROJECT}?tab=jobs`, project(ENV_ADMIN), text('nightly'), {width: 390, height: 844, crop: 'page', ...JOBS}),
  shot('job-form-light', `${PROJECT}?tab=jobs`, project(ENV_ADMIN), steps(edit('nightly'), text('Next runs:')), {...FORM, ...JOBS}),
  shot('job-notifications-light', `${PROJECT}?tab=jobs`, project(ENV_ADMIN), steps(edit('nightly'), text('Next runs:'), async (page) => {
    await page.getByLabel('When a run fails').fill('ana@example.com');
    await page.getByLabel('When a run succeeds').scrollIntoViewIfNeeded();
  }), {...FORM, ...JOBS}),
];

// ---------------------------------------------------------------- releases and deployments
const BOB = {id: 'u-bob', display_name: 'Bob Stone'}, ALICE = {id: 'u1', display_name: 'Alice Moreau'};
const APPROVAL = {...POLICY, required_approvals: 1};
const hist = (id, env, from, to, status, by, at, o) => ({id, environment_id: env, release_id: to, from_release_id: from, kind: 'promote', status, note: null, required_approvals: env === 'env1' ? 1 : 0, requested_by: by, updated_at: at, ...o});
const pending = {id: 'dep9', environment_id: 'env1', release_id: 'rel3', from_release_id: 'rel2', kind: 'promote', status: 'pending_approval', note: 'Adds orders mart', required_approvals: 1, requested_by: BOB, updated_at: '2026-12-10T09:48:00Z', timeline: {requested_at: '2026-12-10T09:48:00Z', requested_by: BOB.id, approvals: []}};
export const active = {...pending, status: 'active', updated_at: '2026-12-10T09:56:00Z', timeline: {requested_at: '2026-12-10T09:48:00Z', requested_by: BOB.id, approvals: [{user: ALICE.id, display_name: ALICE.display_name, decision: 'approve', at: '2026-12-10T09:55:00Z'}], started_at: '2026-12-10T09:55:10Z', finished_at: '2026-12-10T09:56:00Z'}};
/** Three environments and three releases. `dep` is the newest deployment to prod, waiting or active; without one prod still runs r2. */
export const releases = (dep, permissions = [...DEPLOY, 'dbt:release:create']) => (f) => {
  const s = new f.FakeDbtServer({permissions});
  const now = dep === active ? 'rel3' : 'rel2';
  s.environments.push(
    prod({id: 'env-dev', name: 'dev', deployment_type: 'staging', target_schema: 'dev', release_id: 'rel3', promotion_policy: {...POLICY, mode: 'auto'}}),
    prod({release_id: now, promotion_policy: APPROVAL}),
    prod({id: 'env-stg', name: 'staging', deployment_type: 'staging', target_schema: 'staging', release_id: 'rel3', promotion_policy: {...POLICY, mode: 'auto', source_env: 'env-dev'}}),
  );
  const at = (id, name) => ({environment_id: id, name});
  s.releases.push(
    {...release(1), id: 'rel3', number: 3, label: 'r3', sha: 'c70d5be24f19a8360b7de5c2918f4a6d03e2b75c', created_at: '2026-12-10T08:20:00Z', running_in: [at('env-dev', 'dev'), at('env-stg', 'staging'), ...(now === 'rel3' ? [at('env1', 'prod')] : [])]},
    release(2, {running_in: now === 'rel2' ? [at('env1', 'prod')] : []}),
    release(1, {source: 'manual', created_by: ALICE.id}),
  );
  s.deployments.push(
    ...(dep ? [dep] : []),
    hist('dep8', 'env-stg', 'rel2', 'rel3', 'active', null, '2026-12-10T08:24:00Z'),
    hist('dep7', 'env-dev', 'rel2', 'rel3', 'active', null, '2026-12-10T08:21:00Z'),
    hist('dep6', 'env1', 'rel1', 'rel2', dep === active ? 'superseded' : 'active', ALICE, '2026-12-08T10:15:00Z'),
    hist('dep5', 'env1', 'rel1', 'rel2', 'rejected', BOB, '2026-12-08T09:30:00Z'),
  );
  if (dep === pending) s.inbox.push({kind: 'deployment_approval', title: 'Deploy r3 to prod', status: 'pending_approval', waiting_on: '0/1 approvals', updated_at: pending.updated_at, href: `/pipelines/${WS}/deploy/${PROJECT}/deployments/dep9`});
  return s;
};
export const dialog = async (page) => page.getByRole('dialog').waitFor();
const HOME = ['dbt:read', 'dbt:design:read', 'dbt:cr:read', 'dbt:release:read', 'dbt:deploy'];
const ISSUES_LINKS = 'section[aria-labelledby="dep-issues"] a';
const releasesPage = [
  ...both('create-release', 'deploy', releases(active), steps(button('Create release'), dialog)),
  ...both('deploy-page', 'deploy', releases(active), text('Rejected')),
  ...both('deploy-release-dialog', 'deploy', releases(active), steps(button(/Deploy release/), dialog)),
  ...both('deployment-pending', `deploy/${PROJECT}/deployments/dep9`, issuesOf(pending), async (page) => { await page.getByRole('button', {name: 'Approve'}).waitFor(); await page.locator(ISSUES_LINKS).first().waitFor(); }),
  ...both('deployment-active', `deploy/${PROJECT}/deployments/dep9`, issuesOf(active), async (page) => { await page.getByText('Finished').first().waitFor(); await page.locator(ISSUES_LINKS).first().waitFor(); }),
  ...both('deploy-home', 'home', releases(pending, HOME), text('Deploy r3 to prod')),
  // The words and the order of the server's inbox (crates/egret-dbt/src/freshness.rs, change_inbox.rs).
  shot('home-freshness-late', 'home', observed((s) => { s.inbox = [
    {kind: 'freshness_late', title: 'raw.orders is late in prod', status: 'error', waiting_on: null, updated_at: '2026-12-10T07:50:00Z', href: `/pipelines/${WS}/health`},
    {kind: 'change_request', title: '#12 Add orders_daily model: approved', status: 'approved', waiting_on: null, updated_at: '2026-12-09T15:10:00Z', href: `/pipelines/${WS}/changes/${PROJECT}/12`},
    {kind: 'change_request', title: '#11 Rename customer_id to account_id: changes requested', status: 'changes_requested', waiting_on: null, updated_at: '2026-12-09T11:30:00Z', href: `/pipelines/${WS}/changes/${PROJECT}/11`},
  ]; }), text('raw.orders is late in prod'), OBS),
];

// ---------------------------------------------------------------- the issues of a deployment
const issueRef = (number, title, closed) => ({number, key: `EG-${number}`, title, state: closed ? 'closed' : 'open', close_reason: closed ? 'completed' : null, status: closed ? 'done' : 'in_progress'});
/** `dep` with the issues it moves. */
function issuesOf(dep) { return (f) => {
  const s = releases(dep, [...DEPLOY, 'dbt:release:create', 'dbt:plan:read'])(f);
  s.deploymentIssues.dep9 = {status: 200, body: {state: 'ready', same_release: false, truncated: false,
    brings: [issueRef(7, 'Rename customer_id to account_id', true), issueRef(9, 'Daily rollup of orders', true), issueRef(14, 'Revenue by region in the orders mart', false)],
    takes_back: [issueRef(5, 'Round amounts to two decimals', false)]}};
  return s;
}; }
const ISSUES_SECTION = 'section[aria-labelledby="dep-issues"]';
const deploymentIssues = both('deployment-issues', `deploy/${PROJECT}/deployments/dep9`, issuesOf(active), async (page) => page.locator(ISSUES_SECTION).getByRole('link').first().waitFor(), {width: WIDTH.narrow, ...slice((p) => p.locator(ISSUES_SECTION), (p) => p.locator(ISSUES_SECTION))});

// ---------------------------------------------------------------- promotion policy
const policyOf = (name) => steps(button(`Edit promotion policy of ${name}`), dialog);
const promotion = [
  ...both('policy-manual', ENVS, releases(active, [...DEPLOY, 'dbt:environment:manage']), policyOf('prod')),
  ...both('policy-auto', ENVS, releases(active, [...DEPLOY, 'dbt:environment:manage']), policyOf('staging')),
];

// ---------------------------------------------------------------- change requests, CI, plan, preview, Git connection
const CR = ['dbt:read', 'dbt:manage', 'dbt:develop', 'dbt:cr:read', 'dbt:cr:create', 'dbt:ci:run', 'dbt:ci:preview'];
// What the server writes about each check (crates/egret-dbt/src/ci.rs); the fixture has its own words.
const SAID = {
  12: {parse: '42 nodes', lint: '0 errors, 0 warnings', impact: '3 to rebuild, 1 breaking', 'slim-build': 'dbt build passed', tests: 'dbt tests passed'},
  11: {parse: '42 nodes', lint: '0 errors, 0 warnings', impact: '4 to rebuild, 0 breaking', 'slim-build': 'Database Error in model stg_orders (models/staging/stg_orders.sql): column "customer_id" does not exist', tests: 'the build did not pass'},
};
export const changes = (tweak, permissions = CR, o) => (f) => {
  const s = new f.FakeDbtServer({permissions, ...o});
  s.seedChangeRequests();
  for (const r of s.ciRuns) for (const c of r.checks) c.summary = SAID[r.change_request]?.[c.name] ?? c.summary;
  s.checkLogs.set('run11a/slim-build', '06:03:01  Running with dbt=1.9.4\n06:03:04  1 of 3 START sql view model ci_cr11.stg_orders\n06:03:05  1 of 3 ERROR creating sql view model ci_cr11.stg_orders\n06:03:05  Database Error in model stg_orders (models/staging/stg_orders.sql)\n06:03:05    column "customer_id" does not exist\n');
  tweak?.(s);
  return s;
};
/** Shortly after the last CI run of the fixtures. The gate says what the server says (scripts/dbt-gate.mjs). */
export const AT = {serve: {now: '2026-12-08T08:00:00Z', extra: mergeGate()}};
const LOG = {height: 1800, ...AT, ...slice((p) => p.getByRole('tablist').first(), (p) => p.locator('section[aria-labelledby="cr-checks"]'))};
const openLog = steps(async (page) => testid(page, 'ci-check-slim-build').getByRole('button', {name: /Slim build/}).click(), async (page) => page.getByRole('textbox', {name: 'Slim build log'}).waitFor());
const threeWays = (id, path, seed, act, o) => [...both(id, path, seed, act, o), shot(`${id}-narrow`, path, seed, act, {...o, width: WIDTH.narrow})];
const cr = (n, tab) => `changes/${PROJECT}/${n}?tab=${tab}`;
const diff = (mode, o) => changes((s) => {
  s.seedDataDiff(mode);
  const c = s.ciRuns.find((r) => r.change_request === 12).checks.find((k) => k.name === 'data-diff');
  c.summary = c.summary.replace('models ', '');
}, CR, o);
const DIFF = {height: 2200, ...AT, within: 'main', padTop: 6, ...around('[data-testid="data-diff"]')};
const openDiff = async (page) => {
  if (!await testid(page, 'data-diff-model-stg_orders').isVisible()) await testid(page, 'ci-check-data-diff').getByRole('button', {name: /Data diff/}).click();
  await testid(page, 'data-diff-model-stg_orders').waitFor();
};
const CI = {environment_id: 'env-ci', defer_environment_id: null, no_baseline: 'skip', vars: {row_limit: 1000}, max_concurrent: 2, stale_days: 14};
const CI_MANAGER = ['dbt:read', 'dbt:cr:read', 'dbt:cr:create', 'dbt:ci:run', 'dbt:policy:manage', 'dbt:environment:read'];
const ci = (settings) => changes((s) => {
  s.environments.push(prod(), prod({id: 'env-ci', name: 'ci', deployment_type: 'staging', target_schema: 'ci', release_id: null}));
  s.ciSettings = {...CI, ...settings};
  if (s.ciSettings.environment_id) return;
  // A project whose CI was never set up has no run either.
  s.ciRuns.length = 0;
  s.changeRequests.find((c) => c.number === 11).ci = {state: 'none', run_id: null, head_sha: null, finished_at: null};
}, CI_MANAGER);
const planTab = {height: 1900, ...AT, ...slice((p) => p.getByRole('tablist').first(), (p) => p.getByRole('tabpanel'))};
const firstRows = steps(button('Show first rows'), async (page) => page.getByText('10432.50').waitFor());
// The list with what a row can carry: review states and linked issue keys.
const changeList = changes((s) => {
  s.permissions = [...s.permissions, 'dbt:plan:read'];
  const pr = (n) => s.changeRequests.find((c) => c.number === n);
  Object.assign(pr(12), {review: 'approved', issues: [{number: 9, key: 'EG-9', title: 'Daily rollup of orders'}]});
  Object.assign(pr(11), {review: 'required', issues: [{number: 7, key: 'EG-7', title: 'Rename customer_id'}]});
});
// The pull request page: a review and two comments on the timeline of #12, and the files of the change.
const talk = changes((s) => {
  s.seedReviewGate();
  s.permissions = [...s.permissions, 'dbt:review', 'dbt:merge', 'dbt:design:read', 'dbt:plan:read'];
  const c = s.changeRequests.find((x) => x.number === 12);
  // The files of #12. The finance-data group owns the mart, so its approval is still missing: the
  // merge box, the Reviewers column and the file list all say the same.
  const file = (path, status, additions, deletions, kind, owners_hit = []) => ({path, status, previous_path: null, additions, deletions, kind, model: null, owners_hit, too_large: false});
  s.rg.files.set(12, [
    file('models/marts/orders_daily.sql', 'added', 12, 0, 'model', ['finance-data']),
    file('models/marts/orders_daily.yml', 'added', 14, 0, 'yaml', ['finance-data']),
    file('models/staging/stg_orders.sql', 'modified', 2, 1, 'model'),
  ]);
  s.rg.patches.set('models/marts/orders_daily.sql', [
    '@@ -0,0 +1,12 @@',
    '+{{ config(materialized="table") }}',
    '+',
    '+select',
    '+    order_day,',
    '+    count(*) as orders,',
    '+    sum(amount) as revenue',
    '+from {{ ref("stg_orders") }}',
    "+where status <> 'cancelled'",
    '+group by order_day',
  ].join('\n'));
  const minh = {id: 'u2', display_name: 'Minh Pham'}, linh = {id: 'u1', display_name: 'Linh Tran'};
  const comment = (id, actor, at, body_md) => s.addCrEvent(12, {id, kind: 'comment', actor, at, comment: {body_md, edited_at: null, deleted: false, can_edit: false, can_delete: false}});
  comment('cm1', minh, '2026-12-07T09:30:00Z', 'Does `stg_orders` still keep the cancelled orders? The rollup should skip them.');
  comment('cm2', linh, '2026-12-07T10:05:00Z', 'It does. The model filters on `status` now.');
  const review = {id: 'rv1', verdict: 'approve', state: 'active', counts_toward_gate: true, reviewer: {user: minh, host_login: null}, head_sha: c.head_sha, body: 'Looks right.', dismiss_reason: null, submitted_at: '2026-12-07T11:00:00Z'};
  s.rg.reviews.set(12, [review]);
  s.addCrEvent(12, {id: 'e-rv1', kind: 'review_submitted', actor: minh, at: review.submitted_at, review});
  // The server keeps the newest first; the entries above were added after the newer ones of the fixture.
  s.crEvents.get(12).sort((a, b) => b.at.localeCompare(a.at));
});
const PAGE_AT = {height: 1400, ...AT};
const TALK_GATE = {...AT.serve, extra: mergeGate({owner: 'finance-data'})};
const changeRequests = [
  shot('cr-conversation-light', cr(12, 'conversation'), talk, seen('cr-timeline'), {...PAGE_AT, height: 1900, serve: TALK_GATE}),
  shot('cr-files-changed-light', cr(12, 'files'), talk, steps(async (page) => page.locator('[data-testid^="file-"]').first().getByRole('button').first().click(), seen('patch')), {...PAGE_AT, serve: TALK_GATE}),
  shot('changes-list-light', 'changes', changeList, seen('cr-row-12'), {...AT, height: 420, width: 1100}),
  ...threeWays('ci-checks', cr(11, 'checks'), changes(), openLog, LOG),
  shot('data-diff-masked', cr(12, 'checks'), diff('masked'), seen('data-diff-model-customers_pii'), DIFF),
  shot('cr-data-diff-off', cr(12, 'checks'), changes(), seen('data-diff-off'), DIFF),
  shot('cr-data-diff-light', cr(12, 'checks'), diff('ok'), openDiff, DIFF),
  shot('cr-data-diff-narrow-dark', cr(12, 'checks'), diff('ok'), openDiff, {...DIFF, theme: 'dark', width: WIDTH.narrow}),
  ...both('starrocks-data-diff', cr(12, 'checks'), diff('rich', {engineKind: 'starrocks', connections: [{id: 'db1', name: 'StarRocks prod', engine: 'starrocks', delegated: true}]}), openDiff, DIFF),
  ...threeWays('ci-settings', `${PROJECT}?tab=ci`, ci(), seen('ci-settings'), {height: 1300}),
  shot('ci-not-configured', cr(11, 'checks'), ci({environment_id: null}), steps(async (page) => page.locator('section[aria-labelledby="cr-checks"]').getByRole('button', {name: 'Re-run checks'}).click(), seen('ci-not-configured')), LOG),
  ...threeWays('cr-plan', cr(12, 'plan'), changes(), seen('plan-added'), planTab),
  shot('cr-plan-data-diff', cr(12, 'plan'), diff('rich'), seen('plan-data-diff'), planTab),
  ...threeWays('preview-rows', cr(12, 'preview'), changes(), firstRows, planTab),
  shot('preview-error-narrow', cr(12, 'preview'), changes((s) => { s.previewFailure = {status: 409, code: 'preview_failed', message: 'engine down'}; }), steps(button('Show first rows'), seen('preview-error')), {...planTab, width: WIDTH.narrow}),
  ...threeWays('git-connection', `${PROJECT}?tab=git`, changes(), seen('git-connection'), {...AT}),
];

export const shots = [...jobRuns, ...workspaceRuns, ...environments, ...releasesPage, ...deploymentIssues, ...promotion, ...changeRequests];
