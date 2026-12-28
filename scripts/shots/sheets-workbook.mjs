// "Sheets": pictures of the workbook "Revenue 2026" and of the sheet "Weekly orders" with a connected table, from a real server and Trino.
// Needs TRINO_PORT: a Trino on TRINO_HOST (default 127.0.0.1, as the server sees it) without a password (`http-server.process-forwarded=true`) with the tables of `iceberg.sales`
// below (made-up orders; a `memory` catalog with that name will do). Run with WORKERS=1. The connection, the person and the
// workbooks are made by the first shot; cleanUp() removes them. Take them against a server with the default
// `sheets.doc_schema` (2).
//   orders      order_id, customer, region, amount, paid, order_date, created_at; 1,000,000 rows
//   customers   customer, region
//   revenue     order_id, region (some null), status, order_date in 2026, amount; 600 rows
//   open_orders order_id, region, status, total; 4,821 rows
import {randomBytes} from 'node:crypto';

const WS = 'default';
const API = `/api/v1/ws/${WS}/sheets`;
let demo = null;

async function call(ctx, base, method, path, data, headers = {}) {
  const csrf = (await ctx.storageState()).cookies.find((c) => c.name.endsWith('egret_csrf'))?.value ?? '';
  const res = await ctx.request.fetch(`${base}${path}`, {method, data, headers: {'X-Egret-CSRF': csrf, ...headers}});
  if (!res.ok()) throw new Error(`${method} ${path}: ${res.status()} ${await res.text()}`);
  const text = await res.text();
  return {body: text ? JSON.parse(text) : null, etag: res.headers().etag};
}
const linh = (method, path, data, headers) => call(demo.linh, demo.base, method, path, data, headers);

async function setUp({browser, base, session}) {
  if (demo) return;
  const admin = await browser.newContext({storageState: session});
  demo = {base, browser, admin, books: {}};
  demo.db = (await call(admin, base, 'POST', `/api/ws/${WS}/databases`, {name: `Warehouse ${randomBytes(2).toString('hex')}`, engine: 'trino', host: process.env.TRINO_HOST ?? '127.0.0.1', port: Number(process.env.TRINO_PORT), options: {user: 'egret'}})).body.id;
  const email = `linh.tran${randomBytes(3).toString('hex')}@egret.local`;
  const password = `Dm-${randomBytes(12).toString('hex')}`;
  demo.user = (await call(admin, base, 'POST', '/api/control-plane/users', {email, name: 'Linh Tran', password})).body.id;
  await call(admin, base, 'POST', `/api/ws/${WS}/members`, {principal_type: 'user', principal_id: demo.user, role: 'ws_editor'});
  demo.linh = await browser.newContext();
  const res = await demo.linh.request.post(`${base}/api/auth/login`, {data: {email, password}});
  if (!res.ok()) throw new Error(`login: ${res.status()}`);
}
export async function cleanUp() {
  if (!demo) return;
  const {admin, base} = demo;
  const quietly = (p) => p.catch((e) => console.warn(String(e)));
  for (const id of Object.values(demo.books)) await quietly(call(admin, base, 'POST', `${API}/${id}/trash`).then(() => call(admin, base, 'DELETE', `${API}/${id}`)));
  await quietly(call(admin, base, 'DELETE', `/api/control-plane/users/${demo.user}`));
  await quietly(call(admin, base, 'DELETE', `/api/ws/${WS}/databases/${demo.db}`));
  await demo.linh?.close();
  await admin.close();
  demo = null;
}

const from = (table) => ({type: 'table', database_id: demo.db, catalog: 'iceberg', schema: 'sales', table});
const label = {order_id: 'Order ID', region: 'Region', status: 'Status', order_date: 'Order date', amount: 'Amount'};
const spec = (dimensions, temporal = {}) => ({metrics: ['sum:amount'], dimensions, columns: [], filters: [], orderby: [], row_limit: 10000, rollup_groups: [], temporal_units: temporal});
const pivot = (source) => ({source, viz_type: 'pivot_table', filters: [], params: {version: 2, settings: {'pivot.rows': ['order_date'], 'pivot.cols': ['region'], 'pivot.metrics': ['sum:amount']}, spec: {...spec(['order_date', 'region'], {order_date: 'month'}), rollup_groups: [['order_date'], ['region']]}}});

