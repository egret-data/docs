// "Work together in a workbook": two people in one workbook, at twice the pixel density.
// The first shot makes two demo people and one workbook "Budget 2027"; cleanUp() removes them.
// Run all of them: BASE=… node scripts/screenshots.mjs $(node -e "import('./scripts/shots/sheets-collab.mjs').then(m=>console.log(m.shots.map(s=>s.id).join(' ')))")
import {randomBytes} from 'node:crypto';

const WS = 'default';
const API = `/api/v1/ws/${WS}/sheets`;
const TAB = 't1';
const WIDTH = 808;
const people = {linh: {name: 'Linh Tran', role: 'ws_editor'}, minh: {name: 'Minh Pham', role: 'ws_editor'}, hoa: {name: 'Hoa Le', role: 'ws_viewer'}};
let demo = null;

const ROWS = [
  ['Item', 'Owner', 'Q1', 'Q2', 'Total'],
  ['Travel', 'Minh', '1300', '1450', '=C2+D2'],
  ['Software', 'Linh', '3400', '3400', '=C3+D3'],
  ['Training', 'Hoa', '800', '950', '=C4+D4'],
  ['Events', 'Minh', '2100', '1750', '=C5+D5'],
  ['Total', '', '=SUM(C2:C5)', '=SUM(D2:D5)', '=SUM(E2:E5)'],
];

/** One call with the context's own cookies. */
async function call(ctx, base, method, path, data, headers = {}) {
  const csrf = (await ctx.storageState()).cookies.find((c) => c.name.endsWith('egret_csrf'))?.value ?? '';
  const res = await ctx.request.fetch(`${base}${path}`, {method, data, headers: {'X-Egret-CSRF': csrf, ...headers}});
  if (!res.ok()) throw new Error(`${method} ${path}: ${res.status()} ${await res.text()}`);
  const text = await res.text();
  return {body: text ? JSON.parse(text) : null, etag: res.headers().etag};
}

async function setUp({browser, base, session}) {
  if (demo) return demo;
  const admin = await browser.newContext({storageState: session});
  demo = {base, admin, users: {}, ctx: {}};
  for (const [key, p] of Object.entries(people)) {
    const email = `${key}-${randomBytes(3).toString('hex')}@egret.local`;
    const password = `Dm-${randomBytes(12).toString('hex')}`;
    const user = (await call(admin, base, 'POST', '/api/control-plane/users', {email, name: p.name, password})).body;
    demo.users[key] = user.id;
    await call(admin, base, 'POST', `/api/ws/${WS}/members`, {principal_type: 'user', principal_id: user.id, role: p.role});
    // The pictures are about the workbook, so the window is narrow and the sidebar small.
    const ctx = await browser.newContext({viewport: {width: 1100, height: 1000}, deviceScaleFactor: 2, colorScheme: 'light', permissions: ['clipboard-read', 'clipboard-write']});
    await ctx.addInitScript(() => localStorage.setItem('egret-theme', 'light'));
    const res = await ctx.request.post(`${base}/api/auth/login`, {data: {email, password}});
    if (!res.ok()) throw new Error(`login ${key}: ${res.status()}`);
    demo.ctx[key] = ctx;
  }
  const doc = {schema: 1, active_tab: TAB, tabs: [{key: TAB, name: 'Budget', kind: 'sheet'}]};
  demo.id = (await call(demo.ctx.linh, base, 'POST', API, {name: 'Budget 2027', doc})).body.id;
  await cells([
    ...ROWS.flatMap((row, r) => row.flatMap((input, c) => (input === '' ? [] : [{op: 'set', r, c, input}]))),
    {op: 'format', range: {r0: 0, c0: 0, r1: 0, c1: 4}, style: {b: true, fill: '#e8eaed'}},
    {op: 'format', range: {r0: 5, c0: 0, r1: 5, c1: 4}, style: {b: true}},
    {op: 'format', range: {r0: 1, c0: 2, r1: 5, c1: 4}, style: {num_fmt: '#,##0'}},
    {op: 'resize', cols: {0: 120, 1: 120, 2: 120, 3: 120, 4: 120}, rows: {}},
  ]);
  return demo;
}
async function cells(ops) {
  const {base, ctx, id} = demo;
  const {etag} = await call(ctx.linh, base, 'GET', `${API}/${id}`);
  const {session} = (await call(ctx.linh, base, 'POST', `${API}/${id}/tabs/${TAB}/open`)).body;
  await call(ctx.linh, base, 'POST', `${API}/${id}/tabs/${TAB}/cells`, {session, ops}, {'If-Match': etag});
}
export async function cleanUp() {
  if (!demo) return;
  const {admin, base, id, users, ctx} = demo;
  if (id) await call(admin, base, 'POST', `${API}/${id}/trash`).then(() => call(admin, base, 'DELETE', `${API}/${id}`)).catch((e) => console.warn(String(e)));
  for (const c of Object.values(ctx)) await c.close();
  for (const user of Object.values(users)) await call(admin, base, 'DELETE', `/api/control-plane/users/${user}`).catch((e) => console.warn(String(e)));
  await admin.close();
  demo = null;
}

