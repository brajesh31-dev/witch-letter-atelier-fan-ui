# Task Notes — troubleshooting and scope boundaries

## Distinguish expected state from a defect

A draft is not a saved note; switching task retains unsent text for its original task. Programmatic replacement can prune absent-task notes, so host should reconcile a durable data source separately. No message send, actual external storage or synchronization.

## Reproduce with the public contract

tasks≤40 unique ID,label; notes≤200 unique IDs, known task, literal1–240 chars; selected ID/null controls visible notes and isolated drafts. User task/add/remove emits wla-task-notes-change action,selected,previous,note,cloned notes. Replacement tasks removes absent-ID notes; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-task-notes` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
