// Creates what the tutorial "Your first dashboard" builds by hand, for its screenshots (scripts/shots/ops.mjs): the dataset
// "Order priority summary" with the metric total_revenue, the chart "Revenue per order priority", the dashboard
// "My first dashboard" and a PNG report of it, sent once so Mailpit has the mail. Idempotent by name.
// Usage: BASE=http://egret.localtest.me:18080 STATE=<admin storage state> node scripts/seed-get-started.mjs
import {api} from './api-helper.mjs';

const a = await api(process.env.STATE, process.env.BASE);
const ws = '/api/ws/default';
const must = (r, what) => { if (r.status >= 300) throw new Error(`${what}: ${r.status} ${JSON.stringify(r.body).slice(0, 300)}`); return r.body; };
const find = async (path, name) => { const b = must(await a.get(`${ws}/${path}`), path); return (Array.isArray(b) ? b : b.items ?? []).find((x) => x.name === name); };
const ensure = async (path, name, body) => (await find(path, name)) ?? must(await a.post(`${ws}/${path}`, {name, ...body}), `create ${name}`);

const db = await find('databases', 'trino-demo');
const sql = 'SELECT orderpriority,\n       count(*) AS orders,\n       round(sum(totalprice), 2) AS revenue\nFROM tpch.tiny.orders\nGROUP BY 1\nORDER BY 3 DESC';
const ds = await ensure('datasets', 'Order priority summary', {database_id: db.id, description: 'Orders and revenue per order priority (tpch tiny)', source: {kind: 'virtual', sql}});
if (!must(await a.get(`${ws}/datasets/${ds.id}`), 'dataset').metrics.length) must(await a.post(`${ws}/datasets/${ds.id}/metrics`, {metric_name: 'total_revenue', verbose_name: 'Total revenue', expression: 'SUM(revenue)'}), 'metric');
const chart = await ensure('charts', 'Revenue per order priority', {dataset_id: ds.id, viz_type: 'bar', params: {version: 2, settings: {'cartesian.xAxis': 'orderpriority', 'cartesian.yMetrics': ['total_revenue']}, spec: {metrics: ['total_revenue'], dimensions: ['orderpriority'], columns: [], filters: [], orderby: [], row_limit: 1000, rollup_groups: []}}});
const other = await find('charts', 'Orders by priority');
let dash = await find('dashboards', 'My first dashboard');
if (!dash) {
  dash = must(await a.post(`${ws}/dashboards`, {name: 'My first dashboard'}), 'dashboard');
  const card = (id, x) => ({chart_id: id, card_type: 'chart', grid_col: x, grid_row: 0, size_x: 12, size_y: 8, options: {}});
  must(await a.put(`${ws}/dashboards/${dash.id}`, {name: 'My first dashboard', description: '', parameters: [], width: 'full', tabs: [], cards: [card(chart.id, 0), card(other.id, 12)]}), 'cards');
}
// The report is sent once and removed again: only its mail is needed, and the Reports list keeps the five of seed-alerts.mjs.
const old = await find('alerts', 'My first dashboard report');
if (old) must(await a.del(`${ws}/alerts/${old.id}`), 'remove the old report');
const r = must(await a.post(`${ws}/alerts`, {type: 'report', name: 'My first dashboard report', active: false, crontab: '0 8 * * 1', timezone: 'UTC', report_format: 'png', dashboard_id: dash.id, targets: [{kind: 'dashboard', object_id: dash.id}], email_subject: 'My first dashboard report', recipients: [{kind: 'email', config: {addresses: ['team@example.com']}}]}), 'report');
must(await a.post(`${ws}/alerts/${r.id}/run`), 'run the report');
must(await a.del(`${ws}/alerts/${r.id}`), 'remove the report');
console.log('get started seeded');
