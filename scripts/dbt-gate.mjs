// The merge gate as the server words it (crates/egret-dbt/src/gate.rs). The fixtures have a gate of their own with other
// titles, sentences and rules, so the screenshots answer `GET …/change-requests/{n}/gate` from here.
const met = (id, title, summary, o) => ({id, title, status: 'met', summary, fix: null, waiting_on: [], evidence: {from: []}, ...o});
const fix = (text, kind, label, target = null) => ({text, action: {kind, label, target}});
const RANK = {unmet: 0, blocked: 0, pending: 1, met: 2, skipped: 2};
// The policy of a project without an egret.yml (crates/egret-dbt/src/policy.rs).
const REQUIRED = ['parse', 'lint', 'slim-build', 'tests'];

/** The gate of change request `n`. `need` is the number of approvals, `egretYml` whether the project has a policy file,
 * `owner` a group whose approval is still missing. */
export function gateOf(s, n, {need = 1, egretYml = false, canOverride = false, owner = null} = {}) {
  const c = s.changeRequests.find((x) => x.number === n);
  const run = s.ciRuns.find((r) => r.change_request === n && r.head_sha === c.head_sha && c.ci.state !== 'stale');
  const isAuthor = c.author.user?.id === s.userId;
  const reviews = (s.rg.reviews.get(n) ?? []).filter((r) => r.state === 'active' && r.head_sha === c.head_sha && r.counts_toward_gate);
  const yes = reviews.filter((r) => r.verdict === 'approve'), no = reviews.filter((r) => r.verdict === 'request_changes');
  const rs = [
    c.status === 'open' ? met('open', 'Pull request is open', 'Open.') : met('open', 'Pull request is open', `The pull request is ${c.status}.`, {status: 'unmet'}),
    met('not_draft', 'Ready for review', 'Not a draft.'),
    met('mergeable', 'No conflicts', 'Mergeable.'),
    met('fresh_head', 'Up to date', 'The head is the one evaluated.'),
    ...REQUIRED.map((name) => {
      const id = `checks:${name}`, title = `Check ${name}`, check = run?.checks.find((k) => k.name === name);
      if (!check) return met(id, title, `${name} has not run on this head.`, {status: 'unmet', fix: fix('Run CI on this head.', 'rerun_ci', 'Re-run checks')});
      if (check.status === 'passed' || check.status === 'skipped') return met(id, title, `${name} ${check.status}.`);
      return met(id, title, `${name} ${check.status}.`, {status: 'unmet', fix: fix('Open the check, fix the cause and push, or re-run checks.', 'open_check', 'Open check', name)});
    }),
    met('approvals', 'Approvals', `${yes.length} of ${need} approvals.`, {
      evidence: {from: yes.map((r) => r.reviewer.user), have: yes.length, need},
      ...(yes.length < need ? {status: 'unmet', fix: fix('Ask a teammate who did not write the change to review it.', 'request_review', 'Request review')} : {}),
    }),
    no.length
      ? met('no_changes_requested', 'No open change requests', 'A reviewer asked for changes.', {status: 'unmet', evidence: {from: no.map((r) => r.reviewer.user)}, fix: fix('Address the comments, then ask the reviewer to approve or dismiss.', 'request_review', 'Request review')})
      : met('no_changes_requested', 'No open change requests', 'Nobody asked for changes.'),
    met('host_protection', 'Host rules', 'The host has no objection.'),
    met('policy_valid', 'Policy', egretYml ? 'egret.yml is valid.' : 'No egret.yml yet; the defaults apply.'),
  ];
  if (owner) rs.push(met(`owners:${owner}`, `Owner approval: ${owner}`, `models/marts/ needs one approval from ${owner}.`, {status: 'unmet', waiting_on: [{group: owner}], evidence: {from: [], have: 0, need: 1}, fix: fix(`Ask ${owner} to approve.`, 'request_review', 'Request review')}));
  rs.sort((a, b) => RANK[a.status] - RANK[b.status]);
  const next = rs.find((r) => r.status !== 'met' && r.status !== 'skipped');
  const may = s.permissions.includes('dbt:merge');
  return {
    head_sha: c.head_sha, evaluated_at: c.updated_at, can_merge: !next,
    classification: {class: 'minor', reasons: [], computed_for_head: c.head_sha},
    policy: {source: egretYml ? 'egret_yml' : 'default', source_sha: egretYml ? '5c1d9e0a7b3f4e2d8a6c0b1f9e7d3a5c2b4f6e80' : null, floor_applied: false, errors: []},
    next_step: next ? {requirement_id: next.id, text: next.fix?.text ?? next.summary} : null,
    requirements: rs,
    methods: {allowed: ['squash'], default: 'squash'},
    viewer: {
      can_review: s.permissions.includes('dbt:review') && !isAuthor,
      can_merge: may && !next,
      can_override: canOverride && !isAuthor,
      why_not_merge: !may ? 'You do not have the right to merge.' : next ? next.fix?.text ?? next.summary : null,
    },
  };
}

/** For `serve({extra})`. */
export const mergeGate = (o) => (path, method, url, s) => {
  const m = method === 'GET' && /\/change-requests\/(\d+)\/gate$/.exec(path);
  return m ? {status: 200, body: gateOf(s, Number(m[1]), o)} : undefined;
};

/** The deploy gate of an environment's release as the server words it (crates/egret-dbt/src/deploy_gate.rs), everything met. */
export const deployGate = ({env = 'prod', approvals = 1} = {}) => (path, method, url) => {
  const m = method === 'GET' && /\/releases\/([^/]+)\/deploy-gate$/.exec(path);
  if (!m) return undefined;
  const from = url.searchParams.get('backfill_from'), to = url.searchParams.get('backfill_to');
  const days = from && to ? (Date.parse(to) - Date.parse(from)) / 864e5 + 1 : 0;
  const skipped = {status: 'skipped'};
  return {status: 200, body: {
    release_id: m[1], environment_id: url.searchParams.get('environment') ?? 'env1', kind: 'promote', evaluated_at: '2026-12-10T10:00:00Z', can_deploy: true, next_step: null,
    requirements: [
      met('env_access', 'Deploy access', `You may deploy to ${env}.`),
      met('not_already_deployed', 'Not already running', 'The environment does not run this release yet.'),
      met('no_deploy_in_progress', 'No deployment in progress', 'Nothing else is deploying here.'),
      met('freeze_window', 'Freeze window', 'Not in a freeze window.'),
      met('approvals', 'Approvals', `Does not block the request; the deployment then waits for ${approvals} approval(s).`, skipped),
      days > 1
        ? met('backfill_approval', 'Backfill approval', `A backfill over ${days} partitions in production needs an approval; the deployment will wait for one.`)
        : met('backfill_approval', 'Backfill approval', 'Not a backfill over many partitions in production.', skipped),
      met('approver_not_requester', 'Someone else approves', 'No deployment waits for an approval.', skipped),
      met('release_from_gated_merge', 'Release from a gated merge', 'The release was built from a merge that passed the gate.'),
    ],
    viewer: {can_request: true, why_not: null},
  }};
};