const grid = (page) => page.locator('[data-name="sheet-tab-grid"] canvas').first();
const bar = (page) => page.locator('[data-name="edit-bar"]');
async function open(who, path = `/explore/${WS}/sheets/${demo.id}`) {
  const page = await demo.ctx[who].newPage();
  await page.goto(`${demo.base}${path}`, {waitUntil: 'domcontentloaded'});
  if (path.endsWith(demo.id)) await grid(page).waitFor();
  return page;
}
async function select(page, address) {
  const box = page.getByRole('textbox', {name: 'Name box'});
  await box.fill(address);
  await box.press('Enter');
  await page.waitForTimeout(200);
}
async function type(page, address, text) {
  await select(page, address);
  await page.keyboard.type(text);
  await page.keyboard.press('Enter');
}
const saved = (page) => page.getByText('Saved', {exact: true}).waitFor();
async function takesControl(page, address, text) {
  await type(page, address, text);
  await bar(page).getByText('You are editing', {exact: false}).waitFor();
  await saved(page);
}
/** From the title row down, `height` px high; `from` starts lower. */
async function shoot(page, file, height, from = page.getByRole('textbox', {name: 'Workbook name'})) {
  await page.waitForTimeout(700);
  const left = (await page.locator('[data-name="sheet-tab-grid"]').first().boundingBox()).x - 9;
  const top = (await from.boundingBox()).y - 7;
  await page.screenshot({path: file, clip: {x: left, y: top, width: Math.min(WIDTH, 1100 - left), height}});
}
/** Every page closed, nobody in control. */
async function quiet() {
  for (const c of Object.values(demo.ctx)) for (const p of c.pages()) await p.close({runBeforeUnload: false});
  for (let i = 0; i < 80; i++) {
    const {body} = await call(demo.ctx.linh, demo.base, 'GET', `${API}/${demo.id}/edit?client=${crypto.randomUUID()}`);
    if (body.status === 'free') return;
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error('someone still has control');
}
const shot = (name, take) => ({
  id: `sheets/${name}`,
  capture: async (env) => {
    await setUp(env);
    await quiet();
    await take(env.file);
  },
});
async function comment(who, address, body, mentions = []) {
  const {etag} = await call(demo.ctx[who], demo.base, 'GET', `${API}/${demo.id}`);
  const [, col, row] = /^([A-Z])(\d+)$/.exec(address);
  const anchor = {kind: 'cell', tab: TAB, r: Number(row) - 1, c: col.charCodeAt(0) - 65};
  return (await call(demo.ctx[who], demo.base, 'POST', `${API}/${demo.id}/comments`, {rev: Number(etag.replace(/\D/g, '')), anchor, body, mentions})).body;
}
async function noComments() {
  const {body} = await call(demo.ctx.linh, demo.base, 'GET', `${API}/${demo.id}/comments?status=open`);
  for (const t of body.threads) for (const c of [...t.comments].reverse()) await call(demo.admin, demo.base, 'DELETE', `${API}/${demo.id}/comments/${t.id}/replies/${c.id}`);
}

export const shots = [
  shot('sheets-edit-bar-you-light', async (file) => {
    const linh = await open('linh');
    await takesControl(linh, 'C2', '1300');
    await select(linh, 'C3');
    await shoot(linh, file, 379);
  }),
  shot('sheets-ask-to-edit-light', async (file) => {
    const linh = await open('linh');
    const minh = await open('minh');
    await takesControl(linh, 'C2', '1300');
    await bar(minh).getByRole('button', {name: 'Ask to edit'}).waitFor();
    await select(minh, 'C3');
    await shoot(minh, file, 295);
  }),
  shot('sheets-edit-request-light', async (file) => {
    const linh = await open('linh');
    const minh = await open('minh');
    await takesControl(linh, 'C2', '1300');
    await bar(minh).getByRole('button', {name: 'Ask to edit'}).click();
    await linh.getByRole('button', {name: 'Give control'}).waitFor();
    await select(linh, 'D3');
    await shoot(linh, file, 341);
  }),
  shot('sheets-take-over-light', async (file) => {
    const minh = await open('minh');
    const linh = await open('linh');
    await takesControl(minh, 'C2', '1300');
    await bar(linh).getByRole('button', {name: 'Take over'}).click();
    const dialog = linh.getByRole('alertdialog');
    await dialog.waitFor();
    await linh.waitForTimeout(700);
    const box = await dialog.boundingBox();
    await linh.screenshot({path: file, clip: {x: box.x + box.width / 2 - WIDTH / 2, y: box.y - 40, width: WIDTH, height: box.height + 80}});
  }),
  shot('sheets-unsaved-list-light', async (file) => {
    const linh = await open('linh');
    await takesControl(linh, 'C2', '1300');
    await demo.ctx.linh.setOffline(true);
    await type(linh, 'C4', '900');
    await type(linh, 'D4', '990');
    await linh.waitForTimeout(1500);
    await demo.ctx.linh.route('**/tabs/*/cells', (route) => route.abort());
    await demo.ctx.linh.setOffline(false);
    await linh.reload({waitUntil: 'domcontentloaded'});
    await linh.getByRole('region', {name: 'Unsaved changes'}).waitFor();
    await demo.ctx.linh.unroute('**/tabs/*/cells');
    await shoot(linh, file, 271, linh.getByRole('textbox', {name: 'Name box'}));
    await linh.getByRole('region', {name: 'Unsaved changes'}).getByRole('button', {name: 'Discard'}).click();
    await linh.getByRole('button', {name: 'Discard'}).last().click();
  }),
  shot('sheets-comments-light', async (file) => {
    await noComments();
    const thread = await comment('linh', 'C5', `@[${demo.users.minh}] is this the final number for Q1?`, [demo.users.minh]);
    await call(demo.ctx.minh, demo.base, 'POST', `${API}/${demo.id}/comments/${thread.id}/replies`, {body: 'Yes, confirmed with the venue.', mentions: []});
    const linh = await open('linh');
    await linh.locator('[data-name="comments-toggle"]').click();
    await linh.getByText('Yes, confirmed').waitFor();
    await select(linh, 'C5');
    await linh.getByRole('button', {name: /^Reply to thread/}).scrollIntoViewIfNeeded();
    await shoot(linh, file, 770);
  }),
  shot('sheets-mentions-light', async (file) => {
    await noComments();
    await comment('linh', 'C5', `@[${demo.users.minh}] is this the final number for Q1?`, [demo.users.minh]);
    const minh = await open('minh', `/explore/${WS}/sheets`);
    await minh.getByRole('button', {name: /^Mentions/}).click();
    await minh.getByText('mentioned you in').waitFor();
    await minh.waitForTimeout(700);
    const title = await minh.getByRole('heading', {name: 'Sheets', level: 1}).boundingBox();
    await minh.screenshot({path: file, clip: {x: title.x - 9, y: title.y - 14, width: Math.min(WIDTH + 9, 1100 - title.x + 9), height: 165}});
  }),
  shot('sheets-edit-bar-viewer-light', async (file) => {
    await noComments();
    const hoa = await open('hoa');
    const minh = await open('minh');
    await takesControl(minh, 'C2', '1300');
    await bar(hoa).getByText('Minh Pham is editing').waitFor();
    await shoot(hoa, file, 381);
  }),
  // Last: it deletes a row of the workbook.
  shot('sheets-comment-detached-light', async (file) => {
    await noComments();
    await comment('linh', 'C4', 'Do we still need this?');
    await cells([{op: 'delete_rows', at: 3, count: 1}]);
    const linh = await open('linh');
    await linh.locator('[data-name="comments-toggle"]').click();
    await linh.getByRole('button', {name: 'Detached (1)'}).click();
    await linh.getByText('Cell deleted (was C4)').waitFor();
    await shoot(linh, file, 690);
  }),
];
