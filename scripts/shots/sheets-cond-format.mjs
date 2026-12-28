// "Conditional formatting and alternating colours": rules, colours and the notices of an Excel import, at twice the pixel density.
// Needs a server run with EGRET_SHEETS__DOC_SCHEMA=2 and object storage, and a Trino with the `tpch` sample catalog (the trinodb/trino image has
// it) that the server reaches at TPCH_HOST:TPCH_PORT. The first shot adds the connection "Warehouse"; each shot makes its own workbook. cleanUp() removes them.
// Run with WORKERS=1: BASE=… TPCH_PORT=… node scripts/screenshots.mjs $(node -e "import('./scripts/shots/sheets-cond-format.mjs').then(m=>console.log(m.shots.map(s=>s.id).join(' ')))")
const WS = 'default';
const API = `/api/v1/ws/${WS}/sheets`;
let demo = null;

const SALES = [
  ['Region', 'Owner', 'Target', 'Sales', 'Status'],
  ['North', 'Linh', '40000', '52300', 'On track'],
  ['South', 'Minh', '40000', '31800', 'Late'],
  ['East', 'Hoa', '35000', '36100', 'On track'],
  ['West', 'Nam', '35000', '18250', 'Late'],
  ['Central', 'Trang', '45000', '61900', 'On track'],
  ['Islands', 'Quang', '15000', '', 'No data'],
];
const cells = (c0, c1 = c0) => ({kind: 'cells', ranges: [{r0: 1, c0, r1: 6, c1}]});
const RULES = [
  {id: 'cf_late', target: cells(4), when: {kind: 'text', op: 'equals', value: 'Late'}, style: {b: true, color: '#b42318'}},
  {id: 'cf_target', target: cells(3), when: {kind: 'formula', formula: '=$D2<$C2'}, style: {fill: '#fde2e1'}},
  {id: 'cf_high', target: cells(3), when: {kind: 'number', op: 'gt', a: '50000'}, style: {fill: '#d9ead3'}, stop: true},
];
const BAND = {id: 'band_1', range: {r0: 0, c0: 0, r1: 6, c1: 4}, header: '#5b95f9', first: '#ffffff', second: '#e8f0fe'};

async function call(method, path, data, headers = {}) {
  const csrf = (await demo.ctx.storageState()).cookies.find((c) => c.name.endsWith('egret_csrf'))?.value ?? '';
  const res = await demo.ctx.request.fetch(`${demo.base}${path}`, {method, data, headers: {'X-Egret-CSRF': csrf, ...headers}});
  if (!res.ok()) throw new Error(`${method} ${path}: ${res.status()} ${await res.text()}`);
  const text = await res.text();
  return {body: text ? JSON.parse(text) : null, etag: res.headers().etag};
}
async function setUp({browser, base, session}) {
  if (demo) return;
  demo = {base, made: [], ctx: await browser.newContext({storageState: session, viewport: {width: 1200, height: 900}, deviceScaleFactor: 2, colorScheme: 'light', acceptDownloads: true})};
  await demo.ctx.addInitScript(() => localStorage.setItem('egret-theme', localStorage.getItem('shot-theme') ?? 'light'));
  demo.db = (await call('POST', `/api/ws/${WS}/databases`, {name: 'Warehouse', engine: 'trino', host: process.env.TPCH_HOST ?? '127.0.0.1', port: Number(process.env.TPCH_PORT ?? 8080), options: {user: 'egret'}})).body.id;
}
export async function cleanUp() {
  if (!demo) return;
  for (const id of demo.made) await call('POST', `${API}/${id}/trash`).then(() => call('DELETE', `${API}/${id}`)).catch((e) => console.warn(String(e)));
  await call('DELETE', `/api/ws/${WS}/databases/${demo.db}`).catch((e) => console.warn(String(e)));
  await demo.ctx.close();
  demo = null;
}

