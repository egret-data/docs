// Screenshots for the dbt Studio, Pipelines and Concurrency pools pages (area: dbt-studio).
// All of them run on the platform's in-memory dbt server (scripts/dbt-mock.mjs): build the web app of a platform checkout,
// serve it, and run
//   PLATFORM=<platform>/frontend BASE=http://localhost:<port> WORKERS=4 node scripts/screenshots.mjs dbt-studio/<id> …
// A shot names its server state (`seed`), its page and what to do there (`act`).
// The other dbt pages are in dbt-studio-delivery.mjs (runs, environments, releases, change requests) and
// dbt-studio-develop.mjs (Studio, project form, designs, Pipelines app); they use the helpers exported here.
import {PROJECT, WS, fixtures, serve} from '../dbt-mock.mjs';

export const dbt = (path) => `/explore/${WS}/dbt/${path}`;
export const WIDTH = {normal: 1280, wide: 1580, narrow: 768};
export const PAGE = {height: 1400}; // tall enough for a whole run page

export const shot = (id, path, seed, act, {width = WIDTH.normal, height = 1000, serve: opts, ...rest} = {}) => ({
  id: `dbt-studio/${id}`,
  path: path.startsWith('/') ? path : dbt(path),
  viewport: {width, height},
  crop: 'content',
  settle: 700,
  mock: async (page) => serve(page, seed(await fixtures()), opts),
  prepare: act,
  ...rest,
});
/** `<id>-light` and `<id>-dark` of the same state. */
export const both = (id, ...a) => {
  const o = a[3] ?? {};
  return ['light', 'dark'].map((theme) => shot(`${id}-${theme}`, a[0], a[1], a[2], {...o, theme}));
};
export const testid = (page, id) => page.getByTestId(id);
export const seen = (id) => (page) => testid(page, id).first().waitFor();
export const steps = (...fns) => async (page) => { for (const f of fns) await f(page); };
export const click = (id) => (page) => testid(page, id).first().click();
/** A region of the page around the first match of each selector. */
export const around = (...crop) => ({crop});

// ---------------------------------------------------------------- server states
export const RUN = ['dbt:read', 'dbt:run:read', 'pipeline:manage', 'dbt:job:run', 'pipeline:backfill', 'dbt:cr:read', 'dbt:develop'];
export const runs = (permissions, tweak) => (f) => {
  const s = new f.FakeDbtServer({permissions});
  s.wsRuns.seed();
  s.seedPipelineRuns();
  tweak?.(s, f);
  return s;
};
const DEPLOYER = [...RUN, 'dbt:deploy', 'dbt:design:read'];
const waiting = (own) => runs(DEPLOYER, (s) => s.backfills.seedAwaitingApproval(own));
const running = runs(DEPLOYER, (s) => s.backfills.seedRunningBackfill());

// ---------------------------------------------------------------- backfills
const PIPELINE = `${PROJECT}/pipelines/daily_sales`;
const wizard = (from, to) => async (page) => {
  await testid(page, 'backfill-open').click();
  await page.getByLabel('From').fill(from);
  if (to) await page.getByLabel('To', {exact: true}).fill(to);
};
const preview = steps(click('backfill-preview'), seen('plan-summary'));
const confirm = steps(preview, click('backfill-next'), async (page) => page.getByLabel(/Type daily_sales to confirm/).fill('daily_sales'));
const backfills = [
  shot('backfill-range-light', PIPELINE, runs(RUN), wizard('2026-12-02')),
  shot('backfill-dry-run-light', PIPELINE, runs(RUN), steps(wizard('2026-12-02'), preview)),
  shot('backfill-nothing-to-run-light', PIPELINE, runs(RUN, (s) => { s.backfills.allSkipped = true; }), steps(wizard('2026-12-09', '2026-12-09'), preview)),
  shot('backfill-not-known-yet-light', PIPELINE, runs(RUN, (s) => { s.backfills.noManifest = true; }), steps(wizard('2026-12-02'), preview)),
  shot('backfill-confirm-light', PIPELINE, runs(RUN), steps(wizard('2026-12-02'), confirm)),
  shot('backfill-start-error-light', PIPELINE, runs(RUN, (s) => { s.backfills.stale = true; }), steps(wizard('2026-12-05', '2026-12-06'), confirm, click('backfill-run'), async (page) => page.getByText(/Partitions changed/).waitFor())),
  shot('backfill-release-label-light', `backfills/${PROJECT}/bf-wait`, waiting(false), seen('approval-note')),
  ...both('backfill-detail', `backfills/${PROJECT}/bf-1`, running, steps(async (page) => testid(page, 'cell-2026-11-21').getByRole('button').click(), seen('bf-cell-detail'))),
  ...both('backfill-paused', `backfills/${PROJECT}/bf-1`, running, steps(click('bf-pause'), seen('bf-resume'))),
  ...both('backfill-approval', `backfills/${PROJECT}/bf-wait`, waiting(false), seen('approval-note')),
  ...both('backfill-reject', `backfills/${PROJECT}/bf-wait`, waiting(false), steps(click('bf-reject'), async (page) => testid(page, 'bf-reject-reason').fill('The range starts before the pipeline did.'))),
  ...both('backfill-self-requested', `backfills/${PROJECT}/bf-wait`, waiting(true), seen('approval-note')),
  ...both('backfill-cancel', `backfills/${PROJECT}/bf-1`, running, steps(click('bf-cancel'), click('bf-include-running'))),
];

