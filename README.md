# Hendo's Pages

A curated collection of tools, apps, and experiences — built entirely with vanilla HTML5, CSS, and JavaScript. No frameworks. No dependencies. Just the web.

**Live site:** https://rhendo.gitlab.io/rhendo/
**GitLab:** https://gitlab.com/RHendo/rhendo
**Changelog:** [CHANGELOG.md](CHANGELOG.md)

---

## Apps

| App | File | Status | Description |
|-----|------|--------|-------------|
| Daily Brief | apps/daily-brief.html | ✅ Live | AI-powered cinematic morning/evening brief — Claude prose from weather + tasks + calendar, ElevenLabs TTS, weather-reactive aurora, 24h cache |
| Bulletin Board | apps/bulletin.html | ✅ Live | Shared message board — visitors post notes for Ryan, card grid with color-coded names, Cloudflare KV backend, rate limiting |
| Calculator | apps/calculator.html | ✅ Live | Full scientific calculator with token-based expression engine, memory, history, deg/rad toggle, and keyboard support |
| Weather | apps/weather.html | ✅ Live | Real-time weather with animated radar map (RainViewer + Leaflet), satellite toggle, NWS alerts, 24h chart, 8-metric grid, 7-day forecast |
| Notes | apps/notes.html | ✅ Live | Split-pane note editor with auto-save, localStorage persistence, full-text search, and mobile panel navigation |
| Pomodoro | apps/pomodoro.html | ✅ Live | Pomodoro timer with SVG progress ring, Work/Break/Long Break modes, session tracking, audio chime, and browser notifications |
| AskHendo | apps/askhendo.html | ✅ Live | AI voice assistant powered by Claude Haiku + ElevenLabs TTS, with conversation history, keyboard shortcuts, and persistence |
| To-Do List | apps/todo-list.html | ✅ Live | Task manager with priority levels, due dates, overdue detection, filter tabs, and localStorage persistence |
| World Clock | apps/world-clock.html | ✅ Live | Live clocks for 60+ cities using Intl.DateTimeFormat — no API key, local timezone auto-detected, day/night indicators |
| Currency Converter | apps/currency-converter.html | ✅ Live | Real-time exchange rates via Frankfurter API, 35+ currencies, 1-hour cache, quick pairs, comparison grid |
| Calendar | apps/calendar.html | ✅ Live | Monthly calendar with event management — add/delete events with optional time, localStorage persistence, event pills on grid |
| Sandbox | apps/sandbox.html | ✅ Live | 2D physics sandbox — spawn, drag, and throw boxes, circles, and triangles using Matter.js rigid-body physics; gravity, collisions, friction, and restitution |
| Blackjack | apps/blackjack.html | 🔜 Coming soon | |
| Solitaire | apps/solitaire.html | 🔜 Coming soon | |
| Resume | apps/resume.html | 🔜 Coming soon | |

### Backend (Daily Brief)
Daily Brief uses the same AskHendo Cloudflare Worker with an added `/brief` route.

- **Worker snippet:** `worker/brief-route.js` — copy into AskHendo worker routing block
- **Endpoint:** `POST /brief` — accepts `{ mode, time, date, weather, tasks, doneToday, events }`, returns `{ brief: "..." }`
- **TTS:** reuses existing `/speak` endpoint
- **AI model:** `claude-haiku-4-5-20251001`
- **Cache:** `hendos-brief-cache` in localStorage — invalidated on date change or mode change (morning → evening)

---

## Repository Structure

```
Hendos_Pages/
├── index.html              ← Home page (app grid, greeting, live clock)
├── apps/                   ← All app pages
│   ├── calculator.html
│   ├── weather.html
│   ├── notes.html
│   ├── pomodoro.html
│   ├── todo-list.html
│   ├── world-clock.html
│   ├── currency-converter.html
│   ├── calendar.html
│   └── askhendo.html
├── shared/
│   ├── css/
│   │   └── base.css        ← Design tokens, aurora, cards, inputs, buttons
│   └── js/
│       └── utils.js        ← Store (localStorage), debounce, formatDate, escapeHtml, generateId
├── assets/                 ← Icons, images, audio (future)
├── .gitlab-ci.yml          ← Auto-deploy to GitLab Pages on push to main
└── README.md
```

