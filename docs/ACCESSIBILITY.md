# Accessibility and interaction checks

This project uses native HTML controls first. The accessibility design is not a blanket certification of every eventual consumer application. The actual browser contract tests check specific behaviors and semantics, and direct public interactions establish deployment usability. No report should equate a successful syntax check or screenshot with a complete assistive technology audit.

## Native mechanisms

Buttons, radios, checkboxes, number inputs, date inputs, time inputs, ranges, searchable/filterable lists, and textareas use ordinary browser focus semantics. Controls have names or are associated with visible labels. The disabled state is enforced both visually and functionally; programmatic updates may still be allowed by the public API as documented. Text validation errors are exposed through visible status, not only color.

- Selection: verify checked or pressed state, no-crossing boundaries, and independent multi-instance behavior.
- Editing: verify a meaningful change event, invalid input handling, exact text preservation, empty-state behavior, and ability to undo or clear when the control supports it.
- Lists: verify labels for add/edit/remove and movement controls; after deleting or moving an item, restore focus to a suitable interactive target.
- Progress: expose numeric/text meaning in addition to bars, stamps, markers, clocks or decorative ribbons.
- Timing: start, pause, continue or reset locally without unexpected automatic actions. Do not announce every timer tick through a live region.
- Date/time: make boundaries and validation explicit; no invisible rounding or calendar writes beyond the documented local calculation.

## Styling and user preferences

The default original ink, paper and sage colors are deliberately legible in regular control states. A consumer can override design tokens and color schemes but is then responsible for evaluating contrast, focus outlines, and disabled/read-only state visibility. The Palette Compare component computes the ratio for two opaque sRGB colors to inform this evaluation; it is not a full WCAG compliance tester.

Motion helps communicate the transition in the preview: a marker moves to an interval endpoint, a stamp settles onto a letter, or a card moves to a different location. The reduced-motion media query turns off nonessential animation. Every control also reports its state through text or native semantics. No autoplay sound, music cue, or external audio is required to use the controls.

## Practical verification matrix

Use a keyboard to reach each native control via Tab, trigger it with Space or Enter, and test arrows where native ranges, radios, number inputs or select controls support them. Confirm focus remains predictable after a list update. Test a narrow viewport so content wraps or scrolls without clipping important labels. Test two instances side by side, editing only the first. Verify the second retains its independent state even after the first is disconnected and reconnected.

The hosted Chromium test suite is the reproducible baseline for state, events and lifecycle. Public gallery verification checks that the same components actually arrive and respond after deployment. Screen reader combinations, browser-specific date picker UI, OS high-contrast settings and wider assistive technology evaluation may require additional manual test passes; until observed, report those as unverified.


## Host integration and version discipline

Run manual keyboard/focus and reflow on actual installed component version with your own host theme; source docs do not repack historical component bytes. Native property writes often silent, user-driven event meaningful, explicit timer methods exception. Test two independent instances, disabled and edge focus, required vs optional and blocked checklist cascades separately. Source historical test matrix is not certification of a changed host. Keep decorative motion and style independent of actual state; no audio/media. [Installation](INSTALLATION.md), [Troubleshooting](TROUBLESHOOTING.md).