// ---------------------------------------------------------------- run now
const runNow = [
  shot('run-now-light', PIPELINE, runs(RUN), steps(click('run-now'), async (page) => page.getByLabel('Full refresh').check())),
  shot('run-now-day-error-light', PIPELINE, runs(RUN, (s, f) => {
    s.failAlways.set(`POST /environments/${f.PROD_ENV_ID}/pipelines/daily_sales/runs`, {status: 422, body: {error: 'partition_invalid', code: 'partition_invalid'}});
  }), steps(click('run-now'), click('run-now-start'), async (page) => page.getByText(/outside the range/).waitFor())),
  shot('run-detail-failed-light', `runs/${PROJECT}/r-failed`, runs(RUN), seen('run-failed'), PAGE),
];

// ---------------------------------------------------------------- pipelines: runs
const list = runs(['dbt:read', 'dbt:run:read', 'dbt:cr:read']);
const openBackfill = steps(seen('run-row-r-running'), async (page) => page.getByRole('button', {name: 'Show partitions of daily_sales'}).click(), seen('run-row-c2'));
// The run took three minutes, and only the step that failed has a log line, its error (the fixtures answer any step with a dbt log).
const withRun = (make, logs) => runs(RUN, (s, f) => {
  const run = make(f);
  s.runs.unshift({...run, queued_at: new Date(Date.parse(run.finished_at) - 185e3).toISOString(), started_at: new Date(Date.parse(run.finished_at) - 180e3).toISOString()});
  logs.forEach((lines, i) => s.runLogs.set(`${run.id}/${i}`, lines));
});
const pipelineRuns = [
  ...both('runs-list', 'runs', list, seen('run-row-r-running')),
  shot('runs-list-narrow', 'runs', list, openBackfill, {width: WIDTH.narrow, height: 1300}),
  shot('runs-list-390-light', 'runs', list, seen('run-row-r-running'), {width: 390, height: 844, crop: 'page'}),
  shot('run-detail-failed-dark', `runs/${PROJECT}/r-failed`, runs(RUN), seen('run-failed'), {...PAGE, theme: 'dark'}),
  ...both('run-skipped', `runs/${PROJECT}/r-skipped`, withRun((f) => f.skippedRunDto(), [[], []]), seen('steps-skipped')),
  shot('run-detail-models-light', `runs/${PROJECT}/r-failed`, runs(RUN), async (page) => page.getByRole('region', {name: 'Models'}).evaluate((el) => el.scrollIntoView({block: 'start'})), {
    height: 1400,
    crop: async (page) => {
      const a = await page.getByRole('region', {name: 'Models'}).boundingBox(), b = await page.getByRole('link', {name: 'Back to runs'}).boundingBox();
      return {x: a.x, y: a.y, width: a.width, height: b.y - a.y - 16};
    },
  }),
  shot('run-detail-waiting-narrow', `runs/${PROJECT}/r-waiting`, runs(RUN), seen('run-waiting'), {width: WIDTH.narrow}),
  ...both('step-kinds-run', `runs/${PROJECT}/r-engine`, withRun((f) => f.engineRunDto(), [[], ['http.request: 503'], []]), seen('step-attempts'), PAGE),
  ...both('wait-object-run-error', `runs/${PROJECT}/r-wait-error`, withRun((f) => f.waitObjectErrorRunDto('location_not_permitted'), [['location_not_permitted']]), seen('run-error-code'), PAGE),
  ...both('g2-condition-chips', `runs/${PROJECT}/r-condition`, runs(RUN, (s, f) => {
    s.runs.unshift({...f.pipelineRunDtos()[0], id: 'r-condition', status: 'running', queued_at: '2026-12-10T09:48:00Z', started_at: '2026-12-10T09:48:05Z', finished_at: null, error: null, failed: null, failing_since: null, rerun: null, models: null, artifacts: [], pipeline: 'daily_sales', steps: [{
      index: 0, command: 'wait_asset', status: 'running', step_id: 'wait_inputs', step_type: 'wait_asset', label: 'Wait for inputs', kind: 'asset', attempts: 1,
      condition_status: {satisfied: ['ext.sales_raw', 'marts.dim_customers', 'marts.orders'], missing: ['ext.fx_rates', 'ext.returns_raw']},
    }]});
    s.runLogs.set('r-condition/0', []);
  }), seen('condition-status')),
];

