// "Objects on a sheet": a connected table over the cells of a sheet. No screen adds one yet and `doc_schema` is 1 by default, so the
// demo has none: the API is answered here, and no login or backend is needed. The orders are made up.
const WS = 'default';
const WB = `/api/v1/ws/${WS}/sheets/budget`;
const WIDTH = 808;
const COLUMNS = [['order_id', 'n'], ['region', 's'], ['status', 's'], ['total', 'n']];
const REGIONS = ['North', 'South', 'West', 'East'];
const STATUS = ['shipped', 'open', 'returned'];
const TOTAL = 48210;
const row = (i) => [{t: 'n', v: String(1001 + i)}, {t: 's', v: REGIONS[i % 4]}, {t: 's', v: STATUS[(i * 7) % 3]}, {t: 'n', v: String(120 + ((i * 73) % 900))}];
const typed = (r, c, v, s = 0) => ({r, c, i: v, v: {t: 's', v}, f: null, s});
const sheet = {
  rows: 1000, cols: 26, styles: [{id: 0, num_fmt: null, b: false, i: false, u: false, h: null}, {id: 1, num_fmt: null, b: true, i: false, u: false, h: null}],
  cells: [typed(0, 0, 'Orders to check this week', 1), typed(3, 5, 'Notes', 1), typed(4, 5, 'Call the North office')],
  col_widths: {0: 110, 5: 170}, row_heights: {}, frozen: {rows: 0, columns: 0}, truncated: false, merges: [],
};
const source = {type: 'table', database_id: 'db1', catalog: 'iceberg', schema: 'sales', table: 'orders'};
const doc = {schema: 2, active_tab: 's1', tabs: [{key: 's1', name: 'Plan', kind: 'sheet', objects: [{type: 'table', id: 'o1', name: 'Orders', anchor: {r: 2, c: 0}, size: {rows: 8, cols: 4}, source}]}]};
const EDIT = {status: 'free', holder: null, remaining_ms: null, idle_ms: null, handover: null, requests: [], can: {edit: true, take_over: false, comment: false}, rev: 3, version: 3, layout_rev: 0, doc_rev: 1, refresh_point_at: null, refresh_min_ms: 1000};
const PERMISSIONS = ['sheet:read', 'sheet:write', 'sheet:manage', 'workspace:read'];

async function mock(page) {
  await page.addInitScript(() => localStorage.setItem('egret-theme', 'light'));
  await page.route((u) => u.pathname.startsWith('/api/'), (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    const json = (body, status = 200, headers = {}) => route.fulfill({status, contentType: 'application/json', headers, body: JSON.stringify(body)});
    if (path === '/api/auth/me') return json({user_id: 'u1', email: 'admin@egret.local', platform_roles: [], permissions: []});
    if (path === '/api/auth/config') return json({local_login: true, oidc: false});
    if (path === '/api/me/workspaces') return json([{id: 'w1', slug: WS, name: 'Default', status: 'active', created_at: '2026-01-01T00:00:00Z', features: ['sheets'], permissions: PERMISSIONS}]);
    if (path === WB) return json({id: 'budget', name: 'Weekly orders', doc, version: 3, rev: 3, created_by: 'u1', updated_by: 'u1', created_at: '2026-12-01T00:00:00Z', updated_at: '2026-12-20T00:00:00Z'}, 200, {etag: '"3"'});
    if (path === `${WB}/stream`) return json({error: 'busy', code: 'rate_limited'}, 429);
    if (path.startsWith(`${WB}/edit`)) return json(EDIT);
    const opened = {data_as_of: '2026-12-26T10:00:00Z', stale: [], warnings: [], refresh_mode: 'on_open', point_at: null};
    if (path === `${WB}/tabs/s1/open`) return json({...opened, kind: 'sheet', session: 's', columns: [], pinned: false, sheet});
    if (path === `${WB}/tabs/o1/open`) return json({...opened, kind: 'data', session: 't', pinned: true, columns: COLUMNS.map(([id, type]) => ({id, title: id, type, key: id === 'order_id', masked: false, calc: false, formula: null, error: null}))});
    if (path === `${WB}/tabs/o1/count`) return json({total: TOTAL, exact: true});
    if (path === `${WB}/tabs/o1/window`) {
      const {offset, limit} = req.postDataJSON();
      return json({offset, rows: Array.from({length: Math.min(limit, TOTAL - offset)}, (_, i) => row(offset + i)), total: TOTAL, total_exact: true, session: 't', data_as_of: opened.data_as_of});
    }
    return json({error: 'not in this picture', code: 'not_found'}, 404);
  });
}

const table = (page) => page.locator('[data-object-id="o1"]');
async function shoot(page, file, from, height) {
  await page.waitForTimeout(600);
  const box = await from.boundingBox();
  await page.screenshot({path: file, clip: {x: box.x - 8, y: box.y - 8, width: WIDTH, height}});
}
const shot = (id, prepare) => ({id, path: `/explore/${WS}/sheets/budget`, viewport: {width: 1100, height: 900}, mock, saves: true, prepare});

export const shots = [
  shot('sheets/sheets-table-on-sheet-light', async (page, file) => {
    await table(page).getByText('48,210 rows').waitFor();
    await shoot(page, file, page.locator('[data-name="sheet-formula-bar"]'), 345);
  }),
];
