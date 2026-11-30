# Changelog

All notable changes to EZ PM2 GUI are documented in this file.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).  
This project adheres to [Semantic Versioning](https://semver.org/).

---

## [1.16.1] - 2026-11-30

### Fixed

- PM2 starts your app with the Python interpreter you enter. With auto setup enabled, dependencies install into the same virtual environment.

## [1.16.0] - 2026-11-25

### Added

- Install or configure the featured pm2-notifier module, open its setup guide, and manage modules with scoped package names.

## [1.15.0] - 2026-11-25

### Added

- Use Cmd+K or Ctrl+K to find pages and processes on the selected server. Open logs or confirm a restart or stop for a specific PM2 instance.

## [1.14.0] - 2026-11-25

### Added

- Run HTTP and TCP checks in the background, set alert rules for local or connected remote processes, and review alert history or send webhook notifications.

## [1.13.1] - 2026-11-19

### Fixed

- Live Metrics sends process actions to the server shown in the process list. A pending confirmation keeps its original server and PM2 process ID when you switch servers.
- Cluster Management reads details, scales instances, changes execution mode, and reloads the process on the selected server. Switching servers clears the previous selection, including when both hosts have a process with the same PM2 ID.

## [1.13.0] - 2026-10-13

### Added

- **Persistent AI analysis sidebar** — separate questions and safe Markdown responses, suggested follow-up questions, SQLite snapshots/request-response history, and cancellable background jobs that survive hiding the sidebar or reloading the browser. Backend-interrupted jobs are recorded without automatically resubmitting them.
- **Cloud model selection** — Ollama local/cloud models and optional model overrides for Claude Code, Codex, Cursor Agent, and GitHub Copilot CLI, with explicit cloud-sharing consent.
- **Reversible TSLN log profile** — redact first, verify exact evidence round trips, and choose TSLN only when the complete prompt is smaller in UTF-8 bytes than JSON; fall back to JSON otherwise. Stored snapshots and capture limits remain unchanged; token savings are not guaranteed.
- **Sidebar Connect action** — connect a disconnected remote server directly from the process tree, with progress, retryable errors, and immediate process-list updates.
- **TSLN documentation and demos** — Markdown and rendered guides, the engrXiv paper in Help, and two captioned 1080p repository videos with separate ElevenLabs narration/music tracks and production metadata.

### Changed

- Provider discovery runs once from the backend at startup and caches successful results. Manual refreshes share a scan; opening AI settings or restoring chats reads the cache.
- Documentation links use `https://ezpm2gui.chandanbhagat.com.np/`.

### Fixed

- Remote log analysis accepts valid connection IDs containing dots.
- Disconnect notifications are deduplicated per outage, with stale polling responses guarded.
- Remote sidebar and server selection refresh after connection changes without reloading the page.
- Removing password protection resumes the mounted sidebar without a reload; logout and protected sessions still suspend stale requests.
- The development WebSocket proxy handles only Socket.IO paths, preventing interception of webpack's `/ws` connection and related reset/write-after-end errors.

## [1.12.0] - 2026-10-12

### Added
- **AI log analysis with installed CLIs** — analyze recent raw local or remote PM2 logs using Claude Code, Codex, Cursor Agent, GitHub Copilot CLI, or a downloaded local Ollama model. Cloud CLIs reuse the user's existing sign-in; no separate API key is required when already authenticated.
- **Reviewable log snapshots** — preview bounded, numbered stdout and stderr with common credentials redacted before analysis. Cloud providers require explicit consent; diagnostic reports suggest checks without modifying applications.
- **Help page and demo library** — browse and play the published product walkthrough and AI log analysis demo from the application sidebar, with links to documentation and the user guide.
- **`EZPM2GUI_CONFIG_DIR`** — optional directory for runtime state (`auth.json`, session tokens, remote connections, cron jobs, metrics DB). Set it in the systemd `EnvironmentFile` (e.g. `/etc/ezpm2gui`) so `npm i -g` no longer wipes the GUI password and remotes. Unset, files still live in `dist/server/config`. Existing package config is copied into an empty override directory once on first start.
- **`EZPM2GUI_SECRET` documented** — encryption key for at-rest remote credentials; README lists it next to `PORT`/`HOST`.

### Changed
- Improved text contrast, responsive sizing, and shared theme colors across the application and documentation website.

### Fixed
- Password setup, session rotation, locking, and expiry now update the mounted app without a page reload. Stale unauthorized responses cannot clear a newer session.
- Generated runtime configuration, sessions, and metrics databases are excluded from the npm package; only default project templates are shipped from the build's configuration directory.

## [1.10.0] - 2026-05-28

### Added
- **Full i18n / multi-language support** — entire UI is now internationalised using `i18next` + `react-i18next`. Every page, component, dialog, toast, tooltip, and navbar label is driven by translation keys.
- **English (en) locale** — complete `translation.json` covering all UI strings; serves as the fallback language.
- **Nepali (ne) locale** — full Nepali translation for all UI strings; first non-English language shipped.
- **Language Switcher component** — `LanguageSwitcher.tsx` added to the navbar; selected language persists via `localStorage` (`ezpm2gui-language` key).
- **Contributor translation guide** — `CONTRIBUTING_TRANSLATIONS.md` added to the repository so the community can add new locales.

### Changed
- All hardcoded English strings across Dashboard, System Metrics, Monitoring, Metrics, Log Viewer, Deploy, Cluster, Modules, Cron Jobs, Settings, Remote Connections, and utility dialogs replaced with `t('key')` calls.
- Chinese (zh) locale removed from active language list (translation file retained for future contribution).

---

## [1.9.0] - 2025-07-11

### Added
- **End-to-end password encryption for remote connections** — browser generates a one-time AES-256-GCM key, wraps it with the server's RSA-OAEP public key, and encrypts credentials before transmission. Server decrypts via `decryptTransitPayload()`. Backward-compatible with legacy plain-string fields via `decryptField()`.
- **Sidebar quick-action buttons** — per-process restart, start/stop, and logs buttons revealed on hover in the sidebar process tree.
- **Log viewer search highlighting** — search term matches are highlighted inline in both `LogStreamEnhanced` and `EnhancedLogManagement` components.
- **Log timestamp range filter** — filter log output by start/end timestamp; polling automatically pauses while filter is active to preserve the snapshot.
- **Remote log polling** — logs from remote servers are periodically fetched and displayed in a floating log panel.
- **Configurable dev proxy** — new `setupProxy.js` replaces the static `proxy` field in `src/client/package.json`; reads `REACT_APP_API_URL` or defaults to `http://localhost:3101`.
- **Port and host from environment** — server reads `PORT` and `HOST` from environment variables with sane defaults (`3101` / `localhost`).

### Changed
- Theme and active-server preferences now persist across page reloads via `localStorage`.
- Remote Connections UI: improved start/stop button styling.

### Fixed
- Removed extra blue focus ring on MUI `OutlinedInput` components (CSS override in both `App.tsx` theme and `index.css`).

---

## [1.8.0] - 2024-12-01

### Added
- Advanced Monitoring Dashboard with real-time performance charts and health scoring.
- Metrics page with live per-process sparklines (rolling 1-hour window, updated every 3s).
- Metrics History tab backed by SQLite for long-term CPU and memory charts.
- Remote Server Management — connect and manage PM2 on remote servers via SSH.
- Cron Jobs — schedule recurring tasks with a visual cron expression builder.
- What's New page and in-app changelog viewer.
- Page-level authentication support.

### Changed
- UI migrated to Tailwind CSS for a compact, responsive, dark/light-friendly design.

---

## [1.6.0] - 2024-09-01

### Added
- Enhanced log streaming with WebSocket-based real-time updates.
- Process detail page with per-process performance charts.
- Ecosystem configuration generator.
- PM2 module management.

---

## [1.5.0] - 2024-07-01

### Added
- System metrics dashboard (CPU cores, memory, load averages, uptime).
- Cluster management UI — scale instances, switch fork/cluster mode, zero-downtime reload.

---

## [1.4.0] - 2024-05-01

### Added
- Application deployment form — launch new PM2 processes from the UI.
- Dark/light mode toggle.
- Filter processes by status or name.

---

## [1.3.0] - 2024-03-01

### Added
- Initial public release.
- Real-time process monitoring via WebSocket (Socket.IO).
- Start, stop, restart, and delete PM2 processes from the browser.
- Process CPU and memory charts.