const sales = [
  ...SALES.flatMap((row, r) => row.map((input, c) => ({op: 'set', r, c, input})).filter((o) => o.input !== '')),
  {op: 'format', range: {r0: 0, c0: 0, r1: 0, c1: 4}, style: {b: true}},
  {op: 'format', range: {r0: 1, c0: 2, r1: 6, c1: 3}, style: {num_fmt: '#,##0'}},
  {op: 'resize', cols: Object.fromEntries([0, 1, 2, 3, 4].map((c) => [c, 96]))},
];
/** A workbook with these ops on its sheet, opened. */
async function workbook(ops, {theme = 'light', viewport} = {}) {
  const id = (await call('POST', API, {name: 'Sales by region', doc: {schema: 2, active_tab: 's1', tabs: [{key: 's1', name: 'Sales', kind: 'sheet'}]}})).body.id;
  demo.made.push(id);
  const {etag} = await call('GET', `${API}/${id}`);
  await call('POST', `${API}/${id}/tabs/s1/cells`, {session: null, ops}, {'If-Match': etag});
  const page = await demo.ctx.newPage();
  if (viewport) await page.setViewportSize(viewport);
  await page.emulateMedia({colorScheme: theme});
  await page.addInitScript((t) => localStorage.setItem('egret-theme', t), theme);
  await page.goto(`${demo.base}/explore/${WS}/sheets/${id}`, {waitUntil: 'domcontentloaded'});
  await page.locator('[data-name="sheet-tab-grid"] canvas').first().waitFor({timeout: 30000});
  await page.waitForTimeout(1500);
  return page;
}
const rules = (list, object) => list.map((rule, at) => ({op: 'cond_insert', at, rule, ...(object ? {object} : {})}));
async function goTo(page, at) {
  const name = page.getByRole('textbox', {name: 'Name box'});
  await name.fill(at);
  await name.press('Enter');
}
async function format(page, item) {
  await page.getByRole('menuitem', {name: 'Format', exact: true}).click();
  await page.getByRole(/…$/.test(item) ? 'menuitem' : 'menuitemcheckbox', {name: item}).click();
}
async function openPanel(page) {
  await format(page, 'Conditional formatting');
  const panel = page.getByRole('complementary', {name: 'Conditional formatting'});
  await panel.waitFor();
  return panel;
}
/** The grid with what stands beside it, `height` px high. */
async function shoot(page, file, height, width) {
  await page.waitForTimeout(1200);
  const area = await page.locator('[data-name="workbook-grid-area"]').boundingBox();
  await page.screenshot({path: file, clip: {x: area.x, y: area.y, width: width ?? area.width, height}});
}
async function shootBox(page, at, file, below = 20) {
  await page.waitForTimeout(800);
  const d = await at.boundingBox();
  await page.screenshot({path: file, clip: {x: d.x - 20, y: d.y - 20, width: d.width + 40, height: d.height + 20 + below}});
}
const shot = (name, take) => ({
  id: `sheets/${name}`,
  capture: async (env) => {
    await setUp(env);
    await take(env.file);
    for (const p of demo.ctx.pages()) await p.close({runBeforeUnload: false});
  },
});
const panelShot = (theme) => async (file) => {
  const page = await workbook([...sales, ...rules(RULES)], {theme});
  await openPanel(page);
  await goTo(page, 'A10');
  await shoot(page, file, 520);
};

