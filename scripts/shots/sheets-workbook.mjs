// "Sheets": pictures of the workbook "Revenue 2026" and of the sheet "Weekly orders" with a connected table, from a real server and Trino.
// Needs TRINO_PORT: a Trino on 127.0.0.1 without a password (`http-server.process-forwarded=true`) with the tables of `iceberg.sales`
// below (made-up orders; a `memory` catalog with that name will do). Run with WORKERS=1. The connection, the person and the
// workbooks are made by the first shot; cleanUp() removes them. The shots `sheets-connected-*` need a server with
// EGRET_SHEETS__DOC_SCHEMA=2; the others are taken with 1, the default.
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
  demo.db = (await call(admin, base, 'POST', `/api/ws/${WS}/databases`, {name: `Warehouse ${randomBytes(2).toString('hex')}`, engine: 'trino', host: '127.0.0.1', port: Number(process.env.TRINO_PORT), options: {user: 'egret'}})).body.id;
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
const analysis = (active) => book(`analysis-${active}`, 'Revenue 2026', {schema: 1, active_tab: active, tabs: [
  {key: 't1', name: 'Orders', kind: 'data', source: from('revenue'), columns: Object.entries(label).map(([id, l]) => ({id, label: l, width: 130}))},
  {key: 'p1', name: 'Pivot 1', kind: 'pivot', viz: pivot({tab: 't1'})},
  {key: 'c1', name: 'Chart 1', kind: 'chart', viz: {source: {pivot: 'p1'}, viz_type: 'bar', filters: [], params: {version: 2, spec: spec(['region']), settings: {'cartesian.yMetrics': ['sum:amount'], 'cartesian.xAxis': 'region'}}}},
]});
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

export const shots = [
  shot('sheets-workbook-light', {width: 1180, height: 700}, revenue, async (page, file) => {
    await dataRows(page);
    await page.waitForTimeout(1500);
    await page.screenshot({path: file});
  }),
  shot('sheets-access-message-light', DESK, revenue, async (page, file) => {
    await page.getByText('You do not have access to').waitFor();
    await shoot(page, file, title(page), 272);
  }, (page) => page.route('**/tabs/t1/open', (route) => route.fulfill({status: 403, json: {error: 'You do not have access to sales.orders.', code: 'source_forbidden', object: 'sales.orders'}}))),
  shot('sheets-file-menu-io-light', DESK, revenue, async (page, file) => {
    await dataRows(page);
    const menu = page.getByRole('menuitem', {name: 'File', exact: true});
    await menu.click();
    await page.getByRole('menuitem', {name: /^Import file/}).waitFor();
    await shoot(page, file, page.locator('[data-name="shell-bars"]'), 472, 816, 2);
  }),
  shot('sheets-calc-dialog-autocomplete-light', DESK, revenue, async (page, file) => {
    await dataRows(page);
    await page.getByRole('menuitem', {name: 'Data', exact: true}).click();
    await page.getByRole('menuitem', {name: 'Columns…'}).or(page.getByRole('menuitemcheckbox', {name: 'Columns…'})).click();
    await page.getByRole('button', {name: 'Add calculated column'}).click();
    const dialog = page.getByRole('dialog', {name: 'Add calculated column'});
    await dialog.getByRole('textbox', {name: 'Formula'}).click();
    await page.keyboard.type('SU');
    await page.getByText('Adds numbers').waitFor();
    await page.waitForTimeout(500);
    const b = await dialog.boundingBox();
    await page.screenshot({path: file, clip: {x: b.x + b.width / 2 - 400, y: b.y - 28, width: 800, height: b.height + 60}});
  }),
  shot('sheets-conflict-light', DESK, revenue, async (page, file, id) => {
    await dataRows(page);
    await page.route(`**/sheets/${id}`, (route) => (route.request().method() === 'PUT' ? route.fulfill({status: 409, json: {error: 'The workbook changed', code: 'version_conflict', details: {current_version: 9}}}) : route.continue()));
    await title(page).fill('Revenue 2026 v2');
    await page.getByRole('button', {name: 'Reload'}).waitFor();
    await title(page).focus();
    await shoot(page, file, title(page), 345);
  }),
  shot('sheets-format-toolbar-390', {width: 390, height: 560}, budget, async (page, file) => {
    await page.locator('[data-name="sheet-tab-grid"] canvas').first().waitFor();
    await select(page, 'B3');
    await page.getByRole('button', {name: 'More', exact: true}).click();
    await page.getByRole('button', {name: 'Bold'}).waitFor();
    await page.waitForTimeout(700);
    await page.screenshot({path: file});
  }),
  shot('sheets-s3-pivot-768', {width: 768, height: 900}, () => analysis('p1'), async (page, file) => {
    await page.getByText('Grand totals').first().waitFor({state: 'attached'});
    await openEditor(page, 'Pivot table');
    await page.waitForTimeout(800);
    await page.screenshot({path: file});
  }, withSession),
  shot('sheets-s3-pivot-result-390', {width: 390, height: 844}, () => analysis('p1'), async (page, file) => {
    await page.getByText('Grand totals').first().waitFor({state: 'attached'});
    await openEditor(page, 'Pivot table');
    await page.waitForTimeout(800);
    await page.screenshot({path: file});
  }, withSession),
  shot('sheets-s3-chart-390', {width: 390, height: 844}, () => analysis('c1'), async (page, file) => {
    await page.getByRole('img', {name: /chart of/i}).first().waitFor();
    await openEditor(page, 'Chart');
    await page.waitForTimeout(1200);
    await page.screenshot({path: file});
  }, withSession),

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