// ---------------------------------------------------------------- pipelines: page, list, home
const invalidGrid = (s) => s.failAlways.set('GET /pipelines/daily_sales/partitions', {status: 422, body: {error: 'partition_invalid', code: 'partition_invalid'}});
const pageTop = async (page) => {
  const title = await page.getByRole('heading', {level: 1}).boundingBox(), next = await page.getByRole('heading', {name: 'Latest runs'}).boundingBox(), main = await page.locator('main').boundingBox();
  return {x: main.x + 16, y: title.y - 40, width: main.width - 32, height: next.y - title.y + 24};
};
// The fixture's pipeline page always says the schedule runs; this is the same answer after a pause.
const paused = (path, method, url, s) => {
  if (method !== 'GET' || !path.endsWith('/pipelines/daily_sales')) return undefined;
  const {status, body} = s.handle(method, path + url.search);
  return {status, body: {...body, envs: body.envs.map((e) => ({...e, status: 'paused', paused: true}))}};
};
const grid = async (page) => page.waitForFunction(() => document.querySelectorAll('[data-testid="partition-grid"] li').length === 30);
const pipelinePages = [
  shot('pipeline-detail-light', PIPELINE, runs(RUN), grid),
  shot('pipeline-detail-narrow', PIPELINE, runs(RUN), grid, {width: WIDTH.narrow, height: 1200}),
  shot('pipeline-partition-grid-light', PIPELINE, runs(RUN, (s) => { s.backfills.states.set('2026-12-07', 'running'); s.backfills.states.set('2026-12-04', 'queued'); }), grid, {crop: pageTop, pad: 0}),
  shot('pipeline-pause-schedule-light', PIPELINE, runs(RUN), grid, {crop: pageTop, pad: 0}),
  shot('pipeline-resume-schedule-light', PIPELINE, runs(RUN), steps(grid, async (page) => page.getByRole('button', {name: 'Resume schedule'}).waitFor()), {crop: pageTop, pad: 0, serve: {extra: paused}}),
  shot('pipeline-grid-partition-invalid', PIPELINE, runs(RUN, invalidGrid), seen('grid-error')),
  ...both('pipelines-list', 'pipelines', running, seen('pipeline-daily_sales'), {width: WIDTH.wide}),
  shot('home-cards-light', 'home', running, async (page) => page.getByTestId('card-failing-value').waitFor()),
];