/** A workbook by name, made once. */
async function book(key, name, doc, fill) {
  if (demo.books[key] === undefined) {
    demo.books[key] = (await linh('POST', API, {name, doc})).body.id;
    if (fill) await cells(demo.books[key], ...fill);
  }
  return demo.books[key];
}
async function cells(id, tab, ops) {
  const {etag} = await linh('GET', `${API}/${id}`);
  const {session} = (await linh('POST', `${API}/${id}/tabs/${tab}/open`)).body;
  await linh('POST', `${API}/${id}/tabs/${tab}/cells`, {session, ops}, {'If-Match': etag});
}
const put = (r0, c0, rows) => rows.flatMap((row, r) => row.flatMap((input, c) => (input === '' ? [] : [{op: 'set', r: r0 + r, c: c0 + c, input: String(input)}])));
const look = (r0, c0, r1, c1, style) => ({op: 'format', range: {r0, c0, r1, c1}, style});
const line = (r0, c0, r1, c1, preset, style) => ({op: 'borders', range: {r0, c0, r1, c1}, preset, side: {style, color: '#000000'}});

const revenue = () => book('revenue', 'Revenue 2026', {schema: 1, active_tab: 't1', tabs: [{key: 't1', name: 'Orders', kind: 'data', source: from('orders'), frozen: {columns: 1}}, {key: 't2', name: 'Customers', kind: 'data', source: from('customers')}]});
const budget = () => book('budget', 'Revenue 2026', {schema: 1, active_tab: 's1', tabs: [{key: 's1', name: 'Budget', kind: 'sheet'}]}, ['s1', [
  ...put(0, 0, [['Budget 2027'], ['Owner', 'Q1', 'Q2', 'Q3', 'Total'], ['Ana', 120, 135, 150, '=SUM(B3:D3)'], ['', 80, 95, -30, '=SUM(B4:D4)'], ['Binh', 200, 210, 220, '=SUM(B5:D5)'], ['', 60, 65, 70, '=SUM(B6:D6)'], ['Total', '=SUM(B3:B6)', '=SUM(C3:C6)', '=SUM(D3:D6)', '=SUM(E3:E6)']]),
  {op: 'merge', range: {r0: 0, c0: 0, r1: 0, c1: 4}, mode: 'all'}, {op: 'merge', range: {r0: 2, c0: 0, r1: 3, c1: 0}, mode: 'all'}, {op: 'merge', range: {r0: 4, c0: 0, r1: 5, c1: 0}, mode: 'all'},
  line(1, 0, 6, 4, 'all', 'thin'), line(1, 0, 1, 4, 'bottom', 'medium'),
  look(0, 0, 0, 4, {b: true, size: 12, color: '#ffffff', fill: '#1f3864', h: 'center'}), look(1, 0, 1, 4, {b: true, fill: '#e0e0e0'}), look(2, 0, 5, 0, {fill: '#fff59d', v: 'middle'}), look(6, 0, 6, 4, {b: true, fill: '#c8e6c9'}), look(3, 3, 3, 3, {color: '#c62828'}),
  {op: 'resize', cols: {0: 90, 1: 80, 2: 80, 3: 80, 4: 80}, rows: {}},
]]);
const TABLE = {type: 'table', id: 'o1', name: 'Orders', anchor: {r: 2, c: 0}, size: {rows: 8, cols: 4}};
const WIDE = {op: 'resize', cols: {0: 110, 1: 110, 2: 110, 3: 110, 4: 110, 5: 110, 6: 110}, rows: {}};
const weekly = (key = 'weekly', more = []) => book(key, 'Weekly orders', {schema: 2, active_tab: 's1', tabs: [{key: 's1', name: 'Plan', kind: 'sheet', objects: [{...TABLE, source: from('open_orders')}, ...more]}]}, ['s1', [...put(0, 0, [['Orders to check this week']]), look(0, 0, 0, 0, {b: true}), WIDE]]);
const pivoted = () => book('pivoted', 'Weekly orders', {schema: 2, active_tab: 's1', tabs: [{key: 's1', name: 'Plan', kind: 'sheet', objects: [
  {type: 'pivot', id: 'p1', name: 'Pivot 1', anchor: {r: 2, c: 0}, styles: [{part: 'header', style: {b: true}}, {part: 'grand_total', style: {b: true}}, {part: 'values', style: {num_fmt: '#,##0'}}], viz: {source: {tab: 'o1'}, viz_type: 'pivot_table', filters: [], params: {version: 2, settings: {'pivot.rows': ['region'], 'pivot.cols': ['status'], 'pivot.metrics': ['sum:total']}, spec: {...spec(['region', 'status']), metrics: ['sum:total'], rollup_groups: [['region'], ['status']]}}}},
]}, {key: 's2', name: 'Data', kind: 'sheet', objects: [{...TABLE, anchor: {r: 0, c: 0}, source: from('open_orders')}]}]}, ['s1', [...put(0, 0, [['Open orders by region']]), look(0, 0, 0, 0, {b: true}), ...put(2, 6, [['Share of North'], ['=E5/E8']]), look(2, 6, 2, 6, {b: true}), look(3, 6, 3, 6, {num_fmt: '0.0%'}), {op: 'resize', cols: {0: 110, 1: 110, 2: 110, 3: 110, 4: 110, 5: 60, 6: 120}, rows: {}}]]);

