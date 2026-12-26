// Screenshots for the `ops` area: Get started (first-login tour, first-dashboard tutorial, the demo stack).
// The tutorial objects (dataset "Order priority summary" with metric total_revenue, chart
// "Revenue per order priority", dashboard "My first dashboard" with that chart and "Orders by priority")
// and the report mail in Mailpit (MAILPIT, default http://localhost:8025) are made by scripts/seed-get-started.mjs
// on the Docker demo stack. The pages about the layout keep the whole window; the others are cropped to the page.
const ws = '/explore/default';
const MAILPIT = process.env.MAILPIT ?? 'http://localhost:8025';
const lines = [
  'SELECT orderpriority,',
  '       count(*) AS orders,',
  '       round(sum(totalprice), 2) AS revenue',
  'FROM tpch.tiny.orders',
  'GROUP BY 1',
  'ORDER BY 3 DESC',
];

// Monaco auto-indents after Enter, so each line is typed after clearing the indent it inserted.
/** The workspace has two connections (dbt's own is the other), so the tutorial's one is picked first. */
const pickConnection = async (page) => {
  await page.getByRole('combobox').filter({hasText: /connection/i}).first().click();
  await page.getByRole('option', {name: /trino-demo/}).filter({hasNotText: 'dbt'}).first().click();
  await page.getByText('tpch', {exact: true}).first().waitFor({timeout: 30000});
};
const typeSql = async (page) => {
  await pickConnection(page);
  await page.getByText('tpch', {exact: true}).first().waitFor({timeout: 60000});
  await page.locator('.monaco-editor').first().click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.press('Delete');
  for (const [i, line] of lines.entries()) {
    await page.keyboard.insertText(line);
    if (i < lines.length - 1) {
      await page.keyboard.press('Enter');
      await page.keyboard.press('Shift+Home');
      await page.keyboard.press('Shift+Home');
      await page.keyboard.press('Delete');
    }
  }
};
const runSql = async (page) => {
  await typeSql(page);
  await page.getByRole('button', {name: /^run/i}).click();
  await page.getByText('1-URGENT').first().waitFor({timeout: 60000});
};
const openDataset = async (page) => {
  await page.getByText('Order priority summary', {exact: true}).first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
};
const openDashboard = async (page, name) => {
  await page.getByText(name, {exact: true}).first().click();
  await page.waitForLoadState('networkidle');
  await page.getByText('Showing 5 rows').first().waitFor({timeout: 60000}).catch(() => {});
};

// "E-commerce Insights (egret clone)" has three tabs; wait until the charts of the chosen tab have drawn.
const openEcommerce = async (page, tab) => {
  await page.getByText('E-commerce Insights (egret clone)', {exact: true}).first().click();
  await page.waitForLoadState('networkidle');
  await page.getByRole('tab', {name: tab}).first().click();
  // Taller than the usual 1440x900 so that three rows of charts show; the next shot starts at 900 again.
  await page.setViewportSize({width: 1440, height: 1500});
  await page.waitForTimeout(7000);
};

// ---------------------------------------------------------------- signed out
const signedOut = async () => {}; // a `mock` that answers nothing: a fresh browser, no session
const card = {pad: 40, crop: async (page) => {
  const boxes = await page.locator('h1, h2, button, input').locator('visible=true').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return {x: r.x, y: r.y, r: r.right, b: r.bottom}; }));
  const x = Math.min(...boxes.map((b) => b.x)), y = Math.min(...boxes.map((b) => b.y));
  return {x, y, width: Math.max(...boxes.map((b) => b.r)) - x, height: Math.max(...boxes.map((b) => b.b)) - y};
}};
const breakGlass = async (page) => {
  await page.getByRole('button', {name: /break-glass/i}).click();
  await page.getByPlaceholder('Email').waitFor();
};