// ---------------------------------------------------------------- pipelines: editor
const EDIT = `${PIPELINE}/edit`;
const DEV = ['dbt:read', 'dbt:develop', 'dbt:cr:read', 'pipeline:run_operation'];
const editor = (yaml, tweak) => (f) => {
  const s = new f.FakeDbtServer({permissions: DEV});
  s.pipelines.engineKinds = true;
  if (yaml) s.pipelines.setYaml(yaml);
  tweak?.(s);
  return s;
};
const plain = (yaml) => editor(yaml, (s) => { s.pipelines.engineKinds = false; });
const step = (name) => async (page) => testid(page, 'step-list').getByText(name, {exact: true}).first().click();
const settled = async (page) => page.waitForFunction(() => { const t = document.querySelector('[data-testid="validation"]')?.textContent; return t && t !== 'Checking'; });
const addStep = (name) => async (page) => {
  await page.getByRole('combobox', {name: 'Add step'}).click();
  if (name) await page.getByRole('option', {name}).click();
};
const TALL = {height: 1700};
const NARROW = {width: WIDTH.narrow, height: 2700};
const BROKEN = 'name: daily_sales\nsteps:\n  - id: count\n    type: sql.query\n    params:\n      connection: warehouse\n      sql: select count(*) from raw.orders\n  - id: ping\n    type: http.request\n    params:\n      method: GET\n      url: https://example.com/ready\n      timeout_s: 9000\n';
const TEMPLATE = 'name: daily_sales\npartition:\n  kind: daily\n  timezone: UTC\n  start: 2025-01-01\nsteps:\n  - id: ping\n    type: http.request\n    params:\n      method: GET\n      url: https://example.com/{{ ds\n      timeout_s: 30\n';
const NOTIFY = `name: daily_sales
steps:
  - id: build
    type: dbt.build
    params:
      select: tag:daily
  - id: tell_slack
    type: notify
    params:
      channel: slack
      to: "#data-alerts"
      when: failure
      message: daily_sales for {{ ds }}
    after: [build]
  - id: tell_pager
    type: notify
    params:
      channel: webhook
      url: https://hooks.example.com/egret/daily
      secret: PAGER_SIGNING_KEY
      when: always
      message: daily_sales for {{ ds }}
    after: [build]
`;
const RUN_OP = `name: daily_sales
steps:
  - id: iceberg_maintenance
    type: dbt.run_operation
    params:
      macro: vacuum_logs
      args:
        retention_days: 7
        tables: [orders, customers]
        dry_run: true
        day: "{{ partition }}"
`;
const notify = editor(NOTIFY, (s) => { s.workspaceSecrets = ['PAGER_SIGNING_KEY']; });
const runOp = editor(RUN_OP, (s) => { s.rg.policy = {source: 'egret_yml', source_sha: null, loaded_at: null, effective: {version: 1, run_operations: ['iceberg_maintenance']}, floor: {}, errors: [], overridden_by_floor: []}; });
const sqlStep = (limit) => steps(addStep(/SQL query/), async (page) => {
  await page.getByRole('textbox', {name: 'Connection', exact: true}).fill('warehouse');
  await page.getByRole('textbox', {name: 'Catalog', exact: true}).fill('analytics');
  await page.getByLabel('SQL', {exact: true}).fill('select count(*) from raw.orders');
  await page.getByLabel(/Time limit/).fill(limit);
}, settled);
const buildMarts = steps(step('build_marts'), async (page) => page.getByText('Matches 4 models').waitFor(), settled);
const emptyAsset = steps(step('wait_raw_orders'), async (page) => page.getByLabel('Asset', {exact: true}).fill(''), async (page) => page.getByText('1 problem').first().waitFor());
const editorShots = [
  shot('editor-design-light', EDIT, editor(), buildMarts, TALL),
  shot('editor-design-narrow', EDIT, editor(), buildMarts, NARROW),
  shot('editor-template-help-light', EDIT, editor(TEMPLATE), steps(async (page) => testid(page, 'template-help').locator('summary').click(), seen('url-error')), {height: 2200}),
  shot('editor-problem-light', EDIT, editor(), emptyAsset, TALL),
  shot('editor-code-light', EDIT, editor(), steps(emptyAsset, async (page) => page.getByRole('tab', {name: 'Code'}).click(), async (page) => page.getByLabel('Pipeline YAML').waitFor(), settled), TALL),
  ...both('step-kinds-picker', EDIT, plain(BROKEN), steps(seen('timeout_s-error'), addStep()), TALL),
  ...both('step-kinds-sql-limit', EDIT, editor(), steps(sqlStep('5000'), seen('timeout_s-error')), TALL),
  shot('step-kinds-sql-narrow', EDIT, editor(), sqlStep('900'), NARROW),
  ...both('step-kinds-problems', EDIT, plain(BROKEN), steps(seen('timeout_s-error'), seen('type-error')), TALL),
  shot('pipeline-step-retry-light', EDIT, editor(), steps(buildMarts, async (page) => {
    await page.getByLabel('Retries').fill('3');
    await page.getByLabel('Wait (seconds)', {exact: true}).fill('30');
    await page.getByLabel('Grow wait').check();
    await page.getByLabel('Longest wait (seconds)').fill('600');
  }, settled), TALL),
  ...both('pipeline-notify-slack', EDIT, notify, steps(step('tell_slack'), settled), TALL),
  ...both('pipeline-notify-webhook', EDIT, notify, steps(step('tell_pager'), settled), TALL),
  ...both('pipeline-run-operation', EDIT, runOp, steps(step('iceberg_maintenance'), seen('run-operation-fields'), settled), TALL),
  ...both('wait-object', EDIT, editor(null, (s) => { s.storageConnections = ['raw-landing', 'lake']; }), steps(addStep(/Wait for a file/), async (page) => {
    await page.getByLabel('Storage location').click();
    await page.getByRole('option', {name: 'raw-landing'}).click();
    await page.getByLabel(/Object key or prefix/).fill('orders/{{ ds }}/_SUCCESS');
    await page.getByRole('checkbox', {name: 'Skip the rest if this times out'}).click();
  }, settled), {height: 2000}),
  // The top of the step form beside the steps, down to the matched models.
  shot('selector-count-light', EDIT, editor(), buildMarts, {...TALL, pad: 0, crop: async (page) => {
    const main = await page.locator('main').boundingBox(), top = await testid(page, 'step-list').boundingBox(), end = await page.getByText('Exclude', {exact: true}).first().boundingBox();
    return {x: main.x + 8, y: top.y - 58, width: main.width - 16, height: end.y - top.y + 50};
  }}),
];