/** A chart beside the table it reads. */
const charted = () => book('charted', 'Weekly orders', {schema: 2, active_tab: 's1', tabs: [{key: 's1', name: 'Plan', kind: 'sheet', objects: [
  {...TABLE, anchor: {r: 2, c: 0}, source: from('open_orders')},
  {type: 'chart', id: 'c1', name: 'Open orders by region', anchor: {r: 2, c: 4}, px: {w: 400, h: 280}, viz: {source: {tab: 'o1'}, viz_type: 'bar', filters: [], params: {version: 2, spec: {...spec(['region']), metrics: ['sum:total']}, settings: {'cartesian.yMetrics': ['sum:total'], 'cartesian.xAxis': 'region'}}}},
]}]}, ['s1', [...put(0, 0, [['Orders to check this week']]), look(0, 0, 0, 0, {b: true}), {op: 'resize', cols: {0: 90, 1: 90, 2: 90, 3: 90}, rows: {}}]]);

const nameBox = (page) => page.getByRole('textbox', {name: 'Name box'});
const title = (page) => page.getByRole('textbox', {name: 'Workbook name'});
const table = (page) => page.locator('[data-object-id="o1"]');
async function select(page, address) {
  await nameBox(page).fill(address);
  await nameBox(page).press('Enter');
  await page.waitForTimeout(300);
}
/** `height` px from the top of `from`, across the workbook. */
async function shoot(page, file, from_, height, width = 816, up = 8) {
  await page.waitForTimeout(700);
  const x = (await page.locator('[data-name="shell-bars"]').boundingBox()).x - 8;
  await page.screenshot({path: file, clip: {x, y: (await from_.boundingBox()).y - up, width: Math.min(width, page.viewportSize().width - x), height}});
}
const shot = (name, viewport, make, take, before) => ({
  id: `sheets/${name}`,
  capture: async (env) => {
    await setUp(env);
    const id = await make();
    const ctx = await env.browser.newContext({viewport, deviceScaleFactor: 2, colorScheme: 'light', timezoneId: 'UTC', storageState: await demo.linh.storageState()});
    try {
      await ctx.addInitScript(() => localStorage.setItem('egret-theme', 'light'));
      const page = await ctx.newPage();
      page.setDefaultTimeout(60000);
      await before?.(page, id);
      await page.goto(`${demo.base}/explore/${WS}/sheets/${id}`, {waitUntil: 'domcontentloaded'});
      await title(page).waitFor();
      await take(page, env.file, id);
      // Nobody is left in control of the workbook for the next picture.
      const done = page.getByRole('button', {name: 'Done editing'});
      if (await done.isVisible()) await done.click().then(() => done.waitFor({state: 'hidden'})).catch(() => {});
    } finally {
      await ctx.close();
    }
  },
});
const DESK = {width: 1100, height: 900};
const dataRows = (page) => page.getByText('1,000,000 rows').waitFor();
/** A `memory` catalog keeps no snapshots, so a tab opens without a session, and pivot and chart tabs wait for one. */
const withSession = (page) => page.route('**/tabs/*/open', async (route) => {
  const res = await route.fetch();
  const body = await res.json();
  await route.fulfill({response: res, json: {...body, session: body.session ?? ''}});
});
const openEditor = async (page, name) => {
  if (await page.getByRole('complementary', {name}).isVisible()) return;
  await page.getByRole('menuitem', {name: 'View', exact: true}).click();
  await page.getByRole('menuitem', {name: 'Pivot or chart editor'}).or(page.getByRole('menuitemcheckbox', {name: 'Pivot or chart editor'})).click();
  await page.getByRole('complementary', {name}).waitFor();
};

