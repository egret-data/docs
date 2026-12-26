// Works out the region of the page a screenshot shows, so images are cropped to what the text describes.
// `crop` in a shot definition is one of:
//   'content' (default) – everything drawn in the page's main area plus any open menu or popover, without the app's
//                         own header, sidebar and footer; an open dialog wins over the page behind it
//   'main'              – the whole main area, empty space included
//   'page'              – the whole viewport
//   [selector, …]       – the union of the first visible match of each Playwright selector
//   (page) => box       – anything else
// `within: 'main'` keeps the last two kinds inside the main area (no sidebar edge, no footer).
// `pad` is the margin around the region in CSS pixels (`padTop` for the top edge alone), `maxHeight` cuts a long list. A region narrower than a docs page
// (784 px) is widened to it, so a small dialog is not blown up on the page.
const PAGE = 784;
const union = (boxes) => {
  const x = Math.min(...boxes.map((b) => b.x)), y = Math.min(...boxes.map((b) => b.y));
  return {x, y, width: Math.max(...boxes.map((b) => b.x + b.width)) - x, height: Math.max(...boxes.map((b) => b.y + b.height)) - y};
};

const clip = (b, to) => {
  const x = Math.max(b.x, to.x), y = Math.max(b.y, to.y);
  return {x, y, width: Math.min(b.x + b.width, to.x + to.width) - x, height: Math.min(b.y + b.height, to.y + to.height) - y};
};

const contentBox = (page) => page.evaluate(() => {
  const vis = (el) => { const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05; };
  const box = (r) => ({x: r.left, y: r.top, width: r.width, height: r.height});
  const pops = [...document.querySelectorAll('[data-radix-popper-content-wrapper], [role="menu"], [role="listbox"]')]
    .filter((e) => { const r = e.getBoundingClientRect(); return vis(e) && r.width > 0 && r.width * r.height < innerWidth * innerHeight * 0.6; }).map((e) => box(e.getBoundingClientRect()));
  const dialog = [...document.querySelectorAll('[role="dialog"], [role="alertdialog"]')]
    .find((e) => vis(e) && !e.closest('[data-radix-popper-content-wrapper]') && !e.closest('main') && e.getBoundingClientRect().width > 0);
  if (dialog) return {dialog: true, main: null, pops, boxes: [box(dialog.getBoundingClientRect()), ...pops]};
  const main = document.querySelector('main') ?? document.body;
  const m = main.getBoundingClientRect();
  const boxes = [];
  const add = (r, el) => {
    // Clip to every scroll container on the way up, so hidden rows do not count.
    let l = Math.max(r.left, m.left), t = Math.max(r.top, m.top), R = Math.min(r.right, m.right), b = Math.min(r.bottom, m.bottom);
    for (let p = el; p && p !== main; p = p.parentElement) {
      if (getComputedStyle(p).overflow === 'visible') continue;
      const q = p.getBoundingClientRect();
      l = Math.max(l, q.left); t = Math.max(t, q.top); R = Math.min(R, q.right); b = Math.min(b, q.bottom);
    }
    if (R - l > 1 && b - t > 1) boxes.push({x: l, y: t, width: R - l, height: b - t});
  };
  for (const el of main.querySelectorAll('*')) {
    if (!vis(el)) continue;
    const s = getComputedStyle(el);
    const bordered = s.borderTopWidth !== '0px' && s.borderBottomWidth !== '0px' && s.borderTopStyle !== 'none';
    const r = el.getBoundingClientRect();
    if (r.width * r.height > innerWidth * innerHeight * 0.6 && !el.childElementCount) continue; // a click-away layer behind an open menu
    if (bordered || /^(svg|canvas|img|input|textarea|button|iframe)$/i.test(el.tagName)) add(el.getBoundingClientRect(), el);
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      const g = document.createRange(); g.selectNodeContents(n);
      add(g.getBoundingClientRect(), el);
    }
  }
  return {dialog: false, main: box(m), pops, boxes: [...(boxes.length ? boxes : [box(m)]), ...pops]};
});

export async function cropBox(page, {crop = 'content', within, pad, padTop, maxHeight} = {}) {
  const vp = page.viewportSize();
  if (crop === 'page') return undefined;
  let b, p = pad ?? 16, limit = {x: 0, y: 0, width: vp.width, height: vp.height};
  if (within) limit = clip(await page.locator(within).boundingBox(), limit);
  if (typeof crop === 'function') b = await crop(page);
  else if (Array.isArray(crop)) {
    const boxes = [];
    for (const s of crop) {
      const r = await page.locator(s).locator('visible=true').first().boundingBox({timeout: 5000});
      if (r) boxes.push(r);
    }
    b = union(boxes);
  } else if (crop === 'main') { b = await page.locator('main').boundingBox(); p = pad ?? 0; }
  else { const r = await contentBox(page); b = union(r.boxes); p = pad ?? (r.dialog ? 24 : 16); if (r.main) limit = clip(union([r.main, ...r.pops.map((q) => ({x: q.x - p, y: q.y - p, width: q.width + 2 * p, height: q.height + 2 * p}))]), limit); }
  if (b.width + 2 * p < Math.min(PAGE, vp.width)) { const grow = Math.min(PAGE, vp.width) - 2 * p - b.width; b = {...b, x: b.x - grow / 2, width: b.width + grow}; }
  const x = Math.max(limit.x, Math.floor(b.x - p)), y = Math.max(limit.y, Math.floor(b.y - (padTop ?? p)));
  const right = Math.min(limit.x + limit.width, Math.ceil(b.x + b.width + p)), bottom = Math.min(limit.y + limit.height, Math.ceil(b.y + b.height + p));
  return {x, y, width: right - x, height: Math.min(bottom - y, maxHeight ?? Infinity)};
}
