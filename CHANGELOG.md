# Changelog

All notable changes to Hendo's Pages are documented here.

---

## [Unreleased]

---

## 2026-05-14 — Bulletin Board

### Added
- `apps/bulletin.html`: Shared message board — visitors post a name + message (280 char limit), all notes displayed in a card grid in reverse-chronological order
- Color-coded name dots (hashed from name), subtle card rotation for corkboard feel, character counter, Ctrl+Enter to post
- `GET /bulletin` + `POST /bulletin` worker routes with Cloudflare KV storage, 10-minute per-IP rate limiting, 100-message cap
- `worker/bulletin-routes.js`: Worker snippet with KV setup instructions
- `index.html`: Bulletin Board card added to app grid

---

## 2026-05-14 — Daily Brief

### Added
- `apps/daily-brief.html`: AI-powered cinematic daily brief — full-screen, no chrome
- **Weather-reactive aurora** — orb colors shift to match conditions: clear=cyan-blue, rain=indigo, snow=cyan-white, storm=red-orange, fog=slate
- **Morning brief (6–11am)**: Claude writes 60-90 second prose from weather + tasks + calendar events; ElevenLabs auto-speaks on load
- **Evening reflection (5–9pm)**: Wind-down mode — open tasks, tomorrow preview, closing Stoic thought
- **Anytime check-in**: Midday fallback mode with shorter prose
- **24-hour localStorage cache** (`hendos-brief-cache`) — same date + mode reuses cached text; regenerate button clears and re-fetches
- **Word-by-word typewriter animation** — 52ms/word stagger with CSS opacity fade
- **Play/pause + regenerate controls** — fixed bottom-center, fade in after brief loads
- **Graceful offline fallback** — if worker unavailable, shows local summary (weather + task count) without AI
- `worker/brief-route.js`: Cloudflare Worker `/brief` route snippet to add to AskHendo worker
- `index.html`: Daily Brief card added as first card in app grid with AI badge

---

## 2026-05-14 — Weather App Rebuild

### Changed
- `apps/weather.html`: Complete ground-up rewrite with professional-grade features

### Added
- **Leaflet.js interactive map** — CartoDB Dark Matter tiles matching the site's `#06060f` aesthetic
- **RainViewer animated radar** — real-time radar frames from the last ~90 minutes, 600ms/frame animation
- **Satellite infrared layer** — toggle between Radar / Satellite / Off; layers animate in sync
- **Play/pause + timeline scrubber** — click any position on the scrubber to seek to that radar frame
- **Floating conditions overlay** on the map: temperature, condition, city name, feels like, humidity
- **NWS severe weather alert banner** — auto-fetched for US locations; color-coded by severity
- **24-hour rain probability chart** — bar chart with percent labels, highlights current hour
- **24-hour horizontal hourly scroll** — time, icon, temp; touch/drag scrollable on mobile
- **8-metric conditions grid** — Wind, Humidity, UV Index, Air Quality (AQI), Pressure, Visibility, Dew Point, Feels Like
- **7-day forecast** with temperature range bars (visual min/max gradient)
- **°F/°C + mph/km/h toggle** — persisted to `hendos-weather-unit`
- **City search autocomplete** via Open-Meteo Geocoding API
- **Auto-geolocation** on first load via browser `navigator.geolocation`
- Theme loader + `viewport-fit=cover` + safe area insets for mobile

---

## 2026-05-14 — Command Center Dashboard

### Added
- Weather widget: auto-geolocation, Open-Meteo API, condition tint overlay, 30-min cache, feels like + high/low
- Tasks widget: reads `hendos-todos` localStorage, interactive checkboxes, priority sort (overdue → due today → upcoming)
- Next Event widget: reads `hendos-calendar` localStorage, live countdown, handles timed and all-day events
- Staggered entrance animations on all three widgets
- Responsive dashboard grid: 3-col desktop → 2-col tablet (weather full-width) → 1-col mobile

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