// The first pictures of the docs: tables, pivots and charts on sheets (format 2).
const columns = Object.entries(label).map(([id, l]) => ({id, label: l, width: 120}));
const orders = (anchor, rows = 20) => ({type: 'table', id: 'o1', name: 'Orders', anchor, size: {rows, cols: 5}, source: from('revenue'), columns});
const sheet = (key, name, objects) => ({key, name, kind: 'sheet', objects});
const widths = (cols) => ({op: 'resize', cols, rows: {}});
const bar = (id, name, anchor, px, source) => ({type: 'chart', id, name, anchor, px, viz: {source, viz_type: 'bar', filters: [], params: {version: 2, spec: spec(['region']), settings: {'cartesian.yMetrics': ['sum:amount'], 'cartesian.xAxis': 'region'}}}});
const byStatus = {source: {tab: 'o1'}, viz_type: 'pivot_table', filters: [], params: {version: 2, settings: {'pivot.rows': ['region'], 'pivot.cols': ['status'], 'pivot.metrics': ['sum:amount']}, spec: {...spec(['region', 'status']), rollup_groups: [['region'], ['status']]}}};
const openLabels = {order_id: 'Order ID', region: 'Region', status: 'Status', total: 'Total'};
const openSpec = (dimensions) => ({...spec(dimensions), metrics: ['sum:total']});
const overview = () => book('overview', 'Orders 2026', {schema: 2, active_tab: 's1', tabs: [sheet('s1', 'Overview', [
  {type: 'table', id: 'o1', name: 'Orders', anchor: {r: 2, c: 0}, size: {rows: 20, cols: 4}, source: from('open_orders'), columns: Object.entries(openLabels).map(([id, l]) => ({id, label: l, width: id === 'order_id' ? 120 : 100}))},
  {type: 'pivot', id: 'p1', name: 'Pivot 1', anchor: {r: 2, c: 5}, styles: [{part: 'header', style: {b: true}}, {part: 'grand_total', style: {b: true}}, {part: 'values', style: {num_fmt: '#,##0'}}], viz: {source: {tab: 'o1'}, viz_type: 'pivot_table', filters: [], params: {version: 2, settings: {'pivot.rows': ['region'], 'pivot.cols': ['status'], 'pivot.metrics': ['sum:total']}, spec: {...openSpec(['region', 'status']), rollup_groups: [['region'], ['status']]}}}},
  {type: 'chart', id: 'c1', name: 'Open orders by region', anchor: {r: 10, c: 5}, px: {w: 470, h: 236}, viz: {source: {tab: 'o1'}, viz_type: 'bar', filters: [], params: {version: 2, spec: openSpec(['region']), settings: {'cartesian.yMetrics': ['sum:total'], 'cartesian.xAxis': 'region'}}}},
])]}, ['s1', [...put(0, 0, [['Open orders by region and status']]), look(0, 0, 0, 0, {b: true, size: 12}), widths({0: 120, 1: 100, 2: 100, 3: 100, 4: 24, 5: 110, 6: 90, 7: 90, 8: 90, 9: 90})]]);
/** A pivot, and a chart built on it, each on a sheet of its own. */
const analysis = (key, active) => book(key, 'Revenue 2026', {schema: 2, active_tab: active, tabs: [
  sheet('s1', 'Orders', [orders({r: 0, c: 0})]),
  sheet('s2', 'Pivot', [{type: 'pivot', id: 'p1', name: 'Pivot 1', anchor: {r: 0, c: 0}, styles: [{part: 'header', style: {b: true}}, {part: 'grand_total', style: {b: true}}], viz: pivot({tab: 'o1'})}]),
  sheet('s3', 'Chart', [bar('c1', 'Chart 1', {r: 1, c: 0}, {w: 500, h: 360}, {pivot: 'p1'})]),
]});
const plan = () => book('plan', 'Plan 2026', {schema: 2, active_tab: 's1', tabs: [sheet('s1', 'Plan', [])]}, ['s1', [...put(0, 0, [['Month', 'Plan', 'Actual'], ['2026-01', 40000, 41200], ['2026-02', 42000, 40100], ['2026-03', 45000, 47900], ['2026-04', 47000, 46300], ['2026-05', 50000, 52800], ['2026-06', 52000, 51100]]), look(0, 0, 0, 2, {b: true})]]);
const twoSheets = () => book('two', 'Revenue 2026', {schema: 2, active_tab: 's1', tabs: [
  sheet('s1', 'Orders', [orders({r: 0, c: 0})]),
  sheet('s2', 'Customers', [{type: 'table', id: 'o2', name: 'Customers', anchor: {r: 0, c: 0}, size: {rows: 9, cols: 2}, source: from('customers')}]),
]});