---

## Architecture

### Frontend
All apps are static HTML files deployed to **GitLab Pages** via CI/CD. Each app is fully self-contained — one `.html` file per app, no build step, no bundler.

- **Hosting:** GitLab Pages (`https://rhendo.gitlab.io/rhendo/`)
- **Deployment:** Push to `main` → `.gitlab-ci.yml` triggers automatic deploy
- **Stack:** Vanilla HTML5, CSS3, JavaScript (ES2020+)
- **Font:** Inter (Google Fonts) — weights 300–900
- **Shared styles:** `shared/css/base.css` — new apps include this instead of repeating the design system
- **Shared utilities:** `shared/js/utils.js` — localStorage helper, debounce, ID generation, etc.

### Backend (AskHendo only)
AskHendo uses a **Cloudflare Worker** as a lightweight API layer between the frontend and third-party AI services.

- **Worker URL:** `https://askhendo-worker.bigbookapp.workers.dev`
- **Worker repo:** `C:\glrepos\AskHendo\worker`
- **Endpoints:**
  - `POST /ask` — Sends user question + conversation history to Claude Haiku. Returns Hendo's reply.
  - `POST /speak` — Sends reply text to ElevenLabs TTS. Returns audio blob (`audio/mpeg`).
- **AI model:** `claude-haiku-4-5-20251001` (prompt-cached system prompt)
- **TTS model:** `eleven_turbo_v2_5` (lower latency)
- **Secrets:** `ANTHROPIC_API_KEY`, `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID` (Cloudflare Worker secrets)

---

## Design System

Every app shares the same visual language, defined in `shared/css/base.css`.

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#06060f` | Page background |
| `--accent` | `#7c3aed` | Buttons, rings, borders, glows |
| `--accent-light` | `#a78bfa` | Hover states, text highlights |
| `--accent-lighter` | `#c4b5fd` | Gradients, secondary accents |
| `--text` | `#e0e0e0` | Body text |
| `--text-muted` | `rgba(255,255,255,0.28)` | Labels, subtitles |
| `--card-bg` | `rgba(255,255,255,0.033)` | Card fill |
| `--card-border` | `rgba(255,255,255,0.07)` | Card outline |
| Font | Inter (Google Fonts) | All text |
| Border radius | `--radius-sm` 10px → `--radius-xl` 24px | Buttons, cards, inputs |
| Blur | `backdrop-filter: blur(16–24px)` | Cards, overlays |

**Aurora background:** Three absolutely-positioned radial gradient orbs (purple `#7c3aed`, blue `#2563eb`, sky `#0ea5e9`) with `filter: blur(110px)` and slow CSS drift animations. Defined once in `base.css`.

---

## App Notes

### Sandbox
Matter.js 0.19.0 via CDN. Physics engine runs a fixed 60 fps timestep (`Runner.create({ isFixed: true, delta: 1000/60 })`). `enableSleeping: true` — bodies at rest consume no CPU. Sleeping bodies auto-purge every 3s when count exceeds 100 to maintain frame rate. Hard cap at 150 objects.

**Shapes:** box (chamfered), circle, triangle, pentagon (5), hexagon (6) — all via `Bodies.polygon`. Keys 1–5 or scroll wheel to cycle.

**Materials:** Wood (restitution 0.45, friction 0.55), Rubber (0.90 / 0.80), Ice (0.10 / 0.02), Glass (0.60 / 0.10) — each preset adjusts `restitution`, `friction`, and `frictionAir`.