// ---------------------------------------------------------------- pipelines: assets, engine switch
const assets = (f) => {
  const s = new f.FakeDbtServer({permissions: ['dbt:read', 'dbt:run:read', 'dbt:environment:read']});
  s.seedPipelineRuns();
  s.externalAssets.push(
    {name: 'ext.sales_raw', description: 'Sales landing zone from the ingest job', created_at: '2026-12-04T08:00:00Z', last_published_at: '2026-12-09T09:00:00Z'},
    {name: 'ext.fx_rates', description: 'Daily exchange rates', created_at: '2026-12-05T08:00:00Z', last_published_at: null},
  );
  s.setExternalAssetHistory(f.PROD_ENV_ID, 'ext.sales_raw', [
    {partition_key: '2026-12-09', published_at: '2026-12-09T09:00:00Z', published_by: 'u-publisher', run_id: null},
    {partition_key: '2026-12-08', published_at: '2026-12-08T09:00:00Z', published_by: null, run_id: 'r-failed'},
  ]);
  return s;
};
const members = {extra: (path) => path === `/api/ws/${WS}/members` && {status: 200, body: [{principal_type: 'user', principal_id: 'u-publisher', role: 'ws_editor', principal_name: 'publisher@example.com', granted_by_name: null, added_at: '2026-12-01T00:00:00Z', is_platform_admin: false}]}};
export const POLICY = {mode: 'manual', source_env: null, required_approvals: 0, allow_self_approval: false, wait_minutes: 0, freeze_windows: []};
export const prod = (over) => ({
  id: 'env1', project_id: PROJECT, name: 'prod', kind: 'deployment', deployment_type: 'production', git_ref: null, target_catalog: 'analytics', target_schema: 'marts', dbt_version: '1.9.4',
  env_vars: {}, run_as: {principal: 'svc_dbt_shop'}, job_count: 0, state: null, release_id: 'rel1', promotion_policy: POLICY, ...over,
});
export const release = (n, over) => ({
  id: `rel${n}`, number: n, label: `r${n}`, sha: ['', '4be19c07', '9f3c2a1d'][n].repeat(5), created_at: `2026-12-0${3 + 2 * n}T08:00:00Z`, created_by: null, dbt_version: '1.9.4', change_requests: [], running_in: [], source: 'ci', ...over,
});
export const DEPLOY = ['dbt:read', 'dbt:manage', 'dbt:develop', 'dbt:environment:read', 'dbt:release:read', 'dbt:job:read', 'dbt:run:read', 'dbt:deploy', 'dbt:policy:manage', 'dbt:cr:read', 'dbt:cr:create', 'dbt:ci:run', 'dbt:ci:preview'];
export const deploy = ({env, deployment, permissions = DEPLOY} = {}) => (f) => {
  const s = new f.FakeDbtServer({permissions});
  s.seedChangeRequests();
  s.environments.push(prod(env));
  s.releases.push(release(2), release(1, {running_in: [{environment_id: 'env1', name: 'prod'}]}));
  if (deployment) s.deployments.push({id: 'dep1', environment_id: 'env1', release_id: 'rel2', from_release_id: 'rel1', kind: 'promote', note: null, required_approvals: 0, updated_at: '2026-12-10T09:42:00Z', wap: {schema_suffix: '__r2', schemas: ['marts__r2'], models_rebuilt: 3, models_reused: 1}, ...deployment});
  return s;
};
const pipelineSetup = [
  ...both('g2-assets', `${PROJECT}?tab=assets`, assets, seen('asset-history-table'), {serve: members}),
  shot('engine-runtime-switch', `${PROJECT}?tab=environments`, deploy({permissions: [...DEPLOY, 'dbt:environment:manage']}), async (page) => {
    await page.getByRole('switch', {name: /Workflows engine in prod/}).click();
    await page.getByText(/will run on the Workflows engine within a few minutes/).waitFor();
  }),
];

