// Screenshots for the dbt Studio pages about Studio itself, the project form, designs, the merge gate, environment access,
// StarRocks projects, dbt alerts and the Pipelines app (area: dbt-studio).
// Same in-memory server and helpers as dbt-studio.mjs; the comment there says how to run them.
import {PROJECT, WS} from '../dbt-mock.mjs';
import {deployGate, gateOf, mergeGate} from '../dbt-gate.mjs';
import {DEPLOY, ENVS, OBS, ORDERS, WIDTH, around, both, node, observed, prod, release, seen, shot, steps, testid} from './dbt-studio.mjs';
import {AT, active, button, changes, dialog, first, releases, slice, text} from './dbt-studio-delivery.mjs';

// ---------------------------------------------------------------- Studio
const STUDIO = `${PROJECT}/studio`;
const TRINO = [{id: 'db1', name: 'Trino prod', engine: 'trino', delegated: true}];
const studio = (o, tweak) => (f) => {
  const s = new f.FakeDbtServer({connections: TRINO, ...o});
  tweak?.(s);
  return s;
};
const SCREEN = {height: 860, pad: 0, within: 'main', ...around('[data-testid="dbt-studio"]')};
const editorOf = (page) => page.locator('.monaco-editor').first();
const lines = (page) => page.locator('.monaco-editor .view-lines').first();
const shows = async (locator, t) => locator.filter({hasText: t}).first().waitFor();
/** Opens a file from the tree, one folder after the other; the top level opens by itself a moment after the files arrive. */
const file = (...parts) => async (page) => {
  const tree = page.getByRole('tree', {name: 'Project files'});
  for (const [i, part] of parts.entries()) {
    const row = tree.getByRole('treeitem').filter({has: page.getByText(part, {exact: true})}).first();
    await row.waitFor();
    if (i < parts.length - 1) {
      await page.waitForTimeout(400);
      if (await row.getAttribute('aria-expanded') === 'true') continue;
    }
    await tree.getByText(part, {exact: true}).click();
  }
  await page.mouse.move(700, 400);
};
const orders = steps(file('models', 'marts', 'orders.sql'), async (page) => shows(lines(page), 'stg_customers'));
const clear = async (page) => {
  await editorOf(page).click();
  for (let i = 0; i < 20 && (await lines(page).innerText()).trim(); i++) {
    await page.keyboard.press('Control+a');
    await page.keyboard.press('Delete');
    await page.waitForTimeout(150);
  }
};
const type = (t) => async (page) => { await page.keyboard.insertText(t); await page.waitForTimeout(300); };
const press = (key, times = 1) => async (page) => { for (let i = 0; i < times; i++) await page.keyboard.press(key); };
const manifest = async (page) => { await editorOf(page).waitFor(); await page.waitForTimeout(1200); }; // the manifest index is read once the Studio is up
const empty = steps(file('models', 'staging', 'stg_customers.sql'), manifest, clear);
const suggests = (t) => async (page) => {
  const rows = page.locator('.suggest-widget .monaco-list-row').filter({hasText: t});
  for (let i = 0; i < 6 && !await rows.count(); i++) { await page.keyboard.press('Control+Space'); await page.waitForTimeout(700); }
  await rows.first().waitFor();
};
const tab = (name) => async (page) => page.getByRole('tab', {name}).click();
const save = steps(press('ControlOrMeta+s'), async (page) => page.getByLabel('Unsaved changes').waitFor({state: 'detached'}));

