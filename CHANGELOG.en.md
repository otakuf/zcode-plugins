# Changelog

Plugin change history. Only changes to the plugins themselves are recorded here.

Based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versioned per [SemVer](https://semver.org/).

Русская версия: [CHANGELOG.md](CHANGELOG.md)

## [continue-work-button]

### [0.2.0] — 2026-12-01

#### Added

- Plugin settings (Settings → Plugins → Configure): button label, hover tooltip and prompt text
- Live button refresh when settings change (no restart needed)

#### Changed

- The prompt is now read on every button click — text changes apply instantly

### [0.1.2] — 2026-12-01

#### Fixed

- Extension activation failed due to an invalid scope format in `slots.update` (object instead of the `"app"` string) — the button never appeared

### [0.1.1] — 2026-12-01

#### Fixed

- Added the `onAvailable` activation event — without it the extension only activated on command invocation, so the button was never created

### [0.1.0] — 2026-12-01

#### Added

- A "⚡ Continue" button in the chat composer (`composer.status` slot) with the "Продолжить работу" hover tooltip
- Sending a configurable prompt into the current session on click (via `sessions.sendToSession`, queued if the agent is busy)
- First use asks for one-time `sessions.write` consent