// ---------------------------------------------------------------- safe publish
export const ENVS = `${PROJECT}?tab=environments`;
const three = (id, ...a) => [...both(id, ...a), shot(`${id}-narrow`, a[0], a[1], a[2], {...a[3], width: WIDTH.narrow})];
const timeline = (o) => ({requested_at: '2026-12-10T09:40:00Z', approvals: [], ...o});
const PASSED = {status: 'active', phase: 'gc', timeline: timeline({phases: [{kind: 'audit_passed', at: '2026-12-10T09:41:00Z'}, {kind: 'gc_done', at: '2026-12-10T09:42:00Z'}]})};
const FAILED = {status: 'failed', failed_phase: 'auditing', timeline: timeline({error: 'audit_failed', phases: [{kind: 'audit_failed', at: '2026-12-10T09:41:00Z', detail: 'unique_orders_id: 3 rows failed'}]})};
const ON = {wap: {enabled: true, adopted: true}};
const NEW = {wap: {enabled: true, adopted: false}};
const adopt = async (page) => {
  await page.getByRole('button', {name: /Deploy release/}).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', {name: 'Environment'}).click();
  await page.getByRole('option', {name: 'prod'}).click();
  await dialog.getByRole('combobox', {name: 'Release'}).click();
  await page.getByRole('option', {name: /r2/}).click();
  await dialog.getByRole('button', {name: 'Deploy'}).click();
  await page.getByTestId('adopt-consequences').waitFor();
};
// A mask rule whose schema is a release or a CI schema: Preview refuses it.
const refused = (id, schema, code) => {
  const rule = {id: 'r1', name: 'mask email', kind: {type: 'mask', mask_type: 'MASK_HASH'}, selector: {type: 'path', catalog_id: 'cat-1', schema}, exempt: {include: [], exclude: []}};
  const answer = {
    'GET /perm/rules': [rule],
    'GET /governance/catalogs': [{id: 'cat-1', name: 'analytics', source: 'egret', connectorType: 'iceberg', engines: [], warehouseId: 'wh-1', warehouseName: 'analytics', workspaces: []}],
    'GET /tags': [],
  };
  const extra = (path, method) => {
    if (method === 'POST' && path.endsWith('/preview')) return {status: 422, body: {error: 'not allowed', code}};
    const body = answer[`${method} ${path.replace('/api/control-plane', '')}`];
    return body && {status: 200, body};
  };
  return [['light', WIDTH.normal], ['narrow', WIDTH.narrow]].map(([size, width]) => shot(`safe-publish-rule-refused-${id}-${size}`, '/governance/rules/r1', deploy(), async (page) => {
    await page.getByRole('button', {name: 'Edit'}).click();
    await page.getByRole('button', {name: 'Preview', exact: true}).click();
    await page.getByText('The preview was refused').first().waitFor();
  }, {width, height: 1100, serve: {platform: ['policy:read', 'policy:update', 'tag:read'], extra}}));
};
const rerun = async (page) => {
  await page.getByRole('button', {name: /Run the current release again in prod/}).click();
  await page.getByRole('dialog').getByText(/Run r1 again\?/).waitFor();
};
const scheduleState = (state = {}) => (f) => {
  const s = deploy({env: ON, deployment: PASSED})(f);
  s.redeployLastBuildSeconds = 252;
  s.redeploySchedules.env1 = {
    environment_id: 'env1', enabled: true, cadence: 'daily', hour: 2, minute: 30, weekday: null,
    timezone: 'Asia/Ho_Chi_Minh', next_run_at: null, state: 'waiting_approval', last_run_at: null,
    last_status: null, last_message: null, last_deployment_id: null, consecutive_failures: 0,
    owner: 'u1', owner_name: 'Alex', paused_reason: null, needs_approval: true, required_approvals: 1,
    approvals: 0, approved_release_id: null, approval_lapsed: true, ...state,
  };
  return s;
};
const scheduleOpen = async (page) => {
  await page.getByRole('button', {name: /Schedule running the current release again in prod/}).click();
  await page.getByTestId('redeploy-schedule-dialog').waitFor();
};
const failedSchedule = scheduleState({
  state: 'failed', last_status: 'failed', last_message: 'The audit failed; readers kept the previous data.',
  last_run_at: '2026-12-10T09:42:00Z', consecutive_failures: 3, needs_approval: false,
  required_approvals: 0, approval_lapsed: false, approved_release_id: 'rel1',
  next_run_at: '2026-12-11T01:30:00Z',
});
const stoppedJob = (f) => {
  const s = deploy({env: ON})(f);
  s.environments[0] = prod({...ON, release_id: 'rel1', job_count: 1});
  s.jobs.push({id: 'job1', project_id: PROJECT, environment_id: 'env1', name: 'nightly', enabled: true, steps: ['build', 'test'], generate_docs: false, defer_to: null, timeout_s: 3600, schedule: null, api_trigger: false, on_overlap: 'skip', notifications: {}, last_run: null, next_run_at: null, created_by: null, created_at: '2026-12-01T00:00:00Z', updated_at: '2026-12-01T00:00:00Z'});
  return s;
};
const safePublish = [
  ...both('safe-publish-toggle', ENVS, deploy({env: NEW}), seen('wap-state-prod'), {width: WIDTH.wide}),
  shot('safe-publish-toggle-narrow', ENVS, deploy({env: NEW}), seen('wap-state-prod'), {width: WIDTH.narrow}),
  ...three('safe-publish-adopt', 'deploy', deploy({env: NEW}), adopt),
  ...three('safe-publish-rerun', 'deploy', deploy({env: ON, deployment: PASSED}), rerun),
  ...both('safe-publish-schedule', 'deploy', scheduleState(), scheduleOpen),
  shot('safe-publish-schedule-390', 'deploy', scheduleState(), scheduleOpen, {width: 390, height: 844}),
  shot('safe-publish-schedule-failed-light', 'deploy', failedSchedule, scheduleOpen),
  shot('safe-publish-job-stopped', `${PROJECT}?tab=jobs`, stoppedJob, seen('job-wap-stopped-nightly'), {width: WIDTH.wide}),
  ...three('safe-publish-steps', `deploy/${PROJECT}/deployments/dep1`, deploy({env: ON, deployment: PASSED}), seen('phase-stepper')),
  ...three('safe-publish-audit-failed', `deploy/${PROJECT}/deployments/dep1`, deploy({env: ON, deployment: FAILED}), seen('phase-failed')),
  ...refused('wap', 'marts__r2', 'wap_schema_rule_forbidden'),
  ...refused('ci', 'ci_pr7', 'ci_schema_rule_forbidden'),
];

