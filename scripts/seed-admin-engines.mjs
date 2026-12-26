// Seeds what the engine, catalog and Governance shots need on top of scripts/seed-admin.mjs: engines, warehouse tables, grants,
// rules, classifications, hand-written policies and notification settings. Idempotent: everything is looked up by name first.
// Usage: BASE=http://egret.localtest.me:18080 STATE=<admin storage state> node scripts/seed-admin-engines.mjs
// Provisions one Trino container (docs-trino, 2 GB); it takes one to two minutes to start. Remove it with "Delete engine".
import {api} from './api-helper.mjs';

const a = await api(process.env.STATE);
const cp = '/api/control-plane';
const must = (r, what) => {
  if (r.status >= 300) throw new Error(`${what}: ${r.status} ${JSON.stringify(r.body).slice(0, 400)}`);
  return r.body;
};
const list = async (url) => {
  const b = must(await a.get(url), `GET ${url}`);
  return Array.isArray(b) ? b : (b.items ?? b.entries ?? b.data ?? b.services ?? []);
};
const byName = async (url, name) => (await list(url)).find((x) => x.name === name);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- Catalogs
if (!(await byName(`${cp}/catalogs`, 'finance_pg'))) {
  must(await a.post(`${cp}/catalogs`, {name: 'finance_pg', kind: 'jdbc', description: 'Finance Postgres read replica', config: {
    dialect: 'postgresql', host: 'finance-db.example.internal', port: 5432, database: 'finance', user: 'finance_ro',
    password_secret_id: (await byName(`${cp}/secrets`, 'finance-postgres')).id, ssl: {mode: 'require'},
  }}), 'catalog finance_pg');
}
const cat = async (name) => (await byName(`${cp}/catalogs`, name)).id;
const lake = await cat('demo_warehouse'), tpch = await cat('tpch_bench'), pg = await cat('finance_pg');

// ---- Policy profiles
const profile = async (name, type, config) => {
  const p = await byName(`${cp}/policies/services`, name);
  if (p) return p.id;
  console.log('profile', name);
  must(await a.post(`${cp}/policies/services`, {name, type, ...(config ? {config} : {})}), `profile ${name}`);
  return (await byName(`${cp}/policies/services`, name)).id;
};
await profile('docs-legacy-tags', 'tag');
const legacy = await profile('docs-legacy-trino', 'trino', {tagService: 'docs-legacy-tags'});
const srProd = await profile('starrocks-prod', 'starrocks');
await profile('docs-external-policy', 'trino');
must(await a.post(`${cp}/policies/services/docs-external-policy/seed-defaults`), 'seed-defaults');
await profile('docs-sr-spare', 'starrocks');

// ---- Hand-written policies: one that can be migrated, two on a tag. Written before any engine, grant or rule: once
// egret compiles a profile it refuses new hand-written policies there.
const users = await list(`${cp}/users`);
const uname = (email) => users.find((u) => u.email === email)?.username ?? email.split('@')[0].replace('.', '-');
const level = (v) => ({values: [v]});
const policies = async (service) => (await list(`${cp}/policies?service=${service}`)).map((p) => p.name);
const access = (name, service, resources, users_, effect = 'allow') => ({
  kind: 'access', name, service, isEnabled: true, resources, additional: [], items: [{users: users_, groups: [], roles: [], accesses: service.endsWith('tags') ? ['trino:select'] : ['select'], effect}],
  allowExceptions: [], denyExceptions: [], isDenyAllElse: false, description: '', labels: [], isOverride: false,
});
if (!(await policies('docs-legacy-trino')).some((n) => n.startsWith('legacy:')))
  must(await a.post(`${cp}/policies`, access('legacy: analysts read finance_pg', 'docs-legacy-trino', {catalog: level('finance_pg'), schema: level('*'), table: level('*'), column: level('*')}, [uname('member-sso@egret.local')])), 'legacy policy');
const onTags = await policies('docs-legacy-tags');
if (!onTags.includes('deny-pii')) must(await a.post(`${cp}/policies`, access('deny-pii', 'docs-legacy-tags', {tag: level('Personal data (PII)')}, [uname('alice.nguyen@egret.local')], 'deny')), 'deny-pii');
// An override, so it never ties with the rule Hash personal data.
if (!onTags.includes('mask-P-x'))
  must(await a.post(`${cp}/policies`, {kind: 'masking', name: 'mask-P-x', service: 'docs-legacy-tags', isEnabled: true, resources: {tag: level('P*x')}, items: [{users: [uname('bao.tran@egret.local')], groups: [], maskType: 'trino:MASK_HASH'}], description: '', labels: [], isOverride: true}), 'mask-P-x');

