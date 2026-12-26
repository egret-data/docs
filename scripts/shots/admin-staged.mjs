// Admin screenshots of a state the demo stack does not hold by itself. Each entry stages its state in its own prepare step:
//   - StarRocks engines that egret provisions need Kubernetes, so the pages' own calls are answered with made-up engines;
//   - an error panel, a secret in use and a long classification name are answered the same way;
//   - gov-clearance-409 and the migration shots run for real against the demo stack.
// Sessions of other people: STATE_VIEWER (olivia.brown@egret.local, ws_viewer of Default only), STATE_AUDITOR
// (farid.haddad@egret.local, role security_auditor) and STATE_MEMBER (member-sso). See admin-demo-data.md for the order.
import {spawn, execFileSync} from 'node:child_process';

const cp = '/control-plane';
const gov = '/governance';
const SALES = '00000000-0000-4000-8000-0000000000a1';
const LEGACY = '00000000-0000-4000-8000-0000000000a2';
const PATCHED = 'ghcr.io/egret-data/egret-starrocks-fe:4.1.7-egret.4';

const engine = (id, name, extra) => ({
  id, name, type: 'starrocks', namespace: 'egret-engines', status: 'running', origin: 'provisioned', runtime: 'kubernetes',
  spec: {coordinatorReplicas: 1, workerReplicas: 1, cpuMin: '1', cpuMax: '2', memory: '4Gi', imageVersion: '', starrocksConfig: {feReplicas: 1, cnReplicas: 1, delegation: {mode: 'impersonate'}}},
  image: PATCHED, rangerPluginVersion: '2.9.0', rangerPluginVersionModelled: true, rangerCredentialPending: false,
  rangerCredentialId: '00000000-0000-4000-8000-0000000000c1', endpoint: `${name}-fe-service.egret-engines.svc:9030`,
  securityReapplyNeeded: false, securityUpgradeNeeded: false, securityUpgradeReasons: [], notGoverned: false, ...extra,
});
const ENGINES = [
  engine(SALES, 'sales-starrocks', {}),
  engine(LEGACY, 'legacy-starrocks', {
    image: 'starrocks/fe-ubuntu:4.1.6', securityUpgradeNeeded: true, securityUpgradeReasons: ['unpatchedImage', 'noRootPassword'], securityUpgradeFeImage: PATCHED,
  }),
];
const AT = Date.parse('2026-12-21T09:42:05Z');
const STATEMENTS = [
  ['member-sso', 'root', 'ERR', 7, 0, 'SELECT employee_id, salary FROM finance.payroll', 'Access denied; you need (at least one of) the SELECT privilege(s) on TABLE payroll for this operation.'],
  ['member-sso', 'root', 'EOF', 118, 5, 'SELECT customer, amount FROM sales_lake.sales.orders WHERE region = \'EU\''],
  ['admin', 'root', 'EOF', 126, 1, 'SELECT count(DISTINCT customer) AS customers FROM sales_lake.sales.orders'],
  ['alice-nguyen', 'root', 'EOF', 133, 25, 'SELECT order_id, customer, amount FROM sales_lake.sales.orders ORDER BY amount DESC LIMIT 25'],
  ['alice-nguyen', 'root', 'EOF', 131, 4, 'SELECT region, sum(amount) AS revenue FROM sales_lake.sales.orders GROUP BY region'],
  ['bao-tran', 'root', 'EOF', 2140, 12, 'SELECT date_trunc(\'month\', ordered_at) AS month, sum(amount) AS revenue\nFROM sales_lake.sales.orders\nGROUP BY 1'],
  ['root', null, 'OK', 4, 0, 'SHOW FRONTENDS'],
  ['david-kim', 'root', 'EOF', 96, 10, 'SELECT campaign, clicks FROM sales_lake.marketing.campaigns ORDER BY clicks DESC LIMIT 10'],
];
const LOG = STATEMENTS.map(([who, as, state, ms, rows, statement, errorMessage], i) => ({
  queryId: `00000000-0000-4000-8000-0000000000${(16 + i).toString(16)}`, timestamp: new Date(AT - i * 21000).toISOString(), user: as ?? who, authorizedUser: who, clientIp: '10.0.12.8:44394',
  catalog: 'default_catalog', db: null, state, errorMessage: errorMessage ?? '', queryTimeMs: ms, scanRows: rows * 40, scanBytes: rows * 5200, returnRows: rows, cpuCostNs: ms * 600000, memCostBytes: rows * 90000,
  command: 'MySQL.Query', querySource: 'EXTERNAL', isQuery: true, digest: '', statement, statementTruncated: false,
}));