**Spawn size:** range slider (0.4×–2.0×) persisted to `localStorage` (`psc-size`). Base size is `Math.min(w,h) × 0.055 × multiplier`.

**Object colors** read from the active design theme at init time — `getComputedStyle` reads `--accent`, `--accent-light`, `--accent-lighter`, `--orb-1/2/3-color`; `@property <color>` values are parsed from either hex or `rgb()` format.

Interaction: left-click spawns; drag uses `MouseConstraint` (throw impulse from last 5 mouse samples: `screen px/s × (1/60) × 0.55`); right-click deletes via `Query.point`. Screenshot button saves the canvas as a PNG via `toDataURL`.

Canvas background `#06060f` matches `--bg`. Floor and wall boundaries rendered via `afterRender` canvas 2D gradients keyed to `--accent`. Entire block (`#physics-sandbox-container`) is self-contained: scoped CSS, IIFE JS, zero global pollution, full cleanup on `beforeunload`.

### Bulletin Board
`GET /bulletin` fetches all messages from Cloudflare KV (`messages` key, JSON array). `POST /bulletin` validates name (≤50 chars) + message (≤280 chars), prepends to array, caps at 100 entries, and sets a 10-minute rate-limit key per IP (`ratelimit-{ip}`, TTL 600s). `POST /bulletin/delete` removes a message by `id`. Card rotation derived from message ID hash (−1.2° to +1.2°). Name dot color hashed from name string across 8 accent presets. Each card has a × delete button. Requires `BULLETIN_KV` namespace bound in `wrangler.toml`.

### Daily Brief
Four modes by time of day: **Morning** (6–11am), **Anytime** (11am–5pm), **Evening** (5–9pm), **Night** (9pm–6am). On load: geolocation → Open-Meteo weather → read `hendos-todos` + `hendos-calendar` localStorage → POST `/brief` to worker → typewriter render → POST `/speak` for TTS audio.

Weather-reactive aurora: WMO codes map to orb color palettes — clear (`#0ea5e9`), cloud (`#4f46e5`), fog (`#475569`), rain (`#7c3aed`), snow (`#67e8f9`), storm (`#dc2626`). Colors set via `--orb-1/2/3-color` CSS custom properties.

Cache: `hendos-brief-cache` stores `{ date, mode, text, ts }`. Invalidated when date or mode changes. Regenerate button clears it explicitly. TTS reuses AskHendo's `/speak` endpoint; auto-plays on morning mode. Fallback if worker unavailable: assembles a local summary from weather + task count.

### Calculator
Token-based expression engine — each button press pushes a `{display, eval}` token pair. `safeEval()` wraps `new Function()` with injected math helpers: `factorial`, `nPr`, `nCr`, `sin`/`cos`/`tan` (deg/rad aware), inverse trig, hyperbolic, `log`, `ln`, `sqrt`, `cbrt`. Live preview updates on every keystroke. Scrollable calculation history.

### Weather
Five free APIs + one CDN library, no key required:
- **Open-Meteo** (`api.open-meteo.com`) — current conditions, hourly, 7-day, air quality (AQI)
- **Open-Meteo Geocoding** (`geocoding-api.open-meteo.com`) — city search autocomplete
- **Nominatim** (`nominatim.openstreetmap.org`) — reverse geocoding (lat/lon → city name)
- **RainViewer** (`api.rainviewer.com/public/weather-maps.json`) — animated radar + satellite tile paths
- **NWS** (`api.weather.gov/alerts/active`) — US severe weather alerts
- **Leaflet.js** (CDN) — interactive map; **CartoDB Dark Matter** tiles for dark-mode base map

**Radar animation:** RainViewer returns an array of past frame paths (last ~90 min). Each frame is a Leaflet TileLayer loaded at startup. `setInterval` cycles through layers at 600ms/frame; scrubber seeks by index.

WMO weather codes mapped to emoji/labels. UV index labeled Low → Extreme. AQI: 0–50 Good → 200+ Hazardous.