// ---------------------------------------------------------------- catalog and health
export const observed = (tweak) => (f) => {
  const s = new f.FakeDbtServer({permissions: ['dbt:read', 'dbt:run:read', 'dbt:environment:read', 'dbt:cr:read', 'dbt:job:run', 'dbt:develop', 'dbt:design:read']});
  s.seedObservability();
  tweak?.(s);
  return s;
};
// These fixtures are dated two hours earlier. Their environment has another id than the pipelines', so Home asks for those with the right one.
export const OBS = {serve: {now: '2026-12-10T08:00:00Z', extra: (path, method, url, s) => {
  if (method !== 'GET' || !path.endsWith('/pipelines') || !url.searchParams.has('env')) return undefined;
  url.searchParams.set('env', '2b6f0c1e-7d3a-4c58-9a41-5e0d8f7a1b01');
  return s.handle(method, path + url.search);
}}};
export const node = (id, tab) => `catalog/${PROJECT}/${encodeURIComponent(id)}?tab=${tab}`;
export const ORDERS = 'model.shop.marts.orders_enriched';
const DARK768 = {...OBS, theme: 'dark', width: WIDTH.narrow};
const catalog = [
  shot('catalog-list-light', 'catalog', observed(), seen(`node-${ORDERS}`), OBS),
  shot('catalog-list-narrow', 'catalog', observed(), seen(`node-${ORDERS}`), DARK768),
  shot('catalog-node-overview', node(ORDERS, 'overview'), observed(), seen('node-table'), OBS),
  shot('catalog-node-runs', node(ORDERS, 'runs'), observed(), seen('runs-chart'), DARK768),
  shot('catalog-node-tests', node(ORDERS, 'tests'), observed(), seen('tests-table'), DARK768),
  shot('catalog-node-freshness', node(ORDERS, 'freshness'), observed(), seen('freshness-current'), DARK768),
  shot('catalog-node-lineage', node(ORDERS, 'lineage'), observed(), seen('lineage-graph'), DARK768),
  shot('catalog-freshness-model', node('seed.shop.country_codes', 'freshness'), observed(), seen('freshness-empty'), OBS),
  shot('catalog-freshness-snippet', node('source.shop.raw.orders', 'freshness'), observed((s) => {
    // What the server writes (crates/egret-dbt/src/freshness_ops.rs); the fixture answers with an older shape.
    s.obs.catalog.snippetReply = {status: 200, body: {path: 'models/staging/sources.yml', line: null, action: 'replace', yaml: 'freshness:\n  warn_after: {count: 6, period: hour}\n  error_after: {count: 12, period: hour}\nloaded_at_field: loaded_at\n'}};
  }), async (page) => {
    await page.getByRole('button', {name: 'Change freshness policy'}).click();
    await page.getByRole('button', {name: 'Show the YAML'}).click();
    await testid(page, 'snippet-yaml').waitFor();
  }, OBS),
];
const freshness = (source, message) => async (page) => {
  await page.getByRole('button', {name: `Check ${source} now`}).click();
  await page.getByText(message).waitFor();
};
// The freshness table and the message in the corner below it.
const TOAST = {...OBS, height: 1080, settle: 1200, crop: async (page) => {
  const main = await page.locator('main').boundingBox(), t = await page.getByRole('heading', {name: 'Is data fresh'}).boundingBox(), toast = await page.locator('[data-sonner-toast]').first().boundingBox();
  return {x: main.x + 16, y: t.y - 16, width: main.width - 32, height: toast.y + toast.height - t.y + 28};
}, pad: 0};
const toastShot = (id, seed, source, message) => shot(id, 'health', seed, steps(freshness(source, message), async (page) => {
  await page.getByRole('heading', {name: 'Is data fresh'}).evaluate((el) => el.scrollIntoView({block: 'center'}));
}), TOAST);
const health = [
  ...both('health', 'health', observed(), seen('fresh-source.shop.raw.orders'), {...OBS, height: 2000}),
  shot('health-narrow', 'health', observed(), seen('fresh-source.shop.raw.orders'), {...OBS, width: WIDTH.narrow, height: 2400}),
  shot('health-home-strip', 'home', observed(), async (page) => page.getByTestId('card-failing-value').waitFor(), OBS),
  shot('health-partitions-failed', 'health', observed(), seen('last-run-failed'), {...OBS, height: 2000, ...around('[data-testid="region-partitions"]')}),
  toastShot('health-check-now-done', observed(), 'raw.orders', /Checking raw\.orders/),
  toastShot('health-check-now-unavailable', observed((s) => s.failAlways.set('POST /environments/env-prod/freshness/check', {status: 503, body: {error: 'no job executor is configured on this server', code: 'dbt_not_configured'}})), 'raw.orders', /not switched on for this server/),
  toastShot('health-check-now-no-rule', observed((s) => s.obs.freshness.push({unique_id: 'source.shop.raw.refunds', name: 'raw.refunds', resource_type: 'source', status: 'unknown', policy: null, last_loaded_at: null, lag_s: null, checked_at: null, check_run_id: null, error: null})), 'raw.refunds', /no freshness rule/),
];

