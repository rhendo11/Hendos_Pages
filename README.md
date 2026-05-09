# Hendo's Pages

A curated collection of single-page tools, apps, and experiences — built entirely with vanilla HTML5, CSS, and JavaScript. No frameworks. No dependencies. Just the web.

**Live site:** https://rhendo.gitlab.io/hendos-pages/

---

## Apps

| App | File | Status | Description |
|-----|------|--------|-------------|
| Calculator | calculator.html | ✅ Live | Full scientific calculator with token-based expression engine, memory, history, deg/rad toggle, and keyboard support |
| Weather | weather.html | ✅ Live | Real-time weather using Open-Meteo — current conditions, 24-hour hourly, 7-day forecast, city search, °F/°C toggle |
| Notes | notes.html | ✅ Live | Split-pane note editor with auto-save, localStorage persistence, full-text search, and mobile panel navigation |
| Pomodoro | pomodoro.html | ✅ Live | Pomodoro timer with SVG progress ring, Work/Break/Long Break modes, session tracking, audio chime, and browser notifications |
| AskHendo | askhendo.html | ✅ Live | AI voice assistant powered by Claude Haiku + ElevenLabs TTS, with conversation history, keyboard shortcuts, and localStorage persistence |
| To-Do List | todo-list.html | ✅ Live | Task manager with priority levels, due dates, overdue detection, filter tabs, and localStorage persistence |
| World Clock | world-clock.html | ✅ Live | Live clocks for 60+ cities using Intl.DateTimeFormat — no API key, local timezone auto-detected, day/night indicators |
| Currency Converter | currency-converter.html | ✅ Live | Real-time exchange rates via Frankfurter API, 35+ currencies, 1-hour localStorage cache, quick pairs, comparison grid |
| Calendar | calendar.html | ✅ Live | Monthly calendar with event management — add/delete events with optional time, localStorage persistence, event pills on grid |
| Blackjack | blackjack.html | 🔜 Coming soon | |
| Solitaire | solitaire.html | 🔜 Coming soon | |
| Resume | resume.html | 🔜 Coming soon | |

---

## Architecture

### Frontend
All apps are static HTML files deployed to **GitLab Pages** via CI/CD. Each app is fully self-contained — one `.html` file per app, no build step, no bundler.

- **Hosting:** GitLab Pages (`https://rhendo.gitlab.io/hendos-pages/`)
- **Deployment:** Push to `main` → `.gitlab-ci.yml` triggers automatic deploy
- **Stack:** Vanilla HTML5, CSS3, JavaScript (ES2020+)
- **Font:** Inter (Google Fonts) — weights 300–900
- **Design system:** Dark background `#06060f`, purple accent `#7c3aed`, glass-morphism cards (`backdrop-filter: blur`), animated aurora orb background

### Backend (AskHendo only)
AskHendo uses a **Cloudflare Worker** as a lightweight API layer between the frontend and third-party AI services.

- **Worker URL:** `https://askhendo-worker.bigbookapp.workers.dev`
- **Worker repo:** `C:\glrepos\AskHendo\worker`
- **Endpoints:**
  - `POST /ask` — Sends user question + conversation history to Claude Haiku via Anthropic API. Returns Hendo's reply.
  - `POST /speak` — Sends reply text to ElevenLabs TTS. Returns audio blob (`audio/mpeg`).
- **AI model:** `claude-haiku-4-5-20251001` (prompt-cached system prompt)
- **TTS model:** `eleven_turbo_v2_5` (SSML support, lower latency than v1)
- **Secrets:** `ANTHROPIC_API_KEY`, `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID` (stored as Cloudflare Worker secrets)

---

## Design System

Every app shares the same visual language:

| Element | Value |
|---------|-------|
| Background | `#06060f` |
| Primary accent | `#7c3aed` (purple) |
| Light accent | `#a78bfa` |
| Text primary | `rgba(255,255,255,0.85)` |
| Text muted | `rgba(255,255,255,0.28)` |
| Card background | `rgba(255,255,255,0.033)` |
| Card border | `rgba(255,255,255,0.07)` |
| Card hover border | `rgba(124,58,237,0.5)` |
| Font | Inter (Google Fonts) |
| Border radius | 16–22px on cards |
| Blur | `backdrop-filter: blur(20–24px)` |

The aurora background uses three absolutely-positioned radial gradient orbs (purple, blue, sky) with `filter: blur(110px)` and slow CSS drift animations.

---

## App Notes

### Calculator
Token-based expression engine — each button press pushes a `{display, eval}` token pair. `safeEval()` wraps `new Function()` with injected math helpers: `factorial`, `nPr`, `nCr`, `sin`/`cos`/`tan` (deg/rad aware), inverse trig, hyperbolic, `log`, `ln`, `sqrt`, `cbrt`. Live preview updates on every keystroke. Scrollable calculation history.

### Weather
Uses three free APIs with no key required:
- **Open-Meteo** (`api.open-meteo.com`) — weather forecast data
- **Open-Meteo Geocoding** (`geocoding-api.open-meteo.com`) — city name search
- **Nominatim** (`nominatim.openstreetmap.org`) — reverse geocoding (lat/lon → city name)

