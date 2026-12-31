// Screenshots of mentions in Egret Plan (area: dbt-studio): the picker, a sent comment and the Home inbox.
// Served like dbt-studio.mjs; the planning answers come from the platform's Playwright mock (tests/e2e/planningMock.ts).
//   PLATFORM=<platform>/frontend BASE=http://localhost:<port> node scripts/screenshots.mjs dbt-studio/plan-mention-picker …
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {WS, fixtures, serve} from '../dbt-mock.mjs';
import {shot as studio, observed, OBS} from './dbt-studio.mjs';

const TITLE = 'Book refunds on the order day';
const at = (iso) => `2026-12-${iso}:00Z`;

/** The issue EG-9 with a mention in its description and in one comment. */
async function planning() {
  await fixtures(); // lets Node import the platform's TypeScript
  const root = process.env.PLATFORM;
  const load = (path) => import(pathToFileURL(join(root, path)).href);
  const {PlanningMock} = await load('tests/e2e/planningMock.ts');
  const {PERSON, issue, issueDetail, timelinePage, timelineEntry} = await load('src/routes/pipelines/planning/__tests__/planData.ts');
  const {lan, minh, ha} = PERSON;
  const detail = issueDetail({
    ...issue({number: 9, key: 'EG-9', title: TITLE, status: 'in-progress', type: 'bug', author: lan, assignees: [ha], created_at: at('08T08:00')}),
    parent: null,
    description: `Refunds are booked on the day they are paid out. @[${ha.id}], can you move them to the day of the order?`,
    mentions: [ha],
    text_version: 1,
  });
  const comment = timelineEntry({
    id: 'c1', actor: lan, created_at: at('09T09:30'), can_edit: false, can_delete: false,
    body_md: `@[${minh.id}] the finance report reads this table. Please check it before we merge.`,
    mentions: [minh],
  });
  const mock = new PlanningMock();
  mock.answer = (req) => {
    if (req.path === `/ws/${WS}/dbt/plan/issues/9`) return {body: detail};
    if (req.path === `/ws/${WS}/dbt/plan/issues/9/timeline`) return {body: timelinePage([comment])};
    return undefined;
  };
  return mock;
}

const extra = (path, method, url) => {
  if (!path.startsWith(`/api/ws/${WS}/dbt/plan/`)) return undefined;
  if (method === 'POST' && path.endsWith('/read')) return {status: 200, body: {}};
  const reply = extra.mock.handle(method, url, undefined);
  return {status: reply.status ?? 200, body: reply.body ?? {}};
};

const issuePage = (id, act, rest) => ({
  id: `dbt-studio/${id}`,
  path: `/pipelines/${WS}/issues/EG-9`,
  viewport: {width: 900, height: 1200},
  settle: 700,
  mock: async (page) => {
    extra.mock = await planning();
    const f = await fixtures();
    await serve(page, new f.FakeDbtServer({permissions: ['dbt:read', 'dbt:plan:read', 'dbt:plan:write']}), {extra});
  },
  prepare: act,
  ...rest,
});

const commentBox = (page) => page.getByRole('textbox', {name: 'Comment', exact: true});

/** From the top of one element to the bottom of another, as wide as the first: the side column stays out. */
const between = (from, to) => async (page) => {
  const a = await page.locator(from).boundingBox(), b = await page.locator(to).boundingBox();
  return {x: a.x - 16, y: a.y - 16, width: a.width + 32, height: b.y + b.height - a.y + 24};
};

const inbox = observed((s) => {
  s.inbox = [
    {kind: 'plan_notice', title: `EG-9 ${TITLE}`, status: 'mentioned', waiting_on: null, updated_at: at('10T07:40'), href: `/pipelines/${WS}/issues/EG-9`},
    {kind: 'plan_notice', title: 'EG-12 Add a freshness test to raw orders', status: 'assigned', waiting_on: null, updated_at: at('09T15:10'), href: `/pipelines/${WS}/issues/EG-12`},
  ];
});

export const shots = [
  issuePage('plan-mention-picker', async (page) => {
    await commentBox(page).pressSequentially('I checked the totals, @');
    await page.getByRole('option', {name: 'minh'}).waitFor();
  }, {crop: between('[data-name="comment c1"]', 'role=button[name="Comment"s]'), pad: 0}),
  issuePage('plan-mention-comment', async (page) => page.locator('[data-mention]').first().waitFor(), {crop: between('[data-name="comment c1"]', '[data-name="comment c1"]'), pad: 0}),
  studio('plan-mention-inbox', 'home', inbox, async (page) => page.getByText(`EG-9 ${TITLE}`).first().waitFor(), OBS),
];
