// "Objects on a sheet": a connected table inserted, filled, sorted and filtered, at twice the pixel density.
// Needs a server run with EGRET_SHEETS__DOC_SCHEMA=2 and a Trino with the `tpch` sample catalog (the trinodb/trino image has it) that the
// server reaches at TPCH_HOST:TPCH_PORT. The first shot adds the connection "Warehouse" and an editor, Linh Tran; each shot makes its own workbook. cleanUp() removes them.
// Run with WORKERS=1: BASE=… TPCH_PORT=… node scripts/screenshots.mjs $(node -e "import('./scripts/shots/sheets-object-tables.mjs').then(m=>console.log(m.shots.map(s=>s.id).join(' ')))")
import {randomBytes} from 'node:crypto';

const WS = 'default';
const API = `/api/v1/ws/${WS}/sheets`;
const WIDTH = 808;
let demo = null;

const COLUMNS = [
  {id: 'orderkey', label: 'Order', width: 110},
  {id: 'custkey', hidden: true, width: 110},
  {id: 'orderstatus', label: 'Status', width: 110},
  {id: 'totalprice', label: 'Total', width: 110},
  {id: 'orderdate', label: 'Date', width: 110},
  {id: 'orderpriority', label: 'Priority', width: 110},
  ...['clerk', 'shippriority', 'comment'].map((id) => ({id, hidden: true, width: 110})),
];
const source = (table) => ({type: 'table', database_id: demo.db, catalog: 'tpch', schema: 'tiny', table});
const orders = (over = {}) => ({type: 'table', id: 'o1', name: 'Orders', anchor: {r: 3, c: 0}, size: {rows: 10, cols: 5}, source: source('orders'), columns: COLUMNS, sort: [{column: 'orderkey', dir: 'asc'}], ...over});

async function call(method, path, data, headers = {}, ctx = demo.ctx) {
  const csrf = (await ctx.storageState()).cookies.find((c) => c.name.endsWith('egret_csrf'))?.value ?? '';
  const res = await ctx.request.fetch(`${demo.base}${path}`, {method, data, headers: {'X-Egret-CSRF': csrf, ...headers}});
  if (!res.ok()) throw new Error(`${method} ${path}: ${res.status()} ${await res.text()}`);
  const text = await res.text();
  return {body: text ? JSON.parse(text) : null, etag: res.headers().etag};
}
async function setUp({browser, base, session}) {
  if (demo) return;
  const admin = await browser.newContext({storageState: session});
  demo = {base, admin, made: []};
  const asAdmin = (method, path, data) => call(method, path, data, {}, admin);
  demo.db = (await asAdmin('POST', `/api/ws/${WS}/databases`, {name: 'Warehouse', engine: 'trino', host: process.env.TPCH_HOST ?? '127.0.0.1', port: Number(process.env.TPCH_PORT ?? 8080), options: {user: 'egret'}})).body.id;
  const email = `linh-${randomBytes(3).toString('hex')}@egret.local`;
  const password = `Dm-${randomBytes(12).toString('hex')}`;
  demo.user = (await asAdmin('POST', '/api/control-plane/users', {email, name: 'Linh Tran', password})).body.id;
  await asAdmin('POST', `/api/ws/${WS}/members`, {principal_type: 'user', principal_id: demo.user, role: 'ws_editor'});
  demo.ctx = await browser.newContext({viewport: {width: 1100, height: 1000}, deviceScaleFactor: 2, colorScheme: 'light'});
  await demo.ctx.addInitScript(() => localStorage.setItem('egret-theme', 'light'));
  const res = await demo.ctx.request.post(`${base}/api/auth/login`, {data: {email, password}});
  if (!res.ok()) throw new Error(`login: ${res.status()}`);
}
export async function cleanUp() {
  if (!demo) return;
  for (const id of demo.made) await call('POST', `${API}/${id}/trash`).then(() => call('DELETE', `${API}/${id}`)).catch((e) => console.warn(String(e)));
  for (const path of [`/api/ws/${WS}/databases/${demo.db}`, `/api/control-plane/users/${demo.user}`]) await call('DELETE', path, undefined, {}, demo.admin).catch((e) => console.warn(String(e)));
  await demo.ctx?.close();
  await demo.admin.close();
  demo = null;
}