### Notes
JSON array in `localStorage` (`hendos-notes`). Each note: `{ id, title, body, created, updated }`. Auto-save debounced 600ms. List re-sorts by `updated` DESC on every save. Mobile: sidebar and editor toggle as full-width panels.

### Pomodoro Timer
SVG ring: `r=126`, circumference `≈791.7px`, `stroke-dashoffset` driven by `remaining/totalSecs`. Mode colours (work/break/long break) applied as CSS custom properties so the entire UI recolours on switch. Audio chime via Web Audio API (C–E–G chord, no audio files). Settings in `localStorage` (`hendos-pomodoro`).

### AskHendo
Voice input via Web Speech API. Two-request pipeline per turn: `/ask` (Claude Haiku) → `/speak` (ElevenLabs). Markdown stripped before TTS; SSML `<break>` tags inserted between sentences. Conversation in `localStorage` (`askhendo-session`). Keyboard: Space = mic toggle, Escape = stop.

**Hendo persona:** Philosopher rooted in Stoicism, Existentialism, and Eastern thought. Memento mori. Written for spoken word — short sentences, no markdown.

### To-Do List
JSON array in `localStorage` (`hendos-todos`). Each task: `{ id, text, done, priority, dueDate, created }`. Priority colors: high = `#f87171`, medium = `#fb923c`, low = `#60a5fa`. Overdue: `new Date(dueDate + 'T23:59:59') < new Date()`. Filter tabs: All / Active / Done.

### World Clock
60+ city database with IANA timezone strings. All display via `Intl.DateTimeFormat` — no API needed. Day/night: hour ≥ 6 and < 20 = ☀️, else 🌙. Local timezone always first, cannot be removed. Persisted to `localStorage` (`hendos-worldclock`).

### Currency Converter
**Frankfurter API** (`https://api.frankfurter.app/latest`) — free, no key. Rates cached 1 hour in `localStorage` (`hendos-currency`). 35+ currencies. Routes conversion through EUR base. `Intl.NumberFormat` for formatted output. Quick pairs + 8-currency comparison grid.

### Calendar
7-column month grid, offset by `new Date(year, month, 1).getDay()`. Events: `{ [YYYY-MM-DD]: [{ id, title, time }] }` in `localStorage` (`hendos-calendar`). Max 2 pills per cell + "+N more" overflow. Event panel on day click: add/delete, sorted by time.

---

## Development Workflow

1. **Issue first** — every feature, fix, or change gets a GitLab issue before any code is written
2. **Write and test** locally
3. **Commit and push** to a feature branch
4. **Ryan reviews and merges** on GitLab — nothing auto-merges
5. **GitLab Pages deploys** automatically after merge to `main`
6. **Update README.md** with every meaningful change

### Milestones

| Milestone | Scope |
|-----------|-------|
| Design & Aesthetics | Home page, shared design system |
| Calculator | apps/calculator.html |
| Weather | apps/weather.html |
| Notes | apps/notes.html |
| Pomodoro Timer | apps/pomodoro.html |
| AskHendo | apps/askhendo.html |
| To-Do List | apps/todo-list.html |
| World Clock | apps/world-clock.html |
| Currency Converter | apps/currency-converter.html |
| Calendar | apps/calendar.html |
| Blackjack | apps/blackjack.html |
| Solitaire | apps/solitaire.html |
| Resume | apps/resume.html |
| Polish & Meta | Cross-cutting concerns, README, CI/CD, shared utilities |

---

## Deployment

### GitLab Pages (frontend)
```
git push origin main
```
`.gitlab-ci.yml` picks up the push and deploys all static files automatically.

### Cloudflare Worker (AskHendo backend)
```
cd C:\glrepos\AskHendo\worker
npx wrangler deploy
```
Secrets set once via `npx wrangler secret put <SECRET_NAME>`.