// ---------------------------------------------------------------- concurrency pools
const POOLS = `/explore/${WS}/settings/pools`;
const POOL = ['dbt:read', 'dbt:run:read', 'dbt:manage', 'pipeline:manage', 'dbt:job:run', 'pipeline:backfill'];
const pools = [
  shot('pools-light', POOLS, runs(POOL), seen('pool-lake_write')),
  shot('pools-not-configured-light', POOLS, runs(POOL, (s) => s.failAlways.set(`GET /api/ws/${WS}/dbt/pools`, {status: 503, body: {error: {code: 'dbt_not_configured', message: 'x'}, code: 'dbt_not_configured', message: 'x'}})), seen('pools-not-configured')),
  shot('pool-detail-no-run-read-light', `${POOLS}/lake_write`, runs(POOL.filter((p) => p !== 'dbt:run:read')), seen('runs-need-run-read')),
  ...both('pool-detail', `${POOLS}/lake_write`, runs(POOL), seen('pool-queue')),
  ...both('run-waiting', `runs/${PROJECT}/r-waiting`, runs(RUN), seen('run-waiting')),
];

export const shots = [...backfills, ...runNow, ...pipelineRuns, ...pipelinePages, ...editorShots, ...pipelineSetup, ...safePublish, ...catalog, ...health, ...pools];