// A change on a branch of one's own, and a preview whose rows are what the model selects.
const BRANCH = {branch: 'feature/order-totals'};
const BASE_SQL = "{{ config(materialized='table') }}\n\nselect\n    o.id,\n    c.name,\n    o.amount\nfrom {{ ref('stg_orders') }} o\njoin {{ ref('stg_customers') }} c on c.id = o.customer_id\n";
const edited = (s) => {
  s.files.set('models/marts/orders.sql', BASE_SQL);
  s.committed.set('models/marts/orders.sql', BASE_SQL);
  s.files.set('models/marts/orders.sql', BASE_SQL.replace('    o.amount\n', '    o.amount,\n    o.ordered_on\n').replace("join {{ ref('stg_customers') }} c on c.id = o.customer_id\n", "join {{ ref('stg_customers') }} c\n    on c.id = o.customer_id\n"));
};
const NAMES = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Edsger Dijkstra', 'Barbara Liskov', 'Donald Knuth', 'Radia Perlman', 'Tim Berners-Lee', 'Margaret Hamilton'];
const ROWS = Array.from({length: 100}, (_, i) => [1001 + i, NAMES[(i * 7) % 10], (18.5 + (i * 37) % 240).toFixed(2), `2026-12-${String(1 + (i * 3) % 9).padStart(2, '0')}`]);
const rows = (path, method) => (method === 'POST' && path.endsWith('/session/preview') ? {status: 200, body: {
  columns: [{name: 'id', type: 'bigint'}, {name: 'name', type: 'varchar'}, {name: 'amount', type: 'decimal(18,2)'}, {name: 'ordered_on', type: 'date'}], rows: ROWS, row_count: 100, truncated: false, compiled_sql: 'select 1', elapsed_ms: 1840,
}} : undefined);
const previewed = steps(orders, button(/^Preview/), text('Katherine Johnson'));
const changed = steps(async (page) => testid(page, 'dbt-changes').getByText('orders.sql').click(), async (page) => page.locator('.monaco-diff-editor').first().waitFor());

