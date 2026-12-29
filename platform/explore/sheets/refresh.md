---
sidebar_position: 10.5
---

# Scheduled refreshes

A workbook in the **On a schedule** refresh mode moves its shared refresh point at the times set in **Data → Refresh settings…**. The schedule belongs to the workbook's owner and runs as them: every query reads only what the owner may read. Refreshing works the same while people edit together; see [Edit together](./edit-together.md#refresh).

## When it runs

- **One run a day, also when the clocks change.** A daily or weekly schedule runs exactly once per local day in its time zone. On the day the clocks spring forward, a time that does not exist (02:30 in `Europe/Berlin`) runs once at the first time that does exist after the gap (03:00). On the day the clocks fall back, the repeated hour runs once, not twice. An hourly schedule runs every real hour.
- **Up to 30 minutes late after a restart or deployment.** A firing missed while the server was down starts within 30 minutes of it coming back, once. A later missed firing is skipped to the next time; a long outage does not start a burst of catch-up runs.
- **Overlap.** While a run of the workbook is still going, a firing that becomes due waits and is dropped rather than starting a second run beside it.

## Retry and failures

- When a run fails and every failed tab timed out, the first attempt is retried once after **5 minutes**. The retry checks the owner's access again first. The first timeout sends no email.
- A second timeout, or any other failure (a lost source, a missing table, an engine error), moves on to the next scheduled time and sends the owner one email. A lost source is not a pause: it stays scheduled and the next run tries again.

## Paused when the owner loses access

Before every attempt the server checks that the owner is still active, that the **Egret Sheets** module is on for the workspace, and that the owner still has write access to the workbook (not demoted to viewer, not denied on the workbook or its folder).

- **Sheets switched off:** the run is skipped, no query runs, the schedule is kept and resumes when the module is turned on again.
- **Owner removed or deactivated:** the schedule pauses with reason `owner_inactive`, no query runs and no email is sent.
- **Owner lost write access:** the schedule pauses with reason `owner_no_access`, no query runs and no email is sent. The audit log records `sheet.refresh_paused` with `code: "owner_no_access"`.

A workbook in an **archived** workspace is not paused: its schedule stays on, no run happens while the workspace is archived, and the due firing waits for the workspace to become active again (a firing more than 30 minutes late then follows the late-start rule above).

In both pause cases the banner on the workbook reads: *Paused: the owner can no longer update this workbook. Restore their access, or duplicate the workbook and schedule the copy.* Restore the owner's access first, then the owner turns **Run this schedule** back on in the refresh settings. Only the owner can do that. A workspace admin can pause a schedule, and anyone who can write the workbook can duplicate it and schedule the copy (the caller becomes the owner of the copy).

## Configuration and upgrades

- Scheduled refreshes run when `[automation] enabled` is true, the default. The workflow worker and scheduler settings have no effect on them. A replica with `automation.enabled = false` serves and shows schedules but runs none.
- The schedule rows are kept equal to the workbook policies at start and every 10 minutes, and any change is saved at once.
- **Upgrade note.** After upgrading, schedules that never ran because the old workflow scheduler was off start to run. The first repair pass runs when the server starts; a firing due in the minutes between the database migration and that pass is missed.

## Who can change a schedule

Only the workbook's owner can set, change or enable a schedule; a workspace admin can pause it or block new schedules. See [Egret Sheets settings](./settings.md#schedules) for the administrators' schedules list and the module switch.