// ---- Engines: docs-trino is provisioned, the others are external records
let trino = await byName(`${cp}/engines`, 'docs-trino');
if (!trino) {
  trino = must(await a.post(`${cp}/engines`, {
    name: 'docs-trino', kind: 'trino', catalogs: [{catalogId: lake, primary: true}, {catalogId: tpch}], coordinatorReplicas: 1, workerReplicas: 0,
    cpuMin: '500m', cpuMax: '2', memory: '2Gi', trinoConfig: {coordinator: {config: {'query.max-run-time': '2h'}}},
  }), 'engine docs-trino');
  console.log('engine docs-trino');
}
const external = async (name, body) => {
  if (await byName(`${cp}/engines`, name)) return;
  must(await a.post(`${cp}/engines/external`, {name, ...body}), `engine ${name}`);
  console.log('engine', name);
};
await external('trino-demo-ext', {type: 'trino', host: 'trino-demo', port: 8080, rangerPluginVersion: '2.8.0', authzServiceId: legacy, catalogs: [tpch, pg]});
await external('docs-starrocks', {type: 'starrocks', host: 'starrocks.example.internal', port: 9030, rangerPluginVersion: '2.8.0', authzServiceId: srProd, catalogs: [lake]});
const ws = async (slug) => (await list('/api/admin/workspaces')).find((w) => w.slug === slug).id;
must(await a.put(`${cp}/engines/${trino.id}/workspaces`, {workspaceIds: [await ws('docs-sandbox')]}), 'assign docs-trino');
for (let i = 0; i < 60; i++) {
  const e = await byName(`${cp}/engines`, 'docs-trino');
  if (e.status === 'running') break;
  await sleep(3000);
}
console.log('docs-trino', (await byName(`${cp}/engines`, 'docs-trino')).status);

// ---- Tables of demo_warehouse, written through docs-trino as the admin
const W = '/api/ws/docs-sandbox';
const conn = (await list(`${W}/databases`)).find((d) => d.name.includes('docs-trino'));
const sql = async (text) => {
  const q = must(await a.post(`${W}/queries`, {database_id: conn.id, sql: text, limit: 100, params: []}), text);
  for (let i = 0; i < 120; i++) {
    const s = must(await a.get(`${W}/queries/${q.id ?? q.query_id}`), 'query');
    const st = String(s.status ?? s.state).toLowerCase();
    if (/success|finish|done|complete/.test(st)) return s;
    if (/fail|error|cancel/.test(st)) throw new Error(`${text.slice(0, 80)}: ${JSON.stringify(s).slice(0, 400)}`);
    await sleep(500);
  }
  throw new Error(`timeout: ${text.slice(0, 80)}`);
};
const T = 'tpch_bench.tiny';
const D = 'demo_warehouse';
for (const s of [
  `CREATE SCHEMA IF NOT EXISTS ${D}.analytics`,
  `CREATE SCHEMA IF NOT EXISTS ${D}.finance`,
  `CREATE TABLE IF NOT EXISTS ${D}.analytics.customers AS SELECT c.custkey AS customer_id, c.name, lower(replace(c.name, '#', '.')) || '@example.com' AS email, c.phone, n.name AS country, c.mktsegment AS segment FROM ${T}.customer c JOIN ${T}.nation n ON n.nationkey = c.nationkey`,
  `CREATE TABLE IF NOT EXISTS ${D}.analytics.orders AS SELECT orderkey AS order_id, custkey AS customer_id, orderstatus AS status, totalprice AS total_price, orderdate AS order_date, orderpriority AS priority FROM ${T}.orders`,
  `CREATE TABLE IF NOT EXISTS ${D}.analytics.sessions AS SELECT o.orderkey AS session_id, 'u' || CAST(o.custkey AS varchar) AS user_id, n.name AS country, CASE o.orderkey % 3 WHEN 0 THEN 'mobile' WHEN 1 THEN 'desktop' ELSE 'tablet' END AS device, CAST(o.orderdate AS timestamp(6)) AS started_at, CAST(o.orderkey % 1800 AS integer) AS duration_s, o.totalprice AS revenue FROM ${T}.orders o JOIN ${T}.customer c ON c.custkey = o.custkey JOIN ${T}.nation n ON n.nationkey = c.nationkey`,
  `CREATE TABLE IF NOT EXISTS ${D}.finance.invoices AS SELECT orderkey AS invoice_id, custkey AS customer_id, totalprice AS amount, orderdate AS issued_on FROM ${T}.orders`,
  `CREATE OR REPLACE VIEW ${D}.analytics.revenue_by_country AS SELECT country, sum(revenue) AS revenue FROM ${D}.analytics.sessions GROUP BY country`,
  // Two dropped tables, so the catalog's Settings tab lists scheduled background tasks.
  `CREATE TABLE IF NOT EXISTS ${D}.analytics.sessions_2025 AS SELECT * FROM ${D}.analytics.sessions WHERE false`,
  `CREATE TABLE IF NOT EXISTS ${D}.analytics.orders_2025 AS SELECT * FROM ${D}.analytics.orders WHERE false`,
  `DROP TABLE IF EXISTS ${D}.analytics.sessions_2025`,
  `DROP TABLE IF EXISTS ${D}.analytics.orders_2025`,
]) await sql(s);
console.log('tables');