// The commands of a session. The fixture works a command's end out from how often it was read; these ended earlier.
const ran = (id, argv, status, from, seconds, error = null) => ({
  id, kind: 'command', argv: ['dbt', ...argv], git_sha: '4be19c0', status, started_at: from, finished_at: new Date(Date.parse(from) + seconds * 1000).toISOString(), error, deferred_to: null,
  summary: {success: 3, error: 0, skipped: 0, warn: 0, pass: 0, fail: 0},
});
const commands = (list) => (path, method, url, s) => {
  const m = method === 'GET' && /\/session\/invocations(?:\/([^/]+)(\/logs)?)?$/.exec(path);
  if (!m) return undefined;
  if (!m[1]) return {status: 200, body: list};
  if (!m[2]) return {status: 200, body: {...list.find((i) => i.id === m[1]), results: []}};
  if (!s.invocations.some((i) => i.id === m[1])) s.invocations.push({...list.find((i) => i.id === m[1]), polls: 9});
  return undefined;
};
const HISTORY = [
  ran('inv5', ['build', '--select', 'orders+'], 'success', '2026-12-10T09:52:00Z', 18),
  ran('inv4', ['parse'], 'success', '2026-12-10T09:47:00Z', 8),
  ran('inv3', ['build', '--full-refresh'], 'cancelled', '2026-12-10T09:41:00Z', 6),
  ran('inv2', ['test', '--select', 'stg_orders'], 'success', '2026-12-10T09:30:00Z', 11),
  ran('inv1', ['seed'], 'success', '2026-12-10T09:20:00Z', 9),
];
const EXPIRED = [ran('inv1', ['run', '--select', 'orders_history'], 'error', '2026-12-10T08:55:00Z', 3602, 'stopped: the engine token expired')];
const failedBuild = (path, method, url, s) => {
  if (method !== 'GET' || !/\/session\/invocations(\/[^/]+)?$/.test(path)) return undefined;
  const r = s.handle(method, path + url.search);
  const real = (i) => (i.error ? {...i, argv: i.argv.filter((a) => a !== 'fail'), error: 'dbt exited with code 1'} : i);
  return {status: r.status, body: Array.isArray(r.body) ? r.body.map(real) : real(r.body)};
};
const withProd = (s) => s.environments.push(prod({state: {run_id: '07ce94d2', at: '2026-12-10T08:02:00Z'}}));
const DEFER = {permissions: ['dbt:read', 'dbt:manage', 'dbt:develop', 'dbt:environment:read']};
const deferMenu = async (page) => {
  await page.locator('button:enabled', {hasText: 'Defer to'}).click();
  await page.getByRole('menuitemradio', {name: 'prod (production)'}).waitFor();
};
const pushFails = {branch: 'feature/readme', pushError: "fatal: could not read Username for 'https://git.example.com': terminal prompts disabled"};
const push = steps(file('README.md'), async (page) => shows(lines(page), 'A sample dbt project.'), async (page) => editorOf(page).click(), press('Control+End'), type('Run `dbt build` first.'), save, async (page) => {
  await page.getByRole('region', {name: 'Git'}).getByRole('button', {name: 'Commit and sync'}).click();
  await page.getByLabel('Commit message').fill('Update the README');
  await page.getByRole('dialog').getByRole('button', {name: 'Commit and sync'}).click();
  await page.getByRole('link', {name: /attach a git credential/i}).waitFor();
});
const refused = (code, message) => (s) => { s.openFailure = {status: 422, code, message}; };
const noTls = (s) => {
  s.failAlways.set('GET /session', {status: 404, body: {error: 'no session', code: 'not_found'}});
  s.failAlways.set('POST /session', {status: 503, body: {error: 'tls handshake with the session failed', code: 'session_tls_failed'}});
};
const dirty = steps(empty, type('select id,  \nname from t'));
const studioShots = [
  shot('studio', STUDIO, studio(BRANCH, edited), previewed, {...SCREEN, serve: {extra: rows}}),
  shot('preview', STUDIO, studio(BRANCH, edited), previewed, {...SCREEN, serve: {extra: rows}}),
  shot('git-changes', STUDIO, studio(BRANCH, edited), steps(previewed, changed), {...SCREEN, width: 1440, serve: {extra: rows}}),
  shot('commands', STUDIO, studio(BRANCH, edited), steps(orders, tab(/Commands/), async (page) => page.getByText('build --select orders+').click(), text(/Done\. PASS=3/)), {...SCREEN, serve: {extra: commands(HISTORY)}}),
  shot('commands-token-expired', STUDIO, studio(BRANCH, edited), steps(orders, tab(/Commands/), text('stopped: the engine token expired')), {...SCREEN, serve: {extra: commands(EXPIRED)}}),
  shot('lineage', STUDIO, studio(BRANCH, edited), steps(orders, tab('Lineage'), async (page) => page.locator('.react-flow__node').first().waitFor()), {...SCREEN, settle: 1500}),
  shot('studio-390', STUDIO, studio(), seen('dbt-status-bar'), {width: 390, height: 844, crop: 'page', settle: 1500}),
  shot('build-dirs-shown-light', STUDIO, studio({extraFiles: {'target/manifest.json': '{}', 'logs/dbt.log': 'x'}}), steps(orders, button('Show target and logs'), text('manifest.json')), SCREEN),
  shot('build-upstream', STUDIO, studio({upstreamMissing: ['stg_orders']}), steps(orders, button(/^Preview/), seen('upstream-not-built')), SCREEN),
  shot('build-upstream-failed', STUDIO, studio({upstreamMissing: ['stg_orders'], upstreamBuildFails: true}), steps(orders, button(/^Preview/), button('Build upstream'), seen('upstream-failed')), {...SCREEN, height: 960, serve: {extra: failedBuild}}),
  shot('csv-preview', STUDIO, studio(), steps(file('seeds', 'countries.csv'), text('Singapore')), SCREEN),
  shot('markdown-preview', STUDIO, studio(), steps(file('README.md'), tab('Preview'), async (page) => testid(page, 'dbt-md-preview').getByRole('heading', {name: 'Shop'}).waitFor()), SCREEN),
  shot('autocomplete-ref', STUDIO, studio(), steps(empty, type("select * from {{ ref('stg_"), suggests('stg_orders')), SCREEN),
  shot('autocomplete-source', STUDIO, studio(), steps(empty, type("select * from {{ source('raw', '"), suggests('orders')), SCREEN),
  shot('autocomplete-macro', STUDIO, studio(), steps(empty, type('select {{ cents'), suggests('cents_to_dollars')), SCREEN),
  shot('autocomplete-columns', STUDIO, studio(), steps(empty, type("select order_tot from {{ ref('orders') }}"), press('Home'), press('Control+ArrowRight', 2), suggests('order_total')), SCREEN),
  shot('go-to-definition', STUDIO, studio(), steps(empty, type("select * from {{ source('raw', 'customers') }}"), press('ArrowLeft', 8), press('F12'), text(/has no file in this repository/)), {...SCREEN, settle: 900}),
  shot('format', STUDIO, studio(), steps(dirty, button(/^Format/), async (page) => shows(lines(page), 'SELECT id,')), {...SCREEN, settle: 900}),
  shot('lint-problems', STUDIO, studio(), steps(dirty, button(/^Lint$/), async (page) => page.getByRole('list', {name: 'Problems'}).getByRole('button').nth(2).waitFor()), SCREEN),
  ...both('defer-menu', STUDIO, studio(DEFER, withProd), deferMenu, SCREEN),
  shot('defer-on-dark-768', STUDIO, studio(DEFER, withProd), steps(deferMenu, async (page) => page.getByRole('menuitemradio', {name: 'prod (production)'}).click(), text('Defer to: prod')), {...SCREEN, theme: 'dark', width: WIDTH.narrow, height: 1000, settle: 6000}),
  ...both('push-failed', STUDIO, studio(pushFails), push),
  shot('session-failed-detail-light', STUDIO, studio({sessionStates: Array(100).fill('failed'), sessionError: "clone failed:\nfatal: repository 'https://git.example.com/acme/shop.git/' not found"}), seen('dbt-session-failed-detail')),
  // The two messages are the server's (crates/egret-dbt/src/error.rs).
  shot('session-default-branch-not-found', STUDIO, studio({}, refused('default_branch_not_found', "the project's default branch is not on the remote")), seen('dbt-session-failed')),
  shot('session-subdirectory-not-found', STUDIO, studio({}, refused('subdirectory_not_found', "the project subdirectory is not in the repository (subdirectory 'transform', branch 'main')")), seen('dbt-session-failed')),
  shot('session-default-branch-pending', STUDIO, studio({branch: 'develop'}, (s) => { s.warning = 'default_branch_pending: the default branch is now main but the working copy is on develop and models/marts/orders.sql, models/schema.yml would be lost or overwritten'; }), steps(seen('dbt-session-warning'), text('README.md')), SCREEN),
  ...both('reopen', STUDIO, studio({}, noTls), async (page) => page.getByRole('button', {name: 'Reopen session'}).waitFor()).map((s) => ({...s, id: s.id.endsWith('dark') ? 'dbt-studio/reopen-session-dark' : 'dbt-studio/reopen-session'})),
];