/** The made-up StarRocks engines, added to what the server lists. `log` is the state of the query log. */
const withStarRocks = (log) => async (page) => {
  await page.route(/\/api\/control-plane\/engines(\/.*)?(\?.*)?$/, async (route) => {
    const path = new URL(route.request().url()).pathname.split('/engines')[1];
    if (path === '') {
      const res = await route.fetch();
      return route.fulfill({response: res, json: [...(await res.json()), ...ENGINES]});
    }
    const e = ENGINES.find((x) => path.startsWith(`/${x.id}`));
    if (!e) return route.fallback();
    const rest = path.slice(e.id.length + 1);
    if (rest === '') return route.fulfill({json: {...e, status: {phase: 'running', message: null, pods: ['fe', 'cn'].map((r) => ({name: `${e.name}-${r}-0`, phase: 'Running', ready: true}))}}});
    if (rest === '/query-log/status') return route.fulfill({json: {state: log ?? 'ready', message: null, lastEventAt: log ? null : LOG[0].timestamp, retentionDays: 30}});
    if (rest === '/query-log') return log === 'notSetUp' ? route.fulfill({status: 409, json: {error: 'the query log is not set up', code: 'query_log_not_ready'}}) : route.fulfill({json: {entries: log ? [] : LOG, nextCursor: null}});
    if (rest.startsWith('/query-log/')) return route.fulfill({json: LOG.find((x) => rest.endsWith(x.queryId))});
    return route.fulfill({json: []});
  });
};
/** Opens a made-up engine's page, optionally on a tab. */
const open = (id, tab, log) => async (page) => {
  await withStarRocks(log)(page);
  await page.goto(new URL(`${cp}/engines/${id}`, page.url()).href, {waitUntil: 'networkidle'});
  if (tab) await page.getByRole('tab', {name: tab, exact: true}).click();
  await page.waitForTimeout(800);
};
const answer = (pattern, reply) => async (page) => {
  await page.route(pattern, (route) => route.fulfill(reply));
  await page.reload({waitUntil: 'networkidle'});
};
const openMigrate = async (page) => {
  await page.locator('main').getByText('trino-demo-ext', {exact: true}).first().click();
  await page.waitForLoadState('networkidle');
  await page.getByRole('tab', {name: 'Migrate', exact: true}).click();
  await page.waitForTimeout(1200);
};
const toastGone = (page) => page.locator('[data-sonner-toast]').first().waitFor({state: 'detached', timeout: 20000});
const USED_BY = [['storage_connection', 'lake-main'], ['catalog_secret_ref', 'hive_prod'], ['query_database', 'trino-orders'], ['dbt_project', 'analytics-dbt']];
const usedBy = async (page) => {
  await page.route(/\/secrets\/[^/]+\/used-by$/, (route) => route.fulfill({json: USED_BY.map(([kind, name], i) => ({kind, name, id: `00000000-0000-4000-8000-00000000000${i}`}))}));
  await page.route(/\/api\/control-plane\/secrets$/, async (route) => {
    const res = await route.fetch();
    return route.fulfill({response: res, json: (await res.json()).map((s) => (s.name === 'sandbox-lake-keys' ? {...s, used_by: USED_BY.length} : s))});
  });
  await page.reload({waitUntil: 'networkidle'});
  await page.getByText('sandbox-lake-keys', {exact: true}).first().click();
  await page.waitForLoadState('networkidle');
};