const WIDE_DESK = {width: 1440, height: 900};
const formulaBar = (page) => page.locator('[data-name="sheet-formula-bar"]');
const panel = (page, name = 'Pivot table') => page.getByRole('complementary', {name});
const pivotReady = (page) => page.getByText('Grand totals').first().waitFor({state: 'attached'});
/** The pivot's editor, opened from a cell inside the pivot. */
async function editPivot(page) {
  await pivotReady(page);
  await select(page, 'B4');
  await openEditor(page, 'Pivot table');
  await page.waitForTimeout(800);
}
async function percent(page) {
  await panel(page).getByRole('button', {name: 'Options for Sum of Amount'}).click();
  await page.getByRole('combobox').filter({hasText: 'Value'}).click();
  await page.getByRole('option', {name: '% of grand total'}).click();
  await page.keyboard.press('Escape');
  await page.getByText('%').first().waitFor({state: 'attached'});
  await page.waitForTimeout(1500);
}
/** The workbook from the formula bar down to the sheet tabs, and the panel beside it. */
async function frame(page, file) {
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1200);
  const top = (await formulaBar(page).boundingBox());
  const bottom = await page.locator('[data-name="bottom-bar"]').boundingBox();
  await page.screenshot({path: file, clip: {x: bottom.x - 8, y: top.y - 4, width: bottom.width + 16, height: bottom.y + bottom.height - top.y + 10}});
}
const WINDOW = {width: 1180, height: 900};
const TALL = {width: 1180, height: 1100};

