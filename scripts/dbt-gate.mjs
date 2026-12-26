// The merge gate as the server words it (crates/egret-dbt/src/gate.rs). The fixtures have a gate of their own with other
// titles, sentences and rules, so the screenshots answer `GET …/change-requests/{n}/gate` from here.
const met = (id, title, summary, o) => ({id, title, status: 'met', summary, fix: null, waiting_on: [], evidence: {from: []}, ...o});
const fix = (text, kind, label, target = null) => ({text, action: {kind, label, target}});
const RANK = {unmet: 0, blocked: 0, pending: 1, met: 2, skipped: 2};
// The policy of a project without an egret.yml (crates/egret-dbt/src/policy.rs).
const REQUIRED = ['parse', 'lint', 'slim-build', 'tests'];

/** The gate of change request `n`. `need` is the number of approvals, `egretYml` whether the project has a policy file. */
export function gateOf(s, n, {need = 1, egretYml = false, canOverride = false} = {}) {
  const c = s.changeRequests.find((x) => x.number === n);
  const run = s.ciRuns.find((r) => r.change_request === n && r.head_sha === c.head_sha && c.ci.state !== 'stale');
  const isAuthor = c.author.user?.id === s.userId;
  const reviews = (s.rg.reviews.get(n) ?? []).filter((r) => r.state === 'active' && r.head_sha === c.head_sha && r.counts_toward_gate);
  const yes = reviews.filter((r) => r.verdict === 'approve'), no = reviews.filter((r) => r.verdict === 'request_changes');
  const rs = [
    c.status === 'open' ? met('open', 'Change request is open', 'Open.') : met('open', 'Change request is open', `The change request is ${c.status}.`, {status: 'unmet'}),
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