/** A sheet with a title over the place of the table, and these objects. `before`: what is set on it before it is opened. */
async function workbook(objects, before = async () => {}) {
  const id = (await call('POST', API, {name: 'Orders review', doc: {schema: 1, active_tab: 's1', tabs: [{key: 's1', name: 'Review', kind: 'sheet'}]}})).body.id;
  demo.made.push(id);
  const {etag} = await call('GET', `${API}/${id}`);
  const ops = [
    {op: 'set', r: 0, c: 0, input: 'Orders to check'},
    {op: 'format', range: {r0: 0, c0: 0, r1: 0, c1: 0}, style: {b: true, size: 14}},
    {op: 'set', r: 1, c: 0, input: 'Reviewed by'},
    {op: 'set', r: 1, c: 1, input: 'Linh'},
    {op: 'resize', cols: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((c) => [c, 110])), rows: {0: 30}},
    ...objects.map((object) => ({op: 'object_insert', object})),
  ];
  await call('POST', `${API}/${id}/tabs/s1/cells`, {session: null, ops}, {'If-Match': etag});
  await before(id);
  return open(id);
}
/** Data > Table options… on the only table of the sheet. */
async function openPane(page) {
  await rows(page, '15,000 rows');
  const b = await box(page).boundingBox();
  await page.mouse.click(b.x + 40, b.y + 52);
  await page.getByRole('menuitem', {name: 'Data', exact: true}).click();
  await page.getByRole('menuitem', {name: /^Table options/}).click();
  const pane = page.getByRole('complementary', {name: 'Table options'});
  await pane.getByRole('button', {name: 'Options for Order', exact: true}).waitFor();
  return pane;
}
async function open(id) {
  const page = await demo.ctx.newPage();
  await page.goto(`${demo.base}/explore/${WS}/sheets/${id}`, {waitUntil: 'domcontentloaded'});
  await page.locator('canvas[data-testid="data-grid-canvas"]').first().waitFor();
  return page;
}
const box = (page) => page.locator('[data-object-id="o1"]');
const rows = (page, text) => box(page).getByText(text).waitFor({timeout: 30000});
/** From the workbook's name down, `height` px high. */
async function shoot(page, file, height) {
  await page.waitForTimeout(900);
  const left = (await page.locator('[data-name="workbook-grid-area"]').boundingBox()).x - 9;
  const top = (await page.locator('input[aria-label="Workbook name"]').boundingBox()).y - 7;
  await page.screenshot({path: file, clip: {x: left, y: top, width: Math.min(WIDTH, 1100 - left), height}});
}
async function shootDialog(page, file) {
  await page.waitForTimeout(700);
  const d = await page.getByRole('dialog').boundingBox();
  await page.screenshot({path: file, clip: {x: d.x - 30, y: d.y - 30, width: d.width + 60, height: d.height + 60}});
}
async function goTo(page, at) {
  const name = page.getByRole('textbox', {name: 'Name box'});
  await name.fill(at);
  await name.press('Enter');
}
async function askPivot(page, at) {
  await goTo(page, at);
  await page.getByRole('menuitem', {name: 'Insert', exact: true}).click();
  await page.getByRole('menuitem', {name: 'Pivot table'}).click();
  return page.getByRole('dialog');
}
async function insertDialog(page, at, table) {
  await goTo(page, at);
  await page.getByRole('menuitem', {name: 'Insert', exact: true}).click();
  await page.getByRole('menuitem', {name: 'Connected table…'}).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', {name: 'Database'}).click();
  await page.getByRole('option', {name: 'Warehouse'}).click();
  for (const [field, text] of [['Catalog', 'tpch'], ['Schema', 'tiny'], ['Table', table]]) await dialog.getByRole('textbox', {name: field, exact: true}).fill(text);
  return dialog;
}
/** Right click on the header of the table's column. */
async function header(page, col) {
  const b = await box(page).boundingBox();
  await page.mouse.click(b.x + col * 110 + 40, b.y + 31, {button: 'right'});
  await page.getByRole('menu').waitFor();
}
const shot = (name, take) => ({
  id: `sheets/${name}`,
  capture: async (env) => {
    await setUp(env);
    await take(env.file);
    for (const p of demo.ctx.pages()) await p.close({runBeforeUnload: false});
  },
});