export const shots = [
  shot('sheets-workbook-light', WIDE_DESK, overview, async (page, file) => {
    await table(page).getByText('4,821 rows').waitFor();
    await pivotReady(page);
    await page.getByRole('img', {name: /chart of/i}).first().waitFor();
    await page.waitForTimeout(2500);
    await page.screenshot({path: file});
  }),
  shot('sheets-s3-pivot-light', WINDOW, () => analysis('pivot', 's2'), async (page, file) => {
    await editPivot(page);
    await percent(page);
    await frame(page, file);
  }),
  shot('sheets-s3-pivot-drag-light', TALL, () => analysis('drag', 's2'), async (page, file) => {
    await editPivot(page);
    const handle = panel(page).getByRole('button', {name: 'Drag Status'});
    const h = await handle.boundingBox();
    const zone = await panel(page).getByRole('button', {name: 'Add Count of rows'}).boundingBox();
    await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2);
    await page.mouse.down();
    await page.mouse.move(h.x - 20, h.y + 30, {steps: 5});
    await page.mouse.move(zone.x + 90, zone.y + 4, {steps: 15});
    for (let i = 0; i < 3; i++) {
      await page.waitForTimeout(500);
      const now = await panel(page).getByRole('button', {name: 'Add Count of rows'}).boundingBox();
      await page.mouse.move(now.x + 90 + i, now.y + 4, {steps: 4});
    }
    const top = await formulaBar(page).boundingBox();
    const bottom = await page.locator('[data-name="bottom-bar"]').boundingBox();
    await page.screenshot({path: file, clip: {x: bottom.x - 8, y: top.y - 4, width: bottom.width + 16, height: bottom.y + bottom.height - top.y + 10}});
    await page.keyboard.press('Escape');
    await page.mouse.up();
  }),
  shot('sheets-s3-pivot-value-menu-open-light', TALL, () => analysis('menu', 's2'), async (page, file) => {
    await editPivot(page);
    await panel(page).getByRole('button', {name: 'Options for Sum of Amount'}).click();
    await page.getByRole('combobox').filter({hasText: 'Value'}).click();
    await page.getByRole('option', {name: '% of grand total'}).waitFor();
    await frame(page, file);
  }),
  shot('sheets-s3-pivot-totals-light', TALL, () => analysis('totals', 's2'), async (page, file) => {
    await editPivot(page);
    await panel(page).getByRole('button', {name: 'Totals'}).click();
    await page.getByRole('switch', {name: /Show row totals/}).waitFor();
    await frame(page, file);
  }),
  shot('sheets-s3-chart-pivot-light', WINDOW, () => analysis('chart', 's3'), async (page, file) => {
    const chart = page.locator('[data-object-id="c1"]');
    await chart.getByRole('img', {name: /chart of/i}).first().waitFor();
    await chart.locator('[data-name="chart-bar"]').dblclick({position: {x: 60, y: 12}});
    await panel(page, 'Chart').getByRole('textbox', {name: 'Title'}).waitFor();
    await frame(page, file);
  }),
  shot('sheets-s3-chart-range-light', {width: 1440, height: 940}, plan, async (page, file) => {
    await page.locator('[data-name="sheet-tab-grid"] canvas').first().waitFor();
    await page.waitForTimeout(1500);
    await select(page, 'A1:C7');
    await page.getByRole('menuitem', {name: 'Insert', exact: true}).click();
    await page.getByRole('menuitem', {name: /^Chart/}).click();
    const editor = panel(page, 'Chart');
    await editor.waitFor();
    await editor.getByRole('combobox').filter({hasText: 'Pick a dimension'}).click();
    await page.getByRole('option', {name: 'Month'}).click();
    for (const column of ['Plan', 'Actual']) {
      await editor.getByRole('button', {name: 'add y-axis'}).click();
      await page.locator('[data-radix-popper-content-wrapper]').getByRole('button', {name: `Sum of ${column} sum:${column}`}).click();
      await page.keyboard.press('Escape');
    }
    await page.getByRole('img', {name: /chart of/i}).first().waitFor();
    const grid = await page.locator('[data-name="sheet-tab-grid"]').boundingBox();
    await page.mouse.move(grid.x + grid.width / 2, grid.y + grid.height - 40);
    await page.mouse.wheel(-3000, 0);
    await page.waitForTimeout(700);
    // Below the cells it reads, where all of it shows beside the editor.
    const head = await page.locator('[data-object-id]').first().boundingBox();
    await page.mouse.move(head.x + 120, head.y + 14);
    await page.mouse.down();
    await page.mouse.move(grid.x + 46 + 120, head.y + 14 + 8 * 21, {steps: 12});
    await page.mouse.up();
    await frame(page, file);
  }),
  shot('sheets-tab-menu-light', {width: 1100, height: 800}, twoSheets, async (page, file) => {
    await table(page).getByText('600 rows').waitFor();
    await page.waitForTimeout(1500);
    await page.getByRole('tab', {name: 'Customers'}).click({button: 'right'});
    await page.getByRole('menuitem', {name: 'Rename'}).waitFor();
    await page.waitForTimeout(700);
    const bottom = await page.locator('[data-name="bottom-bar"]').boundingBox();
    const menu = await page.getByRole('menu').boundingBox();
    const y = Math.min((await formulaBar(page).boundingBox()).y - 4, menu.y - 10);
    await page.screenshot({path: file, clip: {x: bottom.x - 8, y, width: 824, height: bottom.y + bottom.height - y + 6}});
  }),
  shot('sheets-toolbar-light', WIDE_DESK, twoSheets, async (page, file) => {
    await table(page).getByText('600 rows').waitFor();
    await page.waitForTimeout(1500);
    const menu = await page.getByRole('menuitem', {name: 'File', exact: true}).boundingBox();
    const bars = await page.locator('[data-name="shell-bars"]').boundingBox();
    const formula = await formulaBar(page).boundingBox();
    await page.screenshot({path: file, clip: {x: bars.x - 4, y: menu.y - 6, width: Math.min(1100, bars.width + 8), height: formula.y - menu.y + 4}});
  }),
  shot('sheets-s3-pivot-768', {width: 768, height: 900}, () => analysis('p768', 's2'), async (page, file) => {
    await panel(page).waitFor();
    await page.waitForTimeout(2500);
    await page.screenshot({path: file});
  }),
  shot('sheets-s3-pivot-result-390', {width: 390, height: 844}, () => analysis('p390', 's2'), async (page, file) => {
    await page.locator('[data-name="sheet-tab-grid"] canvas').first().waitFor();
    await pivotReady(page);
    await page.waitForTimeout(1500);
    await page.screenshot({path: file});
  }),
  shot('sheets-s3-chart-390', {width: 390, height: 844}, () => analysis('c390', 's3'), async (page, file) => {
    await page.locator('[data-object-id="c1"]').getByRole('img', {name: /chart of/i}).first().waitFor();
    await page.waitForTimeout(1500);
    await page.screenshot({path: file});
  }),
  shot('sheets-connected-formula-light', DESK, weekly, async (page, file) => {
    await table(page).getByText('4,821 rows').waitFor();
    await select(page, 'F4');
    await page.keyboard.type('=SUM(');
    const b = await table(page).boundingBox();
    await page.mouse.click(b.x + 3 * 110 + 60, b.y + 31);
    await page.waitForTimeout(400);
    await shoot(page, file, page.locator('[data-name="sheet-formula-bar"]'), 330);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  }),
  shot('sheets-connected-move-light', DESK, weekly, async (page, file) => {
    await table(page).getByText('4,821 rows').waitFor();
    const b = await table(page).boundingBox();
    await page.mouse.move(b.x + 160, b.y + 10);
    await page.mouse.down();
    await page.mouse.move(b.x + 260, b.y + 40, {steps: 6});
    await page.mouse.move(b.x + 160 + 225, b.y + 10 + 64, {steps: 8});
    await shoot(page, file, page.locator('[data-name="sheet-formula-bar"]'), 370);
    await page.keyboard.press('Escape');
    await page.mouse.up();
  }),
  shot('sheets-connected-extract-light', DESK, weekly, async (page, file) => {
    await table(page).getByText('4,821 rows').waitFor();
    await page.getByRole('button', {name: 'Actions for Orders'}).click();
    await page.getByRole('menuitem', {name: 'Extract to cells…'}).click();
    const dialog = page.getByRole('dialog', {name: 'Extract Orders to cells'});
    await dialog.getByRole('textbox', {name: 'First cell'}).fill('F3');
    await dialog.getByText('4,821 rows and 4 columns').waitFor();
    await dialog.getByRole('checkbox', {name: /cannot tell whether/}).click();
    await page.waitForTimeout(700);
    const b = await dialog.boundingBox();
    await page.screenshot({path: file, clip: {x: b.x - 20, y: b.y - 20, width: b.width + 40, height: b.height + 40}});
  }),
  shot('sheets-connected-row-comment-light', DESK, async () => {
    const fresh = demo.books.commented === undefined;
    const id = await weekly('commented');
    if (fresh) await linh('PUT', `${API}/${id}/tables/o1/row-key`, {columns: ['order_id']});
    return id;
  }, async (page, file) => {
    await table(page).getByText('4,821 rows').waitFor();
    const b = await table(page).boundingBox();
    await page.waitForTimeout(1500); // the rows come after their count, and the menu needs them
    const row = {x: b.x + 160, y: b.y + 42 + 2 * 21 + 10};
    await page.mouse.click(row.x, row.y);
    await page.mouse.click(row.x, row.y, {button: 'right'});
    await page.getByRole('menuitem', {name: 'Comment on this row'}).click();
    const box = page.getByRole('textbox', {name: /^Comment on Orders, order_id/});
    await box.fill('Customer asked for a new address. Hold this one.');
    await page.getByRole('button', {name: 'Comment', exact: true}).click();
    await page.locator('[data-thread-id]', {hasText: 'Hold this one'}).waitFor();
    await shoot(page, file, title(page), 640);
  }),
  shot('sheets-connected-pivot-light', DESK, pivoted, async (page, file) => {
    await page.waitForTimeout(4000);
    await select(page, 'B6');
    await shoot(page, file, page.locator('[data-name="sheet-formula-bar"]'), 330);
  }),
  shot('sheets-connected-chart-light', {width: 1440, height: 900}, charted, async (page, file) => {
    const chart = page.locator('[data-object-id="c1"]');
    await chart.getByRole('img', {name: /chart of/i}).first().waitFor();
    await chart.locator('[data-name="chart-bar"]').dblclick({position: {x: 60, y: 12}});
    await page.getByRole('complementary', {name: 'Chart'}).getByRole('textbox', {name: 'Title'}).waitFor();
    await page.waitForTimeout(1200);
    await shoot(page, file, page.locator('[data-name="sheet-formula-bar"]'), 480, 1152);
  }),
  shot('sheets-chart-own-sheet-light', {width: 1440, height: 900}, charted, async (page, file) => {
    const menu = page.getByRole('button', {name: 'Actions for Open orders by region'});
    await page.locator('[data-object-id="c1"]').getByRole('img', {name: /chart of/i}).first().waitFor();
    await menu.click();
    await page.getByRole('menuitem', {name: 'Move to own sheet'}).click();
    await page.locator('[data-name="chart-sheet"]').getByRole('img', {name: /chart of/i}).first().waitFor();
    await menu.click();
    await page.waitForTimeout(1200);
    await page.locator('[data-name="workbook-grid-area"]').scrollIntoViewIfNeeded();
    const area = await page.locator('[data-name="workbook-grid-area"]').boundingBox();
    const bar = await page.locator('[data-name="bottom-bar"]').boundingBox();
    await page.screenshot({path: file, clip: {x: area.x - 8, y: area.y - 8, width: area.width + 16, height: bar.y + bar.height - area.y + 8}});
    await page.keyboard.press('Escape');
    await menu.click();
    await page.getByRole('menuitem', {name: 'Move back to Plan'}).click();
    await page.locator('[data-name="sheet-tab-grid"]').waitFor();
  }),
  shot('sheets-chart-data-light', {width: 1440, height: 900}, charted, async (page, file) => {
    await page.locator('[data-object-id="c1"]').getByRole('img', {name: /chart of/i}).first().waitFor();
    await page.getByRole('button', {name: 'Actions for Open orders by region'}).click();
    await page.getByRole('menuitem', {name: 'Show data'}).click();
    const dialog = page.getByRole('dialog', {name: 'Data of Open orders by region'});
    await dialog.getByRole('table').waitFor();
    await page.waitForTimeout(600);
    await dialog.screenshot({path: file});
    await page.keyboard.press('Escape');
  }),
];
