// Screenshots for the read-only Legacy workflows page (area: workspace-settings), on an in-memory server: a demo stack has no
// legacy flows and the API no longer lets one be made. Same helpers as dbt-studio.mjs; the comment there says how to run them.
import {WS} from '../dbt-mock.mjs';
import {shot} from './dbt-studio.mjs';

const ENGINE = `/explore/${WS}/settings/pipelines/legacy-workflows`;
const EXEC = '5e5e5e5e-0000-4000-8000-0000000000aa';
const flow = (namespace, flow_id, state) => ({id: `id-${namespace}-${flow_id}`, namespace, flow_id, state, created_by: 'u1', created_by_name: 'Alice Nguyen', created_at: '2026-10-01T00:00:00Z', updated_at: '2026-10-02T00:00:00Z'});
const FLOWS = [flow('sales', 'daily-load', 'live'), flow('sales', 'refresh-cache', 'live'), flow('ops', 'nightly-cleanup', 'disabled')];
const TRASHED = [{...flow('ops', 'old-job', 'disabled'), deleted_at: '2026-10-20T00:00:00Z', latest_version: 2}];
const EXECUTION = {
  id: EXEC, flow_id: 'id-sales-daily-load', namespace: 'sales', flow_key: 'daily-load', state: 'FAILED', history: ['CREATED', 'RUNNING', 'FAILED'], inputs: {}, seq: 1,
  execution_trigger: null, effective_labels: [], attempt_number: 1, origin_offset_ms: 0, replayed_from_execution_id: null, parent_execution_id: null, trigger_execution_id: null, loop_index: null, loop_value: null,
  created_at: '2026-10-10T09:59:00.000001Z', started_at: '2026-10-10T10:00:00.000001Z', ended_at: '2026-10-10T10:01:05.000001Z', updated_at: '2026-10-10T10:01:05.000001Z',
  source: 'id: daily-load\nnamespace: sales\ntasks:\n  - id: extract\n    type: io.kestra.plugin.core.log.Log\n    message: hi\n', runs: [], can_manage: true, worker_enabled: true, paused_by_hand: false, idle: true,
};
const extra = (path, method, url) => {
  const p = path.split(`/api/ws/${WS}/workflows/`)[1];
  if (p === undefined) return undefined;
  if (p === 'flows') return {status: 200, body: url.searchParams.get('trashed') ? TRASHED : FLOWS};
  if (p === 'executions') return {status: 200, body: {rows: [], total: 0, limit: 50, offset: 0}};
  if (p === `executions/${EXEC}`) return {status: 200, body: EXECUTION};
  if (p === `executions/${EXEC}/graph`) return {status: 200, body: {graph: {nodes: [{uid: 'start:flow', node: 'start'}, {uid: 'end:flow', node: 'end'}], edges: [], clusters: []}, states: {}}};
  return {status: 200, body: []};
};
const legacy = (id, path, wait) => ({
  ...shot('', `${ENGINE}/${path}`, (f) => new f.FakeDbtServer({permissions: ['dbt:read', 'workflow:read', 'workflow:manage', 'workspace:manage_members']}), (page) => page.getByText(wait).first().waitFor(), {serve: {extra, features: ['dbt', 'sql_lab', 'workflows']}}),
  id: `workspace-settings/${id}`,
});

export const shots = [
  legacy('workflow-engine-light', 'flows', 'daily-load'),
  legacy('legacy-execution-light', `executions/${EXEC}/overview`, EXEC),
  legacy('legacy-trash-light', 'flows?view=trash', 'old-job'),
];