// ---------------------------------------------------------------- the first dbt run (deploy/demo/seed-dbt.sh)
const PIPELINES = '/pipelines/default';
const jaffle = async (page, tab) => {
  await page.goto(`${new URL(page.url()).origin}/explore/default/dbt`);
  await page.getByRole('link', {name: 'jaffle-shop', exact: true}).click();
  if (tab) await page.getByRole('tab', {name: tab}).click();
  await page.waitForLoadState('networkidle');
};
const studio = async (page) => {
  await jaffle(page);
  await page.getByRole('link', {name: /Open Studio/}).click();
  // A session that failed on an earlier start stays on the page until it is retried.
  const retry = page.getByRole('button', {name: 'Try again'});
  await page.getByText('Session ready').or(retry).first().waitFor({timeout: 60000});
  if (await retry.isVisible()) await retry.click();
  await page.getByText('Session ready').waitFor({timeout: 60000});
  await page.waitForTimeout(1500);
};
const dbtRun = [
  {id: 'first-dbt-run-home', path: `${PIPELINES}/home`, crop: 'page', viewport: {width: 1280, height: 800}, settle: 2000},
  {
    id: 'first-dbt-run-studio', path: PIPELINES, crop: 'page',
    prepare: async (page) => {
      await studio(page);
      await page.getByText('marts', {exact: true}).first().click();
      await page.getByText('customers.sql').first().click();
      await page.locator('.monaco-editor .view-line').first().waitFor();
    },
    settle: 2500,
  },
  {
    id: 'first-dbt-run-build', path: PIPELINES, crop: 'main', viewport: {width: 1440, height: 1000},
    prepare: async (page) => {
      await studio(page);
      await page.getByPlaceholder(/dbt build/).fill('dbt build');
      await page.getByRole('button', {name: 'Run', exact: true}).click();
      await page.getByText(/3 ok|5 ok|0 error/).first().waitFor({timeout: 120000});
    },
    settle: 2000,
  },
  {id: 'first-dbt-run-jobs', path: PIPELINES, prepare: (page) => jaffle(page, 'Jobs'), settle: 1200},
  {id: 'first-dbt-run-runs', path: `${PIPELINES}/runs`, settle: 2000},
].map((s) => ({...s, id: `ops/get-started/${s.id}`}));