const PG = process.env.PG_CONTAINER ?? 'egret-demo-postgres-1';
const psqlArgs = ['exec', '-i', PG, 'sh', '-c', 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -At'];
const psql = (sql) => execFileSync('docker', psqlArgs, {input: sql}).toString().trim();
/**
 * The refusal of a clearance write when the set of policy profiles it recompiles grew while it ran (409
 * `profile_set_changed`, platform #813). It needs a race, so this stages one: a psql session holds the clearance row, the
 * write from the page parks behind it, an external StarRocks engine that declares demo_warehouse is bound to a second
 * profile meanwhile, and the write is refused when the row is let go. Nothing is stored. The profile docs-409 and the engine
 * docs-409-engine stay behind: delete the engine in the Control Plane and the profile under Engine & policy.
 * Needs the engine docs-starrocks.
 */
const clearanceRace = async (page) => {
  const csrf = (await page.context().cookies()).find((c) => c.name === 'egret_csrf')?.value ?? '';
  const made = await page.request.post(new URL('/api/control-plane/policies/services', page.url()).href, {headers: {'X-Egret-CSRF': csrf}, data: {name: 'docs-409', type: 'starrocks'}});
  if (!made.ok() && made.status() !== 409) throw new Error(`profile docs-409: ${made.status()}`);
  await page.getByText('Confidential', {exact: true}).first().click();
  await page.waitForLoadState('networkidle');
  await page.getByRole('tab', {name: 'Clearance', exact: true}).click();
  await page.waitForTimeout(1500);
  const id = psql("SELECT id FROM tags WHERE key='confidential';");
  const holder = spawn('docker', psqlArgs, {stdio: ['pipe', 'ignore', 'inherit']});
  holder.stdin.end(`BEGIN; SELECT 1 FROM classification_policies WHERE tag_id='${id}' FOR UPDATE; SELECT pg_sleep(12); ROLLBACK;\n`);
  await page.waitForTimeout(1500);
  await page.getByRole('combobox', {name: 'Role to add'}).click();
  await page.waitForTimeout(500);
  await page.locator('[data-radix-popper-content-wrapper]').getByRole('button', {name: /finance_reporter/}).first().click();
  await page.getByRole('button', {name: 'Add clearance'}).click();
  for (let i = 0; i < 40; i++) {
    if (psql("SELECT count(*) FROM pg_stat_activity WHERE wait_event_type='Lock' AND query LIKE 'INSERT INTO classification_policies%';") !== '0') break;
    await page.waitForTimeout(250);
  }
  psql(`WITH e AS (
    INSERT INTO engine_mgmt.engines (name,type,namespace,spec,status,authz_service_id,origin,external_host,external_port,ranger_plugin_version)
    SELECT 'docs-409-engine','starrocks','','{}','running',id,'external','starrocks-409.invalid',9030,'2.8.0' FROM policy.authz_services WHERE name='docs-409' RETURNING id)
  INSERT INTO registry.engine_catalog_attachments (engine_id, catalog_id, minted_client, apply_status)
    SELECT e.id, c.id, false, 'declared' FROM e, registry.catalogs c WHERE c.name='demo_warehouse';`);
  await page.locator('[role=alert]').filter({hasText: /changed while it ran/}).first().waitFor({timeout: 30000});
};

const entries = [
  // ---- Provisioned StarRocks engines (made up, see withStarRocks)
  {id: 'cp-engines-security-upgrade-badge', path: '/', prepare: async (page) => {
    await withStarRocks()(page);
    await page.route(/\/api\/control-plane\/engines$/, async (route) => {
      const res = await route.fetch();
      return route.fulfill({response: res, json: [...(await res.json()).filter((e) => e.type !== 'starrocks'), {...ENGINES[0], notGoverned: true}, ENGINES[1]]});
    });
    await page.goto(new URL(`${cp}/engines`, page.url()).href, {waitUntil: 'networkidle'});
    await page.getByRole('tab', {name: 'StarRocks', exact: true}).click();
  }},
  {id: 'cp-engine-security-upgrade-warning', path: '/', prepare: open(LEGACY)},
  {id: 'cp-engine-security-upgrade-dialog', path: '/', prepare: async (page) => {
    await open(LEGACY)(page);
    await page.getByRole('button', {name: 'Upgrade security'}).click();
  }},
  {id: 'cp-engine-query-log', path: '/', prepare: open(SALES, 'Query log')},
  {id: 'cp-engine-query-log-panel', path: '/', maxHeight: 700, prepare: async (page) => {
    await open(SALES, 'Query log')(page);
    await page.getByRole('button', {name: /^Open statement at/}).first().click();
    await page.getByRole('dialog').waitFor();
  }},
  {id: 'cp-engine-query-log-not-set-up', path: '/', prepare: open(SALES, 'Query log', 'notSetUp')},
  {id: 'cp-engine-query-log-plugin-not-shipped', path: '/', prepare: open(LEGACY, 'Query log', 'pluginNotShipped')},
  {id: 'cp-engine-create-starrocks-profile', path: `${cp}/engines/new`, viewport: {width: 1440, height: 1100}, prepare: async (page) => {
    await page.locator('#ec-type').click();
    await page.getByRole('option', {name: 'StarRocks'}).click();
    await page.locator('#ec-name').fill('sales-starrocks');
    await page.getByRole('radio', {name: 'Make demo_warehouse primary'}).click();
    await page.getByRole('combobox', {name: /Enforcement point|Policy profile/}).click();
  }},

  // ---- Answers the demo stack would not give
  {id: 'cp-audit-log-error', path: `${cp}/audit-log`, prepare: async (page) => {
    await answer(/\/api\/control-plane\/audit/, {status: 500, json: {error: 'the audit log could not be read', code: 'db_down', trace: '0123456789abcdef'}})(page);
    await page.getByText('Details', {exact: true}).first().click({timeout: 40000});
  }},
  {id: 'cp-secret-used-by', path: `${cp}/secrets`, prepare: async (page) => {
    await usedBy(page);
    await page.getByRole('tab', {name: 'Used by', exact: true}).click();
  }},
  {id: 'cp-secret-in-use', path: `${cp}/secrets`, prepare: async (page) => {
    await usedBy(page);
    await page.getByRole('button', {name: 'Delete'}).first().click();
  }},
  {id: 'gov-classification-chip', path: '/', prepare: async (page) => {
    await page.route(/\/api\/control-plane\/(tags$|governance\/|warehouses\/|catalogs)/, async (route) => {
      const res = await route.fetch();
      return route.fulfill({response: res, body: (await res.text()).replaceAll('"Confidential"', '"Confidential until the quarterly results are published"')});
    });
    await page.goto(new URL(`${gov}/data/demo_warehouse/finance/invoices`, page.url()).href, {waitUntil: 'networkidle'});
  }},

  // ---- Seen by somebody else
  {id: 'no-access', path: cp, as: 'viewer', crop: 'page', viewport: {width: 1440, height: 420}, prepare: async (page) => page.getByText('403 — Forbidden').waitFor()},
  {id: 'ws-settings-viewer', path: '/explore/default/settings', as: 'viewer', crop: 'page', viewport: {width: 1440, height: 760}, prepare: async (page) => page.waitForURL(/\/settings\/general/)},
  {id: 'ws-notifications-forbidden', path: '/explore/default/settings/notifications', as: 'viewer', prepare: async (page) => page.getByText('403 — Forbidden').waitFor()},
  {id: 'cp-engines-no-create', path: `${cp}/engines`, as: 'auditor'},
  {id: 'ws-request-dialog', path: '/explore/docs-sandbox/sql-lab', as: 'member', prepare: async (page) => {
    await page.getByText('Docs sandbox').first().click();
    await page.getByText(/Request access/i).first().click();
    const d = page.getByRole('dialog');
    await d.getByRole('combobox', {name: 'Workspace'}).click();
    await page.getByRole('option', {name: 'Sales operations'}).click();
    await d.getByLabel('Reason').fill('I prepare the weekly pipeline review with the sales leads.');
  }},

  // ---- Governance, for real
  {id: 'gov-clearance-409', path: `${gov}/classifications`, crop: 'main', settle: 1500, prepare: clearanceRace},
  {id: 'gov-migration-gate-complete', path: `${gov}/engines`, prepare: async (page) => {
    await openMigrate(page);
    await page.locator('main').getByRole('checkbox').last().check();
    await page.getByRole('button', {name: 'Preview migration'}).click();
    await page.getByText(/Proved equivalent/).first().waitFor({timeout: 60000});
    await page.getByRole('button', {name: 'Migrate', exact: true}).click();
    const confirm = page.getByRole('alertdialog').getByRole('button', {name: /Migrate/});
    if (await confirm.waitFor({timeout: 3000}).then(() => true, () => false)) await confirm.click();
    await page.getByText(/Migration complete/).first().waitFor({timeout: 60000});
    await page.mouse.move(0, 0);
    await toastGone(page);
  }},
  // Undoes the migration of the entry above, which leaves the one manual policy to migrate again.
  {id: 'gov-migration-gate-incomplete', path: `${gov}/engines`, prepare: async (page) => {
    await openMigrate(page);
    const undo = page.getByRole('button', {name: 'Undo'});
    if (await undo.count()) {
      await undo.first().click();
      const confirm = page.getByRole('alertdialog').getByRole('button', {name: /Undo/});
      if (await confirm.waitFor({timeout: 3000}).then(() => true, () => false)) await confirm.click();
    }
    await page.getByText(/1 to migrate/).first().waitFor({timeout: 60000});
    await page.mouse.move(0, 0);
    await toastGone(page);
  }},
];
// ---- Trino on OPA: docs-trino is switched to OPA for real (PATCH …/policies/services/docs-trino {mechanism: 'opa'}, the switch the
// dialog makes) and its coordinator restarts, so take these last. Needs EGRET_GOVERNANCE__OPA__ENABLED on the server.
const engineTab = (name, tab) => async (page) => {
  await page.locator('main').getByRole('link', {name, exact: true}).first().click();
  await page.waitForLoadState('networkidle');
  await page.getByRole('tab', {name: tab, exact: true}).click();
  await page.waitForTimeout(1200);
};
const askOpa = async (page) => {
  await engineTab('docs-external-policy', 'Advanced')(page);
  await page.getByLabel('OPA', {exact: true}).click();
  await page.getByRole('alertdialog').waitFor();
};
entries.push(
  {id: 'gov-opa-access-control', path: `${gov}/engines`, prepare: engineTab('docs-trino', 'Advanced')},
  {id: 'gov-opa-trino-config', path: `${gov}/engines`, viewport: {width: 1440, height: 1100}, prepare: async (page) => {
    await engineTab('docs-trino', 'Plugin')(page);
    await page.getByRole('button', {name: 'Download Trino config'}).click();
    await page.getByRole('dialog').getByText('access-control.properties').first().waitFor();
  }},
  {id: 'gov-opa-switch-dialog', path: `${gov}/engines`, prepare: askOpa},
  {id: 'gov-opa-switch-refused', path: `${gov}/engines`, prepare: async (page) => {
    await askOpa(page);
    await page.getByRole('alertdialog').getByRole('button', {name: 'Switch'}).click();
    await page.getByText(/delete them first/).first().waitFor();
  }},
  {id: 'gov-opa-explain', path: `${gov}/data/demo_warehouse/analytics/orders`, prepare: async (page) => {
    await page.getByRole('button', {name: 'Who can read?'}).click();
    const d = page.getByRole('dialog');
    await d.getByRole('combobox').nth(1).click();
    await page.keyboard.type('david');
    await page.waitForTimeout(1500);
    await page.getByRole('option').first().click();
    await d.getByRole('button', {name: 'Explain'}).click();
    await page.waitForTimeout(4000);
  }},
);
export const shots = entries.map((s) => ({crop: 'content', settle: 1000, ...s, id: `admin/${s.id}`}));
