# Changelog

All notable changes to Hendo's Pages are documented here.

---

## [Unreleased]

---

## 2026-05-14 — Theming System

### Added
- 5 hand-crafted themes: Midnight (purple), Eclipse (crimson), Forest (emerald), Ocean (cyan), Ember (amber)
- Auto theme mode — picks theme automatically based on time of day (morning=Ember, day=Ocean, evening=Midnight, night=Eclipse)
- Custom colour picker — any hex colour generates a full site palette via HSL colour math
- Live hover preview — hovering a theme option previews it on the entire page before committing
- Cinematic aurora morphing — `@property` typed CSS variables enable smooth 600ms colour transitions on orb backgrounds
- Zero-flash theme loader — inline script in `<head>` applies theme before first paint
- Floating theme switcher UI (bottom-right) with palette icon button, slide-up panel, colour wheel

### Changed
- `shared/css/base.css`: `@property` declarations for 7 key colour variables; 5 `[data-theme]` blocks; body/orb transitions
- `shared/js/utils.js`: Full `Theme` object with `get`, `set`, `apply`, `applyCustom`, `generatePalette`, colour math helpers
- `index.html`: Linked `shared/css/base.css`; all hardcoded `#7c3aed` values replaced with CSS variables

---

## 2026-05-14

### Added
- `shared/css/base.css` — unified design system: CSS tokens, aurora background, cards, inputs, buttons, scrollbar
- `shared/js/utils.js` — shared utilities: Store (localStorage), debounce, formatDate, escapeHtml, generateId
- `assets/` directory for future media (icons, images, audio)
- `CHANGELOG.md` — this file

### Changed
- All app HTML files moved from root to `apps/` directory (git history preserved)
- `index.html` card links updated to `apps/*.html`
- All app back links updated from `index.html` to `../index.html`
- `README.md` updated to reflect new structure, design tokens, and workflow rules

---

## 2026-05-13 and earlier

### Added
- `apps/calculator.html` — scientific calculator with token-based expression engine, memory, history, deg/rad toggle
- `apps/weather.html` — real-time weather via Open-Meteo, city search, hourly + 7-day forecast, °F/°C toggle
- `apps/notes.html` — split-pane note editor with auto-save, full-text search, localStorage persistence
- `apps/pomodoro.html` — Pomodoro timer with SVG ring, Work/Break/Long Break modes, audio chime, notifications
- `apps/askhendo.html` — AI voice assistant (Claude Haiku + ElevenLabs TTS) with conversation history
- `apps/todo-list.html` — task manager with priority levels, due dates, overdue detection, filter tabs
- `apps/world-clock.html` — live clocks for 60+ cities, day/night indicators, local timezone auto-detected
- `apps/currency-converter.html` — real-time exchange rates via Frankfurter API, 35+ currencies
- `apps/calendar.html` — monthly calendar with event management, event pills, localStorage persistence
- `index.html` — home page with app grid, time-based greeting, live clock