// ---------------------------------------------------------------- the project form
const SETTINGS = `${PROJECT}/settings`;
const FORM = {height: 1200};
const secretReader = {serve: {platform: ['secret:read']}};
const addSecret = steps(button('Add git secret'), async (page) => {
  const d = page.getByRole('dialog');
  await d.getByLabel('Name', {exact: true}).fill('gitlab-pat');
  await d.getByLabel('Username').fill('ci-bot');
  await d.getByLabel('Personal access token').fill('not-a-real-token');
});
const SR = [{id: 'db1', name: 'StarRocks prod', engine: 'starrocks', delegated: true}, {id: 'db2', name: 'Trino prod', engine: 'trino', delegated: true}];
const SR_PERMS = ['dbt:read', 'dbt:manage', 'dbt:develop', 'dbt:environment:read', 'dbt:cr:read', 'dbt:cr:create', 'dbt:ci:preview', 'dbt:policy:manage', 'dbt:release:read', 'dbt:job:read', 'dbt:run:read', 'secret:use'];
const starrocks = studio({connections: SR, engineKind: 'starrocks', permissions: SR_PERMS}, (s) => { s.environments.push(prod()); s.releases.push(release(1)); });
const projectForms = [
  shot('project-form', SETTINGS, studio({permissions: ['dbt:read', 'dbt:manage', 'dbt:develop', 'secret:use']}), steps(button('Test connection'), text(/Engine: reachable/)), {...FORM, ...slice((p) => p.getByRole('heading', {level: 1}), (p) => p.getByRole('button', {name: 'Test connection'}))}),
  shot('git-secret-locked', SETTINGS, studio(), text(/Attaching a git secret needs secret:use/), FORM),
  shot('git-host-change-forbidden', SETTINGS, studio({bindRight: false, attachedSecret: 'sec1'}), async (page) => {
    await page.getByLabel('Repository URL').fill('https://git.other.example/acme/shop.git');
    await page.getByRole('button', {name: 'Save'}).click();
    await page.getByRole('alert').filter({hasText: 'different host'}).waitFor();
  }, {...FORM, ...secretReader}),
  ...both('git-secret-add', SETTINGS, studio(), addSecret, {...FORM, ...secretReader}),
  shot('delete-project', SETTINGS, studio(), steps(button('Delete project'), async (page) => page.getByRole('alertdialog').getByRole('textbox').fill('shop')), {...FORM, settle: 1000}),
  // Only a saved project knows what its engine can do: the form of a new one says nothing about it.
  ...both('starrocks-project-form', SETTINGS, starrocks, seen('engine-limits'), {...FORM, ...slice((p) => p.getByRole('heading', {level: 1}), (p) => p.getByRole('button', {name: 'Test connection'}))}),
  ...both('starrocks-project', PROJECT, starrocks, seen('studio-unavailable')),
  ...both('starrocks-wap-disabled', ENVS, starrocks, async (page) => page.getByText(/not available on StarRocks projects/).locator('visible=true').first().waitFor(), {width: 1800}),
];

