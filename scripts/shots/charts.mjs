// Screenshots for platform/explore/charts/*. Charts and datasets come from scripts/seed-charts-deep.mjs;
// folders, bookmarks and the trashed chart from scripts/seed-sql-charts-lists.mjs.
// Every prepare() starts on the Charts list, finds the chart by its exact name, and opens the wanted tab.
// DOCS_WS picks the workspace the Explore objects live in (default: `default`).
const ws = `/explore/${process.env.DOCS_WS ?? 'default'}`;
const PANEL = 'div[class*="w-[400px]"]';
// Narrower than the app's usual window, so text stays readable at the width of a docs page.
const EDITOR = {width: 1340, height: 860};
const TALL = {width: 1340, height: 1080};
const LIST = {width: 1180, height: 1000};
const PREVIEW = 'main [_echarts_instance_]';
// A point in the drawn chart, as a share of its width and height.
const at = async (page, fx, fy) => {
  const b = await page.locator(PREVIEW).first().boundingBox();
  return [b.x + b.width * fx, b.y + b.height * fy];
};

const open = (name, tab, then) => async (page) => {
  await page.getByPlaceholder('Search charts…').fill(name);
  await page.locator('a').filter({hasText: new RegExp(`^\\s*${name}\\s*$`)}).first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2500);
  if (tab) await page.getByRole('tab', {name: tab, exact: true}).click();
  await page.waitForTimeout(500);
  if (then) await then(page);
};
const scroll = (y) => (page) => page.locator(PANEL).evaluate((el, top) => { el.scrollTop = top; }, y);
const shot = (id, name, tab, then, settle = 800) => ({id: `charts/${id}`, path: `${ws}/charts`, prepare: open(name, tab, then), settle, viewport: EDITOR, crop: 'content'});

const rawBoxplot = (s) => ({...s, prepare: async (page) => {
  await page.route('**/charts/run', (route) => {
    const body = route.request().postDataJSON();
    delete body.query_spec.boxplot;
    return route.continue({postData: JSON.stringify(body)});
  });
  await s.prepare(page);
}});
const hover = (fx, fy) => async (page) => { await page.waitForTimeout(3500); const [x, y] = await at(page, fx, fy); await page.mouse.move(x, y); await page.mouse.move(x + 4, y + 2); await page.waitForTimeout(900); };
const click = (label, wait = 700) => async (page) => { await page.getByText(label, {exact: true}).first().click(); await page.waitForTimeout(wait); };
const clickRole = (role, name, wait = 700) => async (page) => { await page.getByRole(role, {name}).first().click(); await page.waitForTimeout(wait); };
const seq = (...fns) => async (page) => { for (const f of fns) await f(page); };