const list = [
  {id: 'ops/get-started/sign-in', path: '/login', mock: signedOut, ...card},
  {id: 'ops/get-started/sign-in-break-glass', path: '/login', mock: signedOut, ...card, prepare: breakGlass},
  {
    id: 'ops/get-started/quick-start-sign-in', path: '/login', mock: signedOut, ...card,
    prepare: async (page) => {
      await breakGlass(page);
      await page.getByPlaceholder('Email').fill('admin@egret.local');
      await page.getByPlaceholder('Password').fill('Admin12345!');
    },
  },
  {
    id: 'ops/get-started/sso-keycloak', path: '/login', mock: signedOut, crop: 'page', viewport: {width: 1000, height: 640},
    prepare: async (page) => {
      await page.getByRole('button', {name: /sign in with sso/i}).click();
      await page.waitForSelector('#username', {timeout: 30000});
    },
  },
  ...dbtRun,
  {
    id: 'ops/get-started/explorer-home', crop: 'page',
    path: `${ws}/sql-lab`,
    prepare: pickConnection,
    settle: 1000,
  },
  {
    id: 'ops/get-started/engines-page',
    path: `${ws}/settings/engines`,
    // Test the seeded connection first so the Status column shows a result instead of Unknown.
    prepare: async (page) => {
      await page.getByText('Test', {exact: true}).first().click();
      await page.waitForTimeout(3000);
    },
    settle: 1500,
  },
  {
    id: 'ops/get-started/add-connection',
    path: `${ws}/settings/engines`,
    prepare: async (page) => {
      await page.getByRole('button', {name: /add connection/i}).click();
      const dlg = page.getByRole('dialog');
      await dlg.waitFor();
      await dlg.getByPlaceholder('e.g. prod-trino').fill('analytics-trino');
      await dlg.getByPlaceholder('e.g. trino.corp.local').fill('trino-demo');
      await dlg.getByPlaceholder('e.g. 8080').fill('8080');
      await dlg.getByPlaceholder('Optional').first().fill('egret');
      await dlg.getByPlaceholder('http / https').fill('http');
      await dlg.getByPlaceholder('Optional').nth(1).fill('tpch');
      await dlg.getByPlaceholder('Optional').nth(2).fill('tiny');
    },
    settle: 1000,
  },
  {
    id: 'ops/get-started/top-bar-768', crop: 'page',
    path: `${ws}/sql-lab`,
    settle: 1000,
    viewport: {width: 768, height: 640}, prepare: pickConnection,
  },
  {id: 'ops/get-started/sql-lab-run', crop: 'page', path: `${ws}/sql-lab`, prepare: runSql, settle: 800},
  {
    id: 'ops/get-started/save-as-dataset',
    path: `${ws}/sql-lab`,
    prepare: async (page) => {
      await runSql(page);
      await page.getByRole('button', {name: 'Save as dataset'}).click();
      await page.getByPlaceholder('Dataset name').fill('Order priority summary');
      await page.getByPlaceholder("What it's for").fill('Orders and revenue per order priority (tpch tiny)');
    },
    settle: 800,
  },
  {
    id: 'ops/get-started/add-metric',
    path: `${ws}/datasets`,
    prepare: async (page) => {
      await openDataset(page);
      await page.getByText(/^Metrics \(/).first().click();
      await page.getByText('+ Metric', {exact: true}).first().click();
      await page.getByPlaceholder('e.g. total_sales').fill('total_revenue');
      await page.getByPlaceholder('e.g. SUM(amount)').fill('SUM(revenue)');
      await page.getByPlaceholder('e.g. Total Sales').fill('Total revenue');
    },
    settle: 800,
  },
  {
    id: 'ops/get-started/bar-chart',
    path: `${ws}/datasets`,
    prepare: async (page) => {
      await openDataset(page);
      await page.getByText('Create chart').first().click();
      await page.waitForLoadState('networkidle');
      await page.getByText('Bar', {exact: true}).first().click();
      await page.waitForTimeout(2000);
      await page.getByText('Pick a dimension…').click();
      await page.getByText('orderpriority', {exact: true}).last().click();
      await page.getByText('add y-axis').click();
      await page.getByText('Total revenue').last().click();
    },
    settle: 3500,
  },
  {
    id: 'ops/get-started/dashboard-add-chart',
    path: `${ws}/dashboards`,
    prepare: async (page) => {
      await openDashboard(page, 'My first dashboard');
      await page.getByRole('button', {name: 'Edit', exact: true}).click();
      await page.getByRole('button', {name: 'add chart'}).click();
      await page.waitForTimeout(1200);
      await page.getByPlaceholder('search charts').fill('priority');
    },
    settle: 1500,
  },
  {
    id: 'ops/get-started/dashboard-done',
    path: `${ws}/dashboards`,
    prepare: async (page) => openDashboard(page, 'My first dashboard'),
    settle: 2500,
  },
  // The fuller dashboard of the Docker demo stack (scripts/seed_ecommerce_clone.py in the platform repo).
  {
    id: 'ops/get-started/demo-ecommerce-overview',
    path: `${ws}/dashboards`,
    prepare: async (page) => openEcommerce(page, 'Overview'),
    settle: 1500,
  },
  {
    id: 'ops/get-started/demo-ecommerce-portfolio',
    path: `${ws}/dashboards`,
    prepare: async (page) => openEcommerce(page, 'Portfolio Performance'),
    settle: 1500,
  },
  // Mailpit (outside Egret): the inbox with a report mail opened.
  {
    id: 'ops/get-started/demo-mailpit', crop: 'page',
    path: `${ws}/dashboards`,
    prepare: async (page) => {
      await page.goto(MAILPIT, {waitUntil: 'networkidle'});
      await page.getByText('My first dashboard report').first().click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
    },
    settle: 1000,
  },
];

export const shots = list.map((s) => ({crop: 'content', ...s}));
