# Reading Timer

A local monotonic reading timer with pause, resume, reset and a moving hand on an original illustrated clock.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-reading-timer></wla-reading-timer>
```

## Public component interface

Read `running` as a boolean and `elapsed` as milliseconds. Call `start()`, `pause()` and `reset()`; these explicit methods emit a bubbling composed `wla-reading-timer-change` with action, running, and elapsed after a state transition. Disabling or disconnecting freezes elapsed silently and clears the interval. Reconnecting never starts it automatically. Timer values use performance.now rather than wall-clock changes. Reset stops the timer and sets elapsed to zero. The component neither persists readings nor uses network/time services.

## Accessibility, customization and lifecycle

Native start/pause/resume and reset buttons retain familiar keyboard operation. An accessible text output presents elapsed time without continuous live announcements; a separate status announces state transitions. Title slot, panel, clock, elapsed parts support customization. Reduced motion suppresses transition styling; clock geometry is decorative. Disabled or detached instances stop intervals.

## Verification

Check time increases while running, stays fixed while paused or detached, resumes from retained elapsed, resets, and remains isolated from a second timer. The browser fixture uses actual asynchronous waits. See `test.html` for the standalone browser fixture and `demo.html` for two independent live instances.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-reading-timer --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
