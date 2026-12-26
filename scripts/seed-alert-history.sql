-- Gives the alert "Pending orders above 100" a run history of several days, as a scheduler that has been up that long writes it.
-- Only for a throwaway stack. Usage: docker exec -i <stack>-postgres-1 psql -U egret -d egret < scripts/seed-alert-history.sql
WITH a AS (SELECT id FROM automation.schedules WHERE name = 'Pending orders above 100' AND deleted_at IS NULL),
gone AS (DELETE FROM automation.schedule_runs WHERE schedule_id IN (SELECT id FROM a))
INSERT INTO automation.schedule_runs (id, schedule_id, state, started_at, ended_at, value, error, notification_sent_at)
SELECT gen_random_uuid(), a.id, r.state, now() - r.ago, now() - r.ago, 363, r.error, CASE WHEN r.error IS NULL THEN NULL ELSE now() - r.ago END
FROM a, (VALUES
  ('grace', interval '17 minutes', NULL),
  ('error', interval '40 minutes', 'webhook example.com: webhook returned 405'),
  ('error', interval '1 day', 'webhook example.com: webhook returned 405'),
  ('error', interval '2 days', 'webhook example.com: webhook returned 405'),
  ('error', interval '3 days', 'webhook example.com: webhook returned 405')
) AS r(state, ago, error);
UPDATE automation.schedules SET last_state = 'grace', last_eval_at = now() - interval '17 minutes', last_value = 363 WHERE name = 'Pending orders above 100';
