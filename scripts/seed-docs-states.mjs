// Adds the few objects behind screenshots of special states: long axis titles, a card that is not set up, a filter on a
// single-number card, a filtered table, a saved query to overwrite, tags and a workspace Viewer. Idempotent by name.
// Run after seed-charts-deep.mjs. Usage: STATE=<playwright storage state> BASE=… node scripts/seed-docs-states.mjs
import {api} from './api-helper.mjs';
const a = await api(process.env.STATE);
const WS = '/api/ws/default';
const must = (r, what) => { if (r.status >= 300) throw new Error(`${what}: ${r.status} ${JSON.stringify(r.body)}`); return r.body; };
const list = async (path) => must(await a.get(`${WS}/${path}`), path);
const db = (await list('databases')).find((d) => d.name === 'trino-demo').id;
const datasets = await list('datasets');
const ds = (n) => datasets.find((d) => d.name === n)?.id;
const spec = (o) => ({metrics: [], dimensions: [], columns: [], filters: [], orderby: [], row_limit: 1000, rollup_groups: [], ...o});
const charts = await list('charts');
async function chart(name, viz_type, dataset_id, s, settings = {}) {
  const body = {dataset_id, name, description: '', viz_type, params: {version: 2, spec: spec(s), settings}};
  const hit = charts.find((c) => c.name === name);
  if (hit) { must(await a.put(`${WS}/charts/${hit.id}`, body), name); return hit.id; }
  return must(await a.post(`${WS}/charts`, body), name).id;
}

// Long and accented names, so the axis titles are shortened.
const LONG = 'delivery_note_written_by_the_warehouse_team_at_dispatch';
let notes = ds('Delivery notes');
if (!notes) {
  notes = must(await a.post(`${WS}/datasets`, {name: 'Delivery notes', description: 'Sample revenue per delivery note (illustrative values)', database_id: db,
    source: {kind: 'virtual', sql: `SELECT * FROM (VALUES ('Leave with the front desk of the building',1420000),('Call before delivery',130000),('No note',240000)) AS t(${LONG}, revenue)`}}), 'delivery notes').id;
  must(await a.post(`${WS}/datasets/${notes}/metrics`, {metric_name: 'note_revenue', verbose_name: 'Tổng doanh thu đơn hàng theo ghi chú giao hàng (VND)', expression: 'sum(revenue)'}), 'metric');
}
await chart('Revenue by delivery note', 'bar', notes, {metrics: ['note_revenue'], dimensions: [LONG]}, {'cartesian.xAxis': LONG, 'cartesian.yMetrics': ['note_revenue']});
await chart('Large open orders', 'table', ds('orders'), {columns: ['orderkey', 'orderdate', 'orderpriority', 'totalprice'],
  filters: [{col: 'orderstatus', op: 'eq', value: 'O'}, {col: 'totalprice', op: 'ge', value: 400000}], row_limit: 100}, {'table.columns': ['orderkey', 'orderdate', 'orderpriority', 'totalprice']});

// A dashboard with a Country filter that is not connected yet, and a card that is not set up.
const countries = ds('Sales by country');
const kpi = await chart('Revenue, all countries', 'scalar', countries, {metrics: ['country_revenue'], row_limit: 1}, {'scalar.metric': 'country_revenue'});
const goal = await chart('Revenue against goal', 'progress', countries, {metrics: ['country_revenue'], row_limit: 1}, {'progress.metric': 'country_revenue', 'progress.goal': 200000});
const unset = await chart('Revenue by region', 'bar', countries, {metrics: ['country_revenue']}, {'cartesian.yMetrics': ['country_revenue']});
const dash = (await list('dashboards')).find((d) => d.name === 'Regional sales')?.id ?? must(await a.post(`${WS}/dashboards`, {name: 'Regional sales', description: 'Revenue per country and region.'}), 'dashboard').id;
const card = (chart_id, x, y, w, h) => ({chart_id, card_type: 'chart', grid_col: x, grid_row: y, size_x: w, size_y: h, options: {}, tab_index: null});
must(await a.put(`${WS}/dashboards/${dash}`, {name: 'Regional sales', description: 'Revenue per country and region.', width: 'full', tabs: [],
  parameters: [{id: 'p-country', name: 'Country', slug: 'country', type: 'category', operator: 'is', widget: 'dropdown', isMultiSelect: true}],
  cards: [card(kpi, 0, 0, 12, 4), card(goal, 12, 0, 12, 4), card(unset, 0, 4, 12, 6)]}), 'dashboard cards');

if (!(await list('sqllab/queries')).some((q) => q.name === 'Monthly revenue')) {
  must(await a.post(`${WS}/sqllab/queries`, {database_id: db, name: 'Monthly revenue', description: 'Revenue per month.',
    sql: "SELECT date_trunc('month', orderdate) AS month,\n       round(sum(totalprice), 2) AS revenue\nFROM tpch.tiny.orders\nGROUP BY 1\nORDER BY 1"}), 'saved query');
}

// The organisation's tags, for the Tags dialog (the same four as seed-admin.mjs).
const tags = must(await a.get('/api/control-plane/tags'), 'tags');
for (const [key, name, color] of [['personal-data-pii', 'Personal data (PII)', '#e5484d'], ['financial', 'Financial', '#f5a524'], ['confidential', 'Confidential', '#8e4ec6'], ['public', 'Public', '#30a46c']]) {
  if (!tags.some((t) => t.key === key)) must(await a.post('/api/control-plane/tags', {key, name, color, description: ''}), `tag ${key}`);
}

// A Viewer of the workspace. VIEWER_PASSWORD is only for this throwaway instance.
const email = 'viewer@egret.local';
const u = await a.post('/api/control-plane/users', {email, name: 'Workspace Viewer', password: process.env.VIEWER_PASSWORD ?? 'Viewer12345!'});
if (u.status >= 300 && u.status !== 409) must(u, 'viewer');
const m = await a.post(`${WS}/members`, {principal_type: 'user', principal_id: email, role: 'ws_viewer'});
if (m.status >= 300 && m.status !== 409) must(m, 'viewer membership');
console.log('states seeded');