WMO weather condition codes mapped to emoji and labels. Visibility in meters converted to miles. UV index labeled Low/Moderate/High/Very High/Extreme.

### Notes
Notes stored as JSON array in `localStorage` under key `hendos-notes`. Each note: `{ id, title, body, created, updated }`. Auto-save debounced 600ms after last keystroke. List re-sorts on every save (most recently updated first). Mobile: sidebar and editor are full-width panels, toggled via state.

### Pomodoro Timer
SVG ring: `r=126`, circumference `≈791.7px`, `stroke-dashoffset` driven by `remaining/totalSecs`. Three mode colours — work (purple), short break (green), long break (blue) — applied as CSS custom properties so the entire UI recolours on mode switch. Audio chime uses Web Audio API to play a C–E–G chord (no audio files). Settings persisted to `localStorage` under `hendos-pomodoro`.

### AskHendo
Voice input via Web Speech API (`SpeechRecognition`). Two-request pipeline per turn: `/ask` (Claude Haiku) → `/speak` (ElevenLabs). Text preprocessed before TTS: markdown stripped, SSML `<break time="600ms"/>` inserted between sentences for natural cadence. Conversation persisted to `localStorage` under `askhendo-session` (history array + bubble render data). Keyboard shortcuts: Space = toggle mic, Escape = stop audio/listening.

**Hendo persona:** Philosopher and guide rooted in Stoicism, Existentialism, and Eastern thought. North star: the irreversibility of time and the urgency of living intentionally. Memento mori. Responses written for spoken word — short sentences, no markdown, no lists.

### To-Do List
Tasks stored as JSON array in `localStorage` under key `hendos-todos`. Each task: `{ id, text, done, priority, dueDate, created }`. Priority levels (none/low/medium/high) rendered as color-coded left border — high = red `#f87171`, medium = orange `#fb923c`, low = blue `#60a5fa`. Overdue detection: `new Date(dueDate + 'T23:59:59') < new Date()`. Filter tabs: All / Active / Done. Clear completed button visible only when done tasks exist. Bottom bar shows active + done counts.

### World Clock
60+ city database with IANA timezone strings. All time display via `Intl.DateTimeFormat` — no external API, no key required. Local timezone auto-detected via `Intl.DateTimeFormat().resolvedOptions().timeZone`. Local clock always first, always shown, cannot be removed. Day/night indicator: hour ≥ 6 and < 20 = daytime (☀️), otherwise nighttime (🌙). UTC offset calculated by diffing minute totals between two timezones. Clocks tick every second. Persisted to `localStorage` under `hendos-worldclock`.

### Currency Converter
Exchange rates from **Frankfurter API** (`https://api.frankfurter.app/latest`) — free, no key required. Rates cached for 1 hour in `localStorage` under `hendos-currency` as `{ rates, base, ts }`. 35+ currencies in a `CURRENCIES` map. Conversion routes through the EUR base rate. `Intl.NumberFormat` with `style: 'currency'` for formatted output. Quick pairs: USD/EUR, USD/GBP, USD/JPY, USD/CAD, EUR/GBP, GBP/JPY. Comparison grid shows 8 major currencies (USD, EUR, GBP, JPY, CAD, AUD, CHF, CNY) for the selected amount and currency.

### Calendar
Month grid: 7 columns, offset calculated from `new Date(year, month, 1).getDay()`. Today's date highlighted with a purple circle. Events stored as `{ [dateStr]: [{ id, title, time }] }` where `dateStr = YYYY-MM-DD`, persisted to `localStorage` under `hendos-calendar`. Event pills shown on grid cells (max 2 visible + "+N more" overflow). Clicking a day opens an event panel: add event with title + optional time, delete per event. Events sorted by time when rendered in the panel. Month navigation via prev/next arrows.

---

## Development Workflow

1. **Create a GitLab issue** in the relevant milestone before writing any code
2. **Write and test** the feature locally
3. **Commit and push** to `main` — CI/CD auto-deploys to GitLab Pages
4. **Close the issue** once the push is confirmed

Every change, fix, or improvement must have a corresponding GitLab issue. No exceptions.

### Milestones
Each tab on the home page has a corresponding GitLab milestone. Issues for that app go into its milestone only.

| Milestone | App |
|-----------|-----|
| Design & Aesthetics | Home page visual design |
| Calculator | calculator.html |
| Weather | weather.html |
| Notes | notes.html |
| Pomodoro Timer | pomodoro.html |
| AskHendo | askhendo.html |
| To-Do List | todo-list.html |
| World Clock | world-clock.html |
| Currency Converter | currency-converter.html |
| Calendar | calendar.html |
| Blackjack | blackjack.html |
| Solitaire | solitaire.html |
| Resume | resume.html |
| Polish & Meta | Cross-cutting concerns, README, CI/CD |

---

## Deployment

### GitLab Pages (frontend)
```
git push origin main
```
The `.gitlab-ci.yml` picks up the push and deploys all static files to GitLab Pages automatically. No manual step required.

### Cloudflare Worker (AskHendo backend)
```
cd C:\glrepos\AskHendo\worker
npx wrangler deploy
```
Secrets are set once via `npx wrangler secret put <SECRET_NAME>` and persist across deployments.

---

## Repository
**GitLab:** https://gitlab.com/RHendo/hendos-pages
