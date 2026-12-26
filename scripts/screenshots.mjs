// Re-runnable screenshot capture for the docs.
// Usage: BASE=http://localhost:5180 node scripts/screenshots.mjs [shot-id ...]
// Logs in ONCE (the login endpoint is rate limited to 5 attempts / 5 min) and reuses the session.
// Output: OUT (default static/img/platform/)<id>.png at twice the CSS size, cropped (scripts/crop.mjs) to what the shot is about.
// Only ever point this at a seeded demo instance. WORKERS=<n> takes the shots in n browser contexts at once.
// A shot may set: viewport, crop, pad, maxHeight (see crop.mjs), theme ('dark') and as ('viewer': the session in STATE_VIEWER; any other name works the same way).
// A shot with `mock(page)` answers the API itself (see dbt-mock.mjs) and needs no login; when only such shots are asked for, no backend is needed.
// Afterwards run scripts/shrink-png.py on the new files.
import {chromium} from 'playwright';
import {existsSync, mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {readdirSync} from 'node:fs';
import {cropBox} from './crop.mjs';

// Every file in scripts/shots/ exports `shots` (one array of shot definitions). Each docs area owns its own
// file, so areas can be written in parallel without editing one shared registry.
const shotFiles = readdirSync(new URL('./shots/', import.meta.url)).filter((f) => f.endsWith('.mjs')).sort();
const modules = await Promise.all(shotFiles.map((f) => import(`./shots/${f}`)));
const shots = modules.flatMap((m) => m.shots ?? []);

const BASE = process.env.BASE ?? 'http://localhost:5180';
const EMAIL = process.env.EGRET_ADMIN_EMAIL ?? 'admin@egret.local';
const PASSWORD = process.env.EGRET_ADMIN_PASSWORD ?? 'Admin12345!';
const OUT = process.env.OUT ?? new URL('../static/img/platform/', import.meta.url).pathname;
const only = new Set(process.argv.slice(2));

mkdirSync(OUT, {recursive: true});
// CHROMIUM: another browser binary, when the version Playwright pins is not installed.
// A sandboxed frame in a process of its own ignores deviceScaleFactor and lays out at half its width.
const browser = await chromium.launch({executablePath: process.env.CHROMIUM, args: ['--disable-features=IsolateSandboxedIframes']});
// STATE: optional path to a Playwright storage-state file. When it exists the saved session is reused
// (no login at all); when it does not, we log in once and write it. This keeps repeated runs under
// the login rate limit.
const STATE = process.env.STATE;
const VIEWPORT = {width: 1440, height: 900};
const context = (o = {}) => browser.newContext({viewport: VIEWPORT, deviceScaleFactor: 2, ...o});

// The login page itself is a screenshot, taken in a clean (signed-out) context: with a reused session
// /login would redirect straight into the app.
const wanted = (id) => only.size === 0 || only.has(id);
if (wanted('login')) {
  const clean = await context();
  const loginPage = await clean.newPage();
  await loginPage.goto(`${BASE}/login`, {waitUntil: 'networkidle'});
  await loginPage.screenshot({path: `${OUT}login.png`});
  await clean.close();
  console.log('login');
}

let session = STATE && existsSync(STATE) ? STATE : undefined;
if (!session && shots.some((s) => wanted(s.id) && !s.mock)) {
  const ctx = await context();
  const page = await ctx.newPage();
  await page.goto(`${BASE}/login`, {waitUntil: 'networkidle'});
  await page.getByPlaceholder('Email').fill(EMAIL);
  await page.getByPlaceholder('Password').fill(PASSWORD);
  await page.getByRole('button', {name: /sign in|log in/i}).click();
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), {timeout: 30000});
  session = await ctx.storageState(STATE ? {path: STATE} : {});
  await ctx.close();
}

async function take(s) {
  // A shot that needs people and data of its own takes the picture itself (shots/sheets-collab.mjs; run those with WORKERS=1).
  if (s.capture) {
    const file = `${OUT}${s.id}.png`;
    mkdirSync(dirname(file), {recursive: true});
    return s.capture({browser, base: BASE, session, file});
  }
  // A context per shot: browser preferences (open tabs, filters, theme) never leak into the next one.
  const ctx = await context({storageState: s.mock ? undefined : s.as ? process.env[`STATE_${s.as.toUpperCase()}`] : session, acceptDownloads: true, ...(s.viewport ? {viewport: s.viewport} : {})});
  try {
    if (s.theme) await ctx.addInitScript((t) => localStorage.setItem('egret-theme', t), s.theme);
    const page = await ctx.newPage();
    page.setDefaultTimeout(15000);
    if (s.mock) await s.mock(page);
    await page.goto(`${BASE}${s.path}`, {waitUntil: 'networkidle'});
    const path = `${OUT}${s.id}.png`;
    mkdirSync(dirname(path), {recursive: true}); // ids may contain a sub-folder, e.g. 'charts/bar-data'
    if (s.prepare) await s.prepare(page, path);
    if (s.saves) return; // prepare() wrote the file itself
    await page.waitForTimeout(s.settle ?? 800);
    // `clip` ({x, y, width, height}) is a fixed region; `crop` (see crop.mjs) follows the page. Shots of the other areas that set neither keep the whole page.
    const clip = s.clip ?? (s.crop ? await cropBox(page, s) : undefined);
    await page.screenshot({path, fullPage: s.fullPage ?? false, ...(clip ? {clip} : {})});
  } finally {
    await ctx.close();
  }
}

const queue = shots.filter((s) => s.id !== 'login' && wanted(s.id));
const failed = [];
await Promise.all(Array.from({length: Number(process.env.WORKERS ?? 1)}, async () => {
  for (let s = queue.shift(); s; s = queue.shift()) {
    try { await take(s); console.log(s.id); } catch (e) { failed.push(s.id); console.log(`FAILED ${s.id}: ${String(e.message).split('\n').slice(0, 3).join(' | ')}`); }
  }
}));
for (const m of modules) await m.cleanUp?.();
await browser.close();
if (failed.length) { console.log(`${failed.length} failed: ${failed.join(' ')}`); process.exitCode = 1; }