// ---- Classifications on tables and columns
const tags = await list(`${cp}/tags`);
const tag = (key) => tags.find((t) => t.key === key).id;

const wh = (await byName(`${cp}/catalogs`, 'demo_warehouse')).warehouseId;
for (const [key, schema, table, column] of [
  ['personal-data-pii', 'analytics', 'sessions', 'user_id'], ['financial', 'analytics', 'sessions', 'revenue'],
  ['personal-data-pii', 'analytics', 'customers', 'email'], ['personal-data-pii', 'analytics', 'customers', 'phone'], ['personal-data-pii', 'analytics', 'customers', 'name'],
  ['financial', 'analytics', 'orders', 'total_price'], ['confidential', 'finance', 'invoices'],
]) must(await a.put(`${cp}/warehouses/${wh}/resource-tags`, {schema, table, ...(column ? {column} : {}), tag_id: tag(key)}), `classification ${key} on ${table}`);

// ---- Grants, rules, clearance (principals are named by username)
const P = (kind, ref) => ({kind, ref});
const grants = JSON.stringify(await list(`${cp}/perm/grants`));
if (!grants.includes('"ord*"')) {
  const S = (schema, table, column) => ({catalog_id: lake, ...(schema ? {schema} : {}), ...(table ? {table} : {}), ...(column ? {column} : {})});
  for (const [effect, actions, scope, ...include] of [
    ['allow', ['read'], S('analytics', 'sessions'), P('user', uname('member-sso@egret.local'))],
    ['allow', ['read'], S('finance'), P('group', 'finance-analysts'), P('group', 'data-team')],
    ['allow', ['read', 'write'], S(), P('group', 'data-stewards')],
    ['allow', ['read'], S('analytics', 'ord*'), P('group', 'marketing'), P('group', 'data-team')],
    ['allow', ['read'], S('analytics', 'customers'), P('group', 'marketing')],
    ['deny', ['read'], S('analytics', 'customers', 'phone'), P('group', 'marketing')],
  ]) must(await a.post(`${cp}/perm/grants`, {effect, actions, scope, principals: {include, exclude: []}}), `grant ${JSON.stringify(scope)}`);
  console.log('grants');
}
const rules = await list(`${cp}/perm/rules`);
for (const r of [
  {name: 'EU sessions only', kind: {type: 'row_filter', filter_expr: "country IN ('FRANCE', 'GERMANY', 'UNITED KINGDOM', 'ROMANIA', 'RUSSIA')"}, selector: {type: 'path', catalog_id: lake, schema: 'analytics', table: 'sessions'}, exempt: 'data-stewards'},
  {name: 'Hide revenue outside finance', kind: {type: 'mask', mask_type: 'MASK_NULL'}, selector: {type: 'path', catalog_id: lake, schema: 'analytics', table: 'sessions', column: 'revenue'}, exempt: 'finance-analysts'},
  {name: 'Hash personal data', kind: {type: 'mask', mask_type: 'MASK_HASH'}, selector: {type: 'tag', key: 'personal-data-pii'}, exempt: 'data-stewards'},
]) {
  if (rules.find((x) => x.name === r.name)) continue;
  must(await a.post(`${cp}/perm/rules`, {...r, exempt: {include: [P('group', r.exempt)], exclude: []}}), `rule ${r.name}`);
  console.log('rule', r.name);
}
must(await a.put(`${cp}/tags/${tag('confidential')}/access-policy`, {required_roles: ['data_steward'], required_groups: []}), 'clearance');
const limit = await a.post(`${cp}/perm/engines/${trino.id}/grants`, {capability: 'trino.set_system_session_property', values: ['query_max_run_time'], principals: [P('user', uname('member-sso@egret.local'))]});
if (limit.status !== 409) must(limit, 'engine grant'); // 409: already there

// ---- Notifications of Docs sandbox (the demo mail catcher needs no login)
must(await a.put(`${W}/notifications/smtp`, {host: 'mailpit', port: 1025, from_address: 'egret@demo.local', from_name: 'Egret demo', tls_mode: 'none'}), 'smtp');
console.log('done');