// ---------------------------------------------------------------- designs
const PIPELINES = `/pipelines/${WS}`;
const BOB = {id: 'u2', display_name: 'Bob Stone'}, ALICE = {id: 'u1', display_name: 'Alice Moreau'};
const DESIGNS = [
  {name: 'orders-daily', title: 'Orders daily', state: 'in_review', revision: 2, updated_at: '2026-12-10T08:10:00Z', body_md: '## Goal\n\nDaily orders per customer for finance.\n\n## Sources\n\n- `raw.orders`\n- `raw.customers`\n\n## Target models and grain\n\n`fct_orders`, one row per order.'},
  {name: 'revenue', title: 'Revenue rollup', state: 'draft', revision: 1, owner: ALICE, updated_at: '2026-12-10T07:25:00Z', body_md: '## Goal\n\nMonthly revenue by region.'},
  {name: 'customers', title: 'Customer 360', state: 'approved', revision: 4, updated_at: '2026-12-09T15:00:00Z', body_md: '## Goal\n\nOne row per customer with lifetime value.'},
  {name: 'churn', title: 'Churn signals', state: 'rejected', revision: 3, owner: ALICE, updated_at: '2026-12-09T09:40:00Z', body_md: '## Goal\n\nFlag customers likely to churn.', reason: 'Add the grain of the target model and the refresh cadence.'},
];
/** The Designs API over DESIGNS; what the viewer may do follows crates/egret-dbt/src/design_store.rs for a project manager. */
const designs = (path, method, url) => {
  const m = /\/designs(?:\/([^/]+)(?:\/(\w+))?)?$/.exec(path);
  if (!m) return undefined;
  const item = ({name, title, state, revision, owner = BOB, updated_at}) => ({
    project_id: PROJECT, project_name: 'shop', name, title, state, owners: [owner], author: owner, deadline: null, pipelines: [], change_request_count: 0, latest_change_request: null,
    current_revision: revision, approved_revision: state === 'approved' ? revision : null, needs_my_decision: state === 'in_review', updated_at, created_at: '2026-12-08T09:00:00Z',
  });
  if (!m[1]) {
    const count = (state) => DESIGNS.filter((d) => d.state === state).length;
    return {status: 200, body: {items: DESIGNS.map(item), next_cursor: null, counts: {draft: count('draft'), in_review: count('in_review'), approved: count('approved'), rejected: count('rejected'), needs_my_decision: 1}}};
  }
  const d = DESIGNS.find((x) => x.name === m[1]), open = d.state === 'draft' || d.state === 'rejected';
  if (m[2] === 'export') return {status: 200, body: {path: `docs/designs/${d.name}.md`, content_md: d.body_md, file_sha: 'sha', state: d.state}};
  if (m[2]) return {status: 200, body: {items: [], next_cursor: null}};
  return {status: 200, body: {
    ...item(d), body_md: d.body_md, content_sha: 'sha', revision: d.revision, path: `docs/designs/${d.name}.md`, submitted_revision: null, submitted_by: null, change_requests: [],
    approved_by: d.state === 'approved' ? ALICE : null, approved_at: d.state === 'approved' ? d.updated_at : null, rejected_reason: d.reason ?? null, rejected_by: d.reason ? BOB : null, rejected_at: d.reason ? d.updated_at : null,
    viewer: {can_edit: open, can_submit: open, can_withdraw: d.state === 'in_review', can_decide: d.state === 'in_review', can_reopen: d.state === 'approved', can_delete: open, can_comment: true, why_not_edit: null, why_not_decide: null},
  }};
};
const DESIGN = ['dbt:read', 'dbt:cr:read', 'dbt:cr:create', 'dbt:design:read', 'dbt:design:write', 'dbt:design:approve'];
const D = {serve: {extra: designs}};
const titled = (t) => async (page) => page.getByRole('heading', {name: t}).waitFor();
const CR_D = {height: 1400, serve: {...AT.serve, extra: first(designs, mergeGate())}};
const card = {...CR_D, within: 'main', padTop: 8, ...around('[data-testid="cr-design-card"]')};
const linked = (s) => { s.changeRequests.find((c) => c.number === 11).design = {name: 'customers', title: 'Customer 360', state: 'approved', project_id: PROJECT, approved_revision: 4, approved_by: ALICE, approved_at: '2026-12-07T15:00:00Z'}; };
const link = steps(seen('cr-design-card'), button('Link a design'), async (page) => page.getByRole('dialog').getByText('Customer 360').waitFor());
const stage = (name, status, at, design) => ({
  name, path: `pipelines/${name}.yml`, description: null, source: {ref: 'release:12', sha: '9f3c2a1d0e'}, triggers: [{kind: 'manual'}], partition: null, pool: null, status, release_id: status === 'not_deployed' ? null : 'rel-12',
  last_run: null, partition_summary: [], error: null, stage: at, design: design && {name: design, title: design, state: at === 'in_review' ? 'in_review' : 'approved', project_id: PROJECT, approved_revision: at === 'in_review' ? null : 1, approved_by: null, approved_at: null},
});
const stages = (path, method) => (method === 'GET' && path.endsWith('/pipelines') ? {status: 200, body: {
  items: [stage('orders_daily', 'not_deployed', 'designing', 'orders-daily'), stage('revenue', 'not_deployed', 'in_review', 'revenue'), stage('events_hourly', 'ok', 'deployed', 'events'), stage('daily_sales', 'failing', 'failing', null), stage('adhoc', 'not_deployed', null, null)],
  next_cursor: null, summary: {failing: 1, running: 0, paused: 0, missing_partitions_7d: 0, backfills_running: 0},
}} : undefined);
const page1 = (id, path, title) => shot(id, `${PIPELINES}/designs${path}`, studio({permissions: DESIGN}), titled(title), D);
const designShots = [
  page1('designs-list', '', 'Designs'),
  page1('design-draft', `/${PROJECT}/revenue`, 'Revenue rollup'),
  page1('design-in-review', `/${PROJECT}/orders-daily`, 'Orders daily'),
  page1('design-approved', `/${PROJECT}/customers`, 'Customer 360'),
  page1('design-rejected', `/${PROJECT}/churn`, 'Churn signals'),
  shot('design-export', `${PIPELINES}/designs/${PROJECT}/customers`, studio({permissions: DESIGN}), steps(titled('Customer 360'), button('Export'), text(/Downloaded docs/)), {...D, height: 640, crop: 'main', settle: 1000}),
  shot('cr-design-empty', `changes/${PROJECT}/11`, changes(null, DESIGN), async (page) => testid(page, 'cr-design-card').getByRole('button', {name: 'Link a design'}).waitFor(), card),
  shot('cr-design-picker', `changes/${PROJECT}/11`, changes(null, DESIGN), link, CR_D),
  shot('cr-design-linked', `changes/${PROJECT}/11`, changes(linked, DESIGN), text(/Approved as version 4/), card),
  shot('pipelines-stage', PIPELINES, studio({permissions: DESIGN}), text('In design'), {width: WIDTH.wide, serve: {extra: stages}}),
];

