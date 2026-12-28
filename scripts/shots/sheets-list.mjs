// Screenshots for the Sheets list screen — folders, bookmarks and bulk select — answered by a mock of the API, so no
// backend or seed data is needed. Run: BASE=http://127.0.0.1:5395 node scripts/screenshots.mjs sheets/sheets-list-folders-light
// (then scripts/shrink-png.py on the new file). deviceScaleFactor 2 and the crop to the list come from screenshots.mjs.
const WS = 'acme';
const PERMS = ['sheet:read', 'sheet:write', 'sheet:manage', 'workspace:read'];

const book = (id, name, folder_id, bookmarked, created_by, created_by_name) => ({
  id,
  name,
  folder_id,
  bookmarked,
  created_by,
  created_by_name,
  created_at: '2026-12-01T09:00:00Z',
  updated_at: '2026-12-22T01:30:00Z',
  version: 3,
  deleted_at: null,
});

async function serveList(page, { folders, books, trash = [] }) {
  await page.route((u) => u.pathname.startsWith('/api/'), async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const path = url.pathname;
    const json = (body, status = 200) =>
      route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
    if (path === '/api/auth/me') return json({ user_id: 'u1', email: 'alice@example.com', platform_roles: [], permissions: [] });
    if (path === '/api/auth/config') return json({ local_login: true, oidc: false });
    if (path === '/api/me/workspaces') {
      return json([
        { id: 'w1', slug: WS, name: 'Acme', status: 'active', created_at: '2026-01-01T00:00:00Z', features: ['sheets'], permissions: PERMS },
      ]);
    }
    if (path.includes('/mentions')) return json({ error: 'not implemented', code: 'not_implemented' }, 501);
    if (path === `/api/ws/${WS}/members`) return json({ error: 'forbidden' }, 403);
    if (path === `/api/ws/${WS}/folders/sheets`) return json(folders);
    if (path === `/api/v1/ws/${WS}/sheets`) {
      return json({ items: url.searchParams.get('trash') === 'true' ? trash : books });
    }
    return json([]);
  });
}

const mock = async (page) => {
  await serveList(page, {
    folders: [
      { id: 'f-fin', name: 'Finance' },
      { id: 'f-ops', name: 'Ops' },
    ],
    books: [
      book('w1', 'Revenue 2026', 'f-fin', true, 'u1', 'Alice Nguyen'),
      book('w2', 'Order lines Q4', 'f-fin', false, 'u1', 'Alice Nguyen'),
      book('w3', 'Customer churn by region', 'f-ops', false, 'u2', 'Minh Pham'),
      book('w4', 'Weekly shipments', null, false, 'u2', 'Minh Pham'),
    ],
  });
};

export const shots = [
  {
    id: 'sheets/sheets-list-folders-light',
    path: `/explore/${WS}/sheets`,
    viewport: { width: 1180, height: 1000 },
    crop: 'content',
    settle: 1200,
    mock,
  },
];