export const shots = [
  shot('sheets-cond-rules-light', panelShot('light')),
  shot('sheets-cond-rules-dark', panelShot('dark')),
  shot('sheets-cond-rule-form-light', async (file) => {
    const page = await workbook(sales);
    await goTo(page, 'D2:D7');
    const panel = await openPanel(page);
    await panel.getByRole('button', {name: 'Add rule'}).click();
    await panel.getByRole('textbox', {name: 'Value'}).fill('50000');
    await panel.getByRole('textbox', {name: 'Value'}).blur();
    await shootBox(page, panel.getByRole('form', {name: 'New rule'}), file, 8);
  }),
  shot('sheets-cond-table-light', async (file) => {
    const COLUMNS = [['orderkey', 'Order'], ['orderstatus', 'Status'], ['totalprice', 'Total'], ['orderdate', 'Date']].map(([id, label]) => ({id, label, width: 110}));
    const HIDDEN = ['custkey', 'orderpriority', 'clerk', 'shippriority', 'comment'].map((id) => ({id, hidden: true, width: 110}));
    const object = {type: 'table', id: 'o1', name: 'Orders', anchor: {r: 1, c: 0}, size: {rows: 12, cols: 4}, source: {type: 'table', database_id: demo.db, catalog: 'tpch', schema: 'tiny', table: 'orders'}, columns: [...COLUMNS, ...HIDDEN], sort: [{column: 'orderkey', dir: 'asc'}]};
    const scale = {id: 'cf_total', target: {kind: 'columns', columns: ['totalprice']}, when: {kind: 'scale', min: {kind: 'min', color: '#ffffff'}, max: {kind: 'max', color: '#57bb8a'}}};
    const open = {id: 'cf_open', target: {kind: 'columns', columns: ['orderstatus']}, when: {kind: 'text', op: 'equals', value: 'O'}, style: {b: true, color: '#b45309'}};
    const page = await workbook([{op: 'resize', cols: {0: 110, 1: 110, 2: 110, 3: 110}}, {op: 'object_insert', object}, ...rules([scale, open], 'o1')]);
    await page.locator('[data-object-id="o1"]').getByText('15,000 rows').waitFor({timeout: 30000});
    const panel = await openPanel(page);
    await panel.getByRole('combobox', {name: 'Rules for'}).click();
    await page.getByRole('option', {name: 'Orders'}).click();
    await page.waitForTimeout(3000);
    await shoot(page, file, 500);
  }),
  shot('sheets-cond-rules-390', async (file) => {
    const page = await workbook([...sales, ...rules(RULES)], {viewport: {width: 390, height: 844}});
    await page.getByRole('menuitem', {name: 'Format', exact: true}).click();
    await page.getByRole('menuitemcheckbox', {name: 'Conditional formatting'}).click();
    await page.getByRole('complementary', {name: 'Conditional formatting'}).waitFor();
    await page.waitForTimeout(1200);
    await page.screenshot({path: file});
  }),
  shot('sheets-bands-dialog-light', async (file) => {
    const page = await workbook(sales);
    await goTo(page, 'A1:E7');
    await format(page, 'Alternating colours…');
    const dialog = page.getByRole('dialog', {name: 'Alternating colours'});
    await dialog.getByRole('button', {name: 'Blue'}).click();
    await shootBox(page, dialog, file);
  }),
  shot('sheets-bands-light', async (file) => {
    const page = await workbook([...sales, {op: 'band_set', band: BAND}]);
    await goTo(page, 'A10');
    await shoot(page, file, 330, 620);
  }),
  shot('sheets-import-late-light', async (file) => {
    // The screen sends every column; one is taken out here, as an API client may, so that the server drops a rule only while it imports.
    const page = await workbook([...sales, ...rules(RULES)]);
    await page.getByRole('menuitem', {name: 'File', exact: true}).click();
    const download = page.waitForEvent('download', {timeout: 60000});
    await page.getByRole('menuitem', {name: 'Export tab as Excel (.xlsx)'}).click();
    const path = await (await download).path();
    await page.getByRole('button', {name: /^Dismiss/}).click();
    await page.route('**/imports/*/commit', (route) => {
      const body = route.request().postDataJSON();
      return route.continue({postData: JSON.stringify({...body, columns: body.columns.filter((c) => c.name !== 'Target')})});
    });
    const {readFileSync} = await import('node:fs');
    await page.getByLabel('Import file').setInputFiles({name: 'Sales.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer: readFileSync(path)});
    await page.getByRole('dialog').getByRole('button', {name: 'Import', exact: true}).click();
    await shootBox(page, page.getByRole('region', {name: 'Imports'}), file);
  }),
];