// ---------------------------------------------------------------- the merge gate and reviews
const REVIEWER = ['dbt:read', 'dbt:cr:read', 'dbt:environment:read', 'dbt:release:read', 'dbt:review', 'dbt:merge', 'dbt:ci:run', 'dbt:ci:preview'];
const LATER = '2026-12-09T08:20:00Z';
const check = (name, status = 'passed') => ({name, status, started_at: '2026-12-09T07:35:00Z', finished_at: '2026-12-09T07:40:00Z', summary: '', log_url: null, counts: null});
/** Change request 13 has a CI run and, when asked, an approval; `mine` makes the viewer its author. */
const gated = ({approved, failed, mine, stale, permissions = REVIEWER} = {}) => changes((s) => {
  s.seedReviewGate();
  const c = s.changeRequests.find((x) => x.number === 13);
  s.ciRuns.push({...s.ciRuns[0], id: 'run13a', change_request: 13, head_sha: c.head_sha, checks: ['parse', 'lint', 'impact', 'slim-build', 'tests'].map((n) => check(n, n === 'tests' && failed ? 'failed' : 'passed'))});
  s.crEvents.set(13, [['ci_passed', '07:40'], ['ci_started', '07:35'], ['opened', '07:32']].map(([kind, at]) => ({id: kind, kind, at: `2026-12-09T${at}:00Z`, data: {}, actor: kind === 'opened' ? c.author.user : null})));
  if (failed) c.ci = {...c.ci, state: 'failed'};
  if (mine) c.author = {user: {id: 'u1', display_name: 'Linh Tran'}, host_login: 'linhtran'};
  if (approved) s.rg.reviews.set(13, [{id: 'rv0', verdict: 'approve', state: 'active', reviewer: {user: {id: 'u3', display_name: 'Mai Le'}, host_login: null}, source: 'egret', head_sha: c.head_sha, body: null, submitted_at: '2026-12-09T08:02:00Z', dismissed_by: null, dismiss_reason: null, counts_toward_gate: true, not_counted_reason: null}]);
  if (stale) { const old = s.changeRequests.find((x) => x.number === 11); old.ci = {...old.ci, state: 'stale'}; }
}, permissions);
// A check turns red between the page load and the click on Merge.
const race = (path, method, url, s) => {
  if (method !== 'POST' || !path.endsWith('/13/merge')) return undefined;
  const c = s.changeRequests.find((x) => x.number === 13);
  s.ciRuns.find((r) => r.id === 'run13a').checks.at(-1).status = 'failed';
  c.ci = {...c.ci, state: 'failed'};
  return {status: 409, body: {error: 'the merge gate is not satisfied', code: 'gate_not_satisfied', gate: gateOf(s, 13)}};
};
const override = (path, method, url, s) => {
  if (method !== 'POST' || !path.endsWith('/13/merge')) return undefined;
  Object.assign(s.changeRequests.find((x) => x.number === 13), {status: 'merged', merged_at: '2026-12-09T08:19:40Z', merged_sha: 'c70d5be24f19a8360b7de5c2918f4a6d03e2b75c'});
  return {status: 200, body: {merged_sha: 'c70d5be24f19a8360b7de5c2918f4a6d03e2b75c', method: 'squash', overridden: true}};
};
const gate = (o, extra) => ({height: 1700, serve: {now: LATER, extra: first(...(extra ? [extra] : []), mergeGate(o))}});
const CR13 = `changes/${PROJECT}/13`;
const mergeClick = steps(async (page) => testid(page, 'merge-open').click(), async (page) => testid(page, 'merge-confirm').click(), seen('merge-refused'));
const reason = steps(async (page) => testid(page, 'merge-open').click(), async (page) => page.getByLabel('Why is this safe to merge?').fill('CI runner is down, verified by hand'));
const back = (p) => p.locator('main').getByRole('link', {name: 'Pull requests'}).first();
const barOnly = (o) => ({...gate(o), ...slice(back, (p) => testid(p, 'gate-bar'))});
const whole = (o, extra) => ({...gate(o, extra), ...slice(back, (p) => p.getByRole('tabpanel'))});
const revenue = 'file-models/marts/finance/revenue_by_region.sql';
const filesTab = (o) => ({...gate(o), ...slice((p) => p.getByRole('tablist').first(), (p) => p.getByRole('tabpanel'))});
const mergeShots = [
  shot('merge-gate-unmet', CR13, gated(), seen('gate-bar'), whole()),
  shot('merge-gate-rerun', `changes/${PROJECT}/11`, gated({stale: true}), seen('gate-rerun'), barOnly()),
  shot('merge-gate-409', CR13, gated({approved: true}), mergeClick, gate({}, race)),
  shot('merge-gate-no-override', CR13, gated({approved: true, mine: true}), mergeClick, gate({canOverride: true}, race)),
  shot('merge-gate-override', CR13, gated({approved: true, failed: true}), reason, {...gate({canOverride: true}), settle: 1000}),
  shot('merge-gate-merged', `${CR13}?tab=reviews`, gated({approved: true, failed: true}), steps(reason, async (page) => testid(page, 'merge-confirm').click(), async (page) => testid(page, 'gate-headline').filter({hasText: 'Merged'}).waitFor()), {...whole({canOverride: true}, override), settle: 6000}),
  shot('merge-gate-policy', `${PROJECT}?tab=policy`, gated({permissions: [...REVIEWER, 'dbt:manage']}), seen('policy-panel'), gate()),
  shot('merge-gate-files', `${CR13}?tab=files`, gated(), seen(revenue), filesTab()),
  shot('merge-gate-diff', `${CR13}?tab=files`, gated(), steps(async (page) => testid(page, revenue).getByRole('button').first().click(), seen('patch')), filesTab()),
  shot('reviews-approved', `${CR13}?tab=reviews`, gated(), steps(async (page) => testid(page, 'reviews-panel').getByRole('button', {name: 'Approve'}).click(), async (page) => testid(page, 'gate-headline').filter({hasText: 'Ready to merge'}).waitFor(), async (page) => testid(page, 'met-rules').locator('summary').click()), {...whole(), settle: 6000}),
];