export const shots = [
  shot('sheets-object-table-light', async (file) => {
    const page = await workbook([orders({filters: [{column: 'orderstatus', op: 'eq', values: ['O']}], sort: [{column: 'totalprice', dir: 'desc'}]})]);
    await rows(page, /^[\d,]+ rows$/);
    await shoot(page, file, 520);
  }),
  shot('sheets-object-insert-light', async (file) => {
    const page = await workbook([]);
    await insertDialog(page, 'A4', 'orders');
    await shootDialog(page, file);
  }),
  shot('sheets-object-insert-refused-light', async (file) => {
    const page = await workbook([orders()]);
    await rows(page, '15,000 rows');
    const dialog = await insertDialog(page, 'A10', 'customer');
    await dialog.getByRole('button', {name: 'Insert', exact: true}).click();
    await dialog.getByRole('alert').waitFor();
    await shootDialog(page, file);
  }),
  shot('sheets-object-column-menu-light', async (file) => {
    const page = await workbook([orders()]);
    await rows(page, '15,000 rows');
    await header(page, 2);
    await shoot(page, file, 590);
  }),
  shot('sheets-object-actions-light', async (file) => {
    const page = await workbook([orders()]);
    await rows(page, '15,000 rows');
    await box(page).locator('canvas [role="gridcell"]').filter({hasText: /\d/}).first().waitFor({state: 'attached'});
    await box(page).getByRole('button', {name: 'Actions for Orders'}).click();
    await page.getByRole('menuitem', {name: 'Fill the sheet'}).waitFor();
    await shoot(page, file, 680);
  }),
  shot('sheets-object-options-light', async (file) => {
    const page = await workbook([orders()]);
    await openPane(page);
    await shoot(page, file, 640);
  }),
  shot('sheets-object-refresh-light', async (file) => {
    const page = await workbook([orders()], async (id) => {
      await call('PUT', `${API}/${id}/refresh`, {mode: 'scheduled', enabled: true, schedule: {cadence: 'daily', minute: 0, hour: 8, weekday: null, timezone: 'Asia/Bangkok'}});
      await call('POST', `${API}/${id}/refresh/run`);
    });
    const pane = await openPane(page);
    const section = pane.getByRole('region', {name: 'Refresh'});
    await section.getByText(/^Succeeded/).waitFor();
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await section.screenshot({path: file});
  }),
  shot('sheets-object-status-light', async (file) => {
    const page = await workbook([orders()]);
    // Wide enough for all the figures.
    await page.setViewportSize({width: 1480, height: 760});
    await rows(page, '15,000 rows');
    const b = await box(page).boundingBox();
    await page.mouse.click(b.x + 2 * 110 + 40, b.y + 42 + 10);
    for (const _ of [1, 2]) await page.keyboard.press('Shift+ArrowDown');
    await page.locator('[data-name="sheet-status-bar"]').getByText('Max').waitFor({timeout: 30000});
    await page.waitForTimeout(900);
    const top = (await page.locator('[data-name="sheet-cell-address"]').boundingBox()).y - 9;
    const bar = await page.locator('[data-name="bottom-bar"]').boundingBox();
    await page.screenshot({path: file, clip: {x: bar.x - 1, y: top, width: bar.width + 2, height: bar.y + bar.height + 1 - top}});
  }),
  shot('sheets-object-filled-light', async (file) => {
    const id = (await call('POST', API, {name: 'Orders review', doc: {schema: 1, active_tab: 't1', tabs: [{key: 't1', name: 'Orders', kind: 'data', source: source('orders'), columns: COLUMNS, sort: [{column: 'orderkey', dir: 'asc'}]}]}})).body.id;
    demo.made.push(id);
    const page = await open(id);
    await page.getByText('15,000 rows').first().waitFor({timeout: 30000});
    await page.getByRole('menuitem', {name: 'Data', exact: true}).click();
    await page.getByRole('menuitem', {name: 'Show as a table in the sheet'}).waitFor();
    await shoot(page, file, 520);
  }),
  shot('sheets-object-pivot-insert-light', async (file) => {
    const page = await workbook([orders()]);
    await rows(page, '15,000 rows');
    await askPivot(page, 'G4');
    await shootDialog(page, file);
  }),
  shot('sheets-object-pivot-light', async (file) => {
    const page = await workbook([orders()]);
    await rows(page, '15,000 rows');
    const dialog = await askPivot(page, 'A1');
    await dialog.getByRole('button', {name: 'Insert', exact: true}).click();
    const pane = page.getByRole('complementary', {name: 'Pivot table'});
    for (const [field, zone] of [['Priority', 'Rows'], ['Total', 'Values']]) {
      await pane.getByRole('button', {name: `Field menu for ${field}`}).click({timeout: 30000});
      await page.getByRole('menuitem', {name: `Add to ${zone}`}).click();
    }
    await pane.getByRole('button', {name: 'Add Count of rows'}).click();
    await page.waitForTimeout(3000);
    await goTo(page, 'B2');
    for (const button of ['Format as currency', 'Decrease decimal places', 'Decrease decimal places']) {
      await page.getByRole('button', {name: button}).click();
      await page.waitForTimeout(1500);
    }
    await page.waitForTimeout(2500);
    await shoot(page, file, 600);
  }),
  shot('sheets-object-delete-light', async (file) => {
    const page = await workbook([orders(), {type: 'pivot', id: 'p1', name: 'Pivot 1', anchor: {r: 17, c: 0}, viz: {source: {tab: 'o1'}, viz_type: 'pivot_table', filters: [], params: {version: 2, spec: {metrics: [], dimensions: [], columns: [], filters: [], orderby: [], row_limit: 10000, rollup_groups: []}, settings: {}}}}]);
    await rows(page, '15,000 rows');
    await box(page).getByRole('button', {name: 'Actions for Orders'}).click();
    await page.getByRole('menuitem', {name: 'Delete table…'}).click();
    await page.waitForTimeout(700);
    const d = await page.getByRole('alertdialog').boundingBox();
    await page.screenshot({path: file, clip: {x: d.x - 30, y: d.y - 30, width: d.width + 60, height: d.height + 60}});
  }),
];