export const shots = [
  {id: 'charts/list', path: `${ws}/charts`, viewport: LIST, crop: 'content', settle: 1500},
  // List states. Folders, bookmarks and the trashed chart come from scripts/seed-sql-charts-lists.mjs.
  {id: 'charts/list-folders', path: `${ws}/charts`, viewport: LIST, crop: 'content', settle: 800, prepare: async (page) => {
    await page.waitForTimeout(800);
    await page.locator('tr', {hasText: 'Visitor flow'}).locator('button').last().click();
    await page.waitForTimeout(400);
  }},
  {id: 'charts/list-bulk', path: `${ws}/charts`, viewport: LIST, crop: 'content', settle: 800, prepare: async (page) => {
    await page.waitForTimeout(800);
    await page.getByRole('button', {name: 'Bulk select'}).click();
    await page.getByLabel('Select Total revenue').check();
    await page.getByLabel('Select Orders against target').check();
    await page.waitForTimeout(400);
  }},
  {id: 'charts/list-trash', path: `${ws}/charts`, viewport: LIST, crop: 'content', settle: 800, prepare: async (page) => {
    await page.waitForTimeout(800);
    await page.getByRole('button', {name: 'Trash'}).click();
    await page.waitForTimeout(1000);
    await page.locator('tr', {hasText: 'Revenue by clerk (old)'}).locator('button').last().click();
    await page.waitForTimeout(400);
  }},
  {id: 'charts/list-delete-confirm', path: `${ws}/charts`, viewport: LIST, crop: 'content', settle: 800, prepare: async (page) => {
    await page.waitForTimeout(800);
    await page.getByRole('button', {name: 'Trash'}).click();
    await page.waitForTimeout(1000);
    await page.locator('tr', {hasText: 'Revenue by clerk (old)'}).locator('button').last().click();
    await page.getByRole('menuitem', {name: 'Delete permanently'}).click();
    await page.waitForTimeout(600);
  }},
  {id: 'charts/type-gallery', path: `${ws}/charts/new`, viewport: {width: 1180, height: 1100}, crop: 'content', settle: 1200},
  {id: 'charts/new-empty', path: `${ws}/charts/new?type=bar`, viewport: EDITOR, crop: 'content', prepare: async (page) => { await page.getByText('Set up your Bar').waitFor(); }, settle: 800},
  // Editor basics
  shot('editor-tooltip', 'Revenue by order priority', 'Data', hover(0.37, 0.55)),
  shot('editor-drill-menu', 'Revenue by order priority', 'Data', async (page) => { await page.waitForTimeout(3500); await page.mouse.click(...(await at(page, 0.37, 0.5))); await page.waitForTimeout(700); }),
  shot('editor-export', 'Revenue by order priority', 'Data', async (page) => { await page.waitForTimeout(3000); await page.getByLabel('Export chart').click(); await page.waitForTimeout(500); }),
  shot('editor-view-sql', 'Revenue by order priority', 'Data', async (page) => { await page.waitForTimeout(3000); await click('View SQL', 1500)(page); }),
  // A saved chart's Update saves in one step; the Save chart dialog belongs to a new chart, built here from the orders dataset
  // and never saved.
  {id: 'charts/editor-save-dialog', path: `${ws}/datasets`, viewport: EDITOR, crop: 'content', settle: 800, prepare: async (page) => {
    await page.getByText('orders', {exact: true}).first().click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1200);
    await page.getByText('Create chart').first().click();
    await page.waitForLoadState('networkidle');
    await page.getByText('Bar', {exact: true}).first().click();
    await page.waitForTimeout(2000);
    await page.getByText('Pick a dimension…').click();
    await page.getByText('orderpriority', {exact: true}).last().click();
    await page.getByText('add y-axis').click();
    await page.getByText('Revenue').last().click();
    await page.waitForTimeout(2500);
    await page.locator('main').getByRole('button', {name: 'Save', exact: true}).click();
    const d = page.getByRole('dialog');
    await d.getByPlaceholder('Chart name…').fill('Revenue per priority');
    await d.getByPlaceholder('Optional description…').fill('Total revenue for each order priority');
    await page.waitForTimeout(600);
  }},
  shot('editor-change-viz', 'Revenue by order priority', 'Data', async (page) => { await page.waitForTimeout(2500); await page.getByRole('button', {name: 'Change'}).click(); await page.waitForTimeout(700); }),
  shot('editor-add-metric', 'Revenue by order priority', 'Data', async (page) => { await page.waitForTimeout(2500); await page.getByRole('button', {name: 'add y-axis'}).click(); await page.waitForTimeout(600); }),
  shot('editor-sort', 'Revenue by order priority', 'Data', seq(scroll(1000), async (page) => { await page.waitForTimeout(2500); await page.getByRole('combobox', {name: 'add a sort'}).click(); await page.waitForTimeout(500); })),
  {...shot('editor-temporal', 'Monthly revenue trend', 'Data', async (page) => { await page.waitForTimeout(2500); await page.getByRole('combobox', {name: /Group orderdate by/}).click(); await page.waitForTimeout(500); }), viewport: TALL},
  // Cartesian family
  shot('bar-data', 'Revenue by priority and status', 'Data'),
  shot('bar-display', 'Revenue by priority and status', 'Display'),
  shot('bar-axes', 'Revenue by priority and status', 'Axes'),
  shot('row-data', 'Top clerks by revenue', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('line-display', 'Monthly revenue trend', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('line-axes', 'Monthly revenue trend', 'Axes', async (page) => { await page.waitForTimeout(3000); }),
  shot('area-display', 'Orders by quarter and priority', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('scatter-data', 'Customer balance vs size by nation', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('scatter-axes', 'Customer balance vs size by nation', 'Axes', async (page) => { await page.waitForTimeout(3000); }),
  shot('combo-display', 'Revenue and orders by year', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  {...shot('combo-series-settings', 'Revenue and orders by year', 'Display', async (page) => { await page.waitForTimeout(3000); await page.getByRole('button', {name: 'settings order_count'}).click(); await page.waitForTimeout(600); }), viewport: TALL},
  shot('combo-axes', 'Revenue and orders by year', 'Axes', async (page) => { await page.waitForTimeout(3000); }),
  // Pie and single value charts
  shot('pie-display', 'Order mix by priority', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('pie-slices', 'Order mix by priority', 'Display', seq(async (page) => { await page.waitForTimeout(3000); }, scroll(2000))),
  shot('pie-rings', 'Orders by priority and status', 'Display', async (page) => { await page.waitForTimeout(3500); }),
  shot('scalar-display', 'Total revenue', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('progress-display', 'Orders against target', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('progress-data', 'Orders against target', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('gauge-display', 'Average discount', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('trend-data', 'Revenue vs last month', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('trend-display', 'Revenue vs last month', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  // Flow and distribution charts
  shot('funnel-data', 'Checkout conversion', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('funnel-display', 'Checkout conversion', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('funnel-bar', 'Checkout conversion', 'Display', async (page) => {
    await page.waitForTimeout(3000);
    await page.getByRole('combobox', {name: 'Funnel type'}).click();
    await page.getByRole('option', {name: /^Bar/}).click();
    await page.waitForTimeout(2500);
  }),
  shot('waterfall-display', 'Profit bridge', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('waterfall-labels', 'Profit bridge', 'Display', async (page) => {
    await page.waitForTimeout(3000);
    await page.getByRole('switch', {name: 'Show values on data points'}).click();
    await page.waitForTimeout(2000);
  }),
  shot('waterfall-axes', 'Profit bridge', 'Axes', async (page) => { await page.waitForTimeout(3000); }),
  shot('boxplot-display', 'Line price spread by ship mode', 'Display', async (page) => { await page.waitForTimeout(4000); }),
  // Older charts and cached results hold raw rows; without the `boxplot` part of the query the server still answers with them.
  rawBoxplot(shot('boxplot-points', 'Line price spread by ship mode', 'Display', async (page) => {
    await page.waitForTimeout(4000);
    await page.getByRole('radio', {name: 'All points'}).click();
    await page.getByRole('switch', {name: 'Show values on data points'}).click();
    await page.waitForTimeout(2500);
  })),
  shot('sankey-labels', 'Visitor flow', 'Display', async (page) => {
    await page.waitForTimeout(3000);
    await page.getByRole('switch', {name: 'Show edge labels'}).click();
    await page.waitForTimeout(2000);
  }),
  shot('sankey-display', 'Visitor flow', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  // Maps
  shot('map-region-data', 'Revenue by country', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('map-vietnam', 'Revenue by province', 'Data', async (page) => { await page.waitForTimeout(3500); }),
  shot('map-pin-data', 'Store locations', 'Data', async (page) => { await page.waitForTimeout(3500); }),
  // Tables
  shot('table-data', 'Customers by region', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('table-display', 'Customers by region', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('table-rules', 'Customers by region', 'Conditional formatting', async (page) => { await page.waitForTimeout(3000); }),
  shot('table-rule-editor', 'Customers by region', 'Conditional formatting', async (page) => { await page.waitForTimeout(3000); await page.getByRole('button', {name: 'edit rule 1'}).click(); await page.waitForTimeout(600); }),
  {...shot('table-column-settings', 'Customers by region', 'Data', async (page) => { await page.waitForTimeout(3000); await page.getByRole('button', {name: 'settings avg_balance'}).click(); await page.waitForTimeout(700); }), viewport: {width: 1340, height: 1160}},
  shot('pivot-data', 'Customers by region and segment', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('pivot-display', 'Customers by region and segment', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('object-display', 'Order record', 'Display', async (page) => { await page.waitForTimeout(3000); }),
  shot('object-data', 'Order record', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  // States that need scripts/seed-docs-states.mjs
  shot('axis-title-unicode', 'Revenue by delivery note', 'Data', async (page) => { await page.waitForTimeout(3000); }),
  shot('axis-title-tooltip', 'Revenue by delivery note', 'Data', hover(0.8, 0.3)),
  rawBoxplot(shot('boxplot-row-limit-warning', 'Line price spread by ship mode', 'Data', async (page) => { await page.waitForTimeout(3500); })),
  {...shot('chart-filter-builder', 'Large open orders', 'Data', async (page) => {
    await page.waitForTimeout(2500);
    await page.getByRole('button', {name: 'Add filter'}).click();
    await page.getByRole('combobox', {name: 'Column', exact: true}).click();
    await page.getByRole('option', {name: 'orderpriority'}).click();
    await page.getByRole('combobox', {name: 'Operator'}).click();
    await page.getByRole('option', {name: 'contains', exact: true}).click();
    await page.getByLabel('Value', {exact: true}).fill('urgent');
    await page.waitForTimeout(500);
  }), viewport: {width: 1340, height: 940}},
  {...shot('editor-768', 'Revenue by order priority', 'Data', async (page) => { await page.waitForTimeout(2500); }), viewport: {width: 768, height: 1024}, crop: 'page'},
  // The image the export writes, not a screenshot of the page.
  {...shot('funnel-export', 'Checkout conversion', 'Data'), saves: true, viewport: {width: 1760, height: 900}, prepare: async (page, path) => {
    await open('Checkout conversion', 'Data')(page);
    await page.waitForTimeout(3000);
    await page.getByLabel('Export chart').click();
    await page.getByText('.png', {exact: true}).click();
    const file = page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download', exact: true}).click();
    await (await file).saveAs(path);
  }},
  // What a Viewer sees (the session in STATE_VIEWER)
  {id: 'charts/list-readonly-viewer', path: `${ws}/charts`, viewport: LIST, crop: 'content', as: 'viewer', prepare: async (page) => {
    await page.locator('tr', {hasText: 'Total revenue'}).locator('button').last().click();
  }},
  {...shot('editor-readonly-viewer', 'Revenue by order priority', undefined, async (page) => { await page.waitForTimeout(2500); }), as: 'viewer'},
];