// ---------------------------------------------------------------- environment access, alerts, the Pipelines app
const pick = (label, option) => async (page) => {
  await page.getByRole('dialog').getByRole('combobox', {name: label}).click();
  await page.getByRole('option', {name: option}).click();
};
const deployTo = steps(button(/Deploy release/), dialog, pick('Environment', 'prod'), pick('Release', /r3/), text('Ready to deploy'));
const GATE = {height: 1500, serve: {extra: deployGate()}};
const PG = {id: 'db1', name: 'core-pg', engine: 'postgres', host: 'core-pg.example.internal', port: 5432, status: 'ok'};
const SRC = {id: 'db2', name: 'starrocks-1', engine: 'starrocks', host: 'starrocks-1.example.internal', port: 9030, status: 'ok'};
const APP = [...DEPLOY, 'dbt:design:read', 'dataset:read', 'query:run'];
const app = observed((s) => { s.permissions = APP; s.seedChangeRequests(); s.inbox = []; });
const menu = {...OBS, crop: 'page', height: 860};
const appShots = [
  shot('environment-access-dialog', ENVS, releases(active, [...DEPLOY, 'dbt:environment:manage']), steps(button('Who can deploy to prod'), seen('access-empty')), {serve: {platform: ['policy:read'], extra: (path) => (path.endsWith('/perm/people') ? {status: 200, body: {items: ['data-platform', 'finance-data'].map((g) => ({kind: 'group', key: g, label: g, detail: null})), total: 2}} : undefined)}}),
  shot('deploy-gate', 'deploy', releases(), deployTo, GATE),
  shot('deploy-backfill', 'deploy', releases(), steps(deployTo, async (page) => {
    await page.getByLabel('Backfill from').fill('2026-12-01');
    await page.getByLabel('Backfill to').fill('2026-12-05');
  }, seen('backfill-note')), GATE),
  shot('dbt-alert-deadline-light', node(ORDERS, 'overview'), observed((s) => { s.permissions.push('alert:manage'); }), steps(button(/Alert me about/), async (page) => {
    const d = page.getByRole('dialog');
    await d.getByRole('combobox', {name: 'When'}).click();
    await page.getByRole('option', {name: 'A pipeline misses its deadline'}).click();
    await d.getByLabel('Finish by').fill('06:00');
    await d.getByLabel('Pipeline', {exact: true}).fill('daily_sales');
    await d.getByLabel('Send to').fill('data-team@example.com');
  }), {...OBS, settle: 1000}),
  {...shot('', node(ORDERS, 'overview'), observed((s) => { s.permissions.push('alert:manage'); }), steps(button(/Alert me about/), async (page) => page.getByRole('dialog').getByLabel('Send to').fill('data-team@example.com')), {...OBS, settle: 1000}), id: 'alerts/dbt-alert-dialog'},
  shot('environments-soon-badge-light', ENVS, releases(active, [...APP, 'dbt:environment:manage']), async (page) => page.getByText('analytics.marts').locator('visible=true').first().waitFor(), {height: 760, crop: 'page'}),
  ...both('pipelines-menu', 'health', app, seen('fresh-source.shop.raw.orders'), menu),
  shot('pipelines-header-switcher', `/explore/${WS}`, app, async (page) => page.getByRole('link', {name: 'Pipelines'}).first().waitFor(), {...OBS, pad: 0, ...around('header')}),
  shot('pipelines-home-stepper', 'home', app, async (page) => page.getByTestId('card-failing-value').waitFor(), OBS),
  shot('pipelines-connections', `${PIPELINES}/connections`, studio({connections: [PG, SRC], permissions: ['dbt:read', 'dataset:read', 'query:run', 'workspace:manage_members']}), text('core-pg')),
];

export const shots = [...studioShots, ...projectForms, ...designShots, ...mergeShots, ...appShots];
