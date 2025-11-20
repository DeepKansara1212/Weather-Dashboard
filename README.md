<div align="center">

# Weather Dashboard (React + Vite)

Interactive weather explorer for 200k+ cities with current conditions, intraday snapshots and a six-day outlook.

</div>

---

## Table of Contents
- [Overview](#overview)
- [Key Features](#key-features)
- [Architecture at a Glance](#architecture-at-a-glance)
- [Data Sources](#data-sources)
- [UI Walkthrough](#ui-walkthrough)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [Quality & Testing](#quality--testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Future Enhancements](#future-enhancements)

---

## Overview

This dashboard is a single-page React application bootstrapped with Vite for fast development, hot-module reloading, and modern build tooling. Material UI (MUI) powers layout and components, while a small set of custom utilities orchestrate API access, data transformations, and localStorage-powered favorites. The UI is designed to feel like a native weather app with glassmorphism, animation-friendly transitions, and responsive layouts that scale from phones to desktops.

---

## Key Features

- **City search with autocomplete** powered by GeoDB Cities (RapidAPI) with debounced queries and inline favorite toggles.
- **Current weather hero** that combines temperature, condition icon, humidity, pressure, wind, and sunrise/sunset pulled from OpenWeather `/weather`.
- **Intraday timeline** that transforms `/forecast` data into “Today” cards filtered to the current calendar day.
- **Six-day forecast** with day/night iconography, min/max temps, and condition descriptions for rapid scanning.
- **Favorite cities list** (up to 5) persisted in `localStorage`, synchronized across tabs via `storage` + custom events, and instantly re-querying weather on click.
- **Temperature unit toggle** (°C/°F) that reuses base metric data and converts on the fly in visualization components.
- **Reusable status components** (`LoadingBox`, `ErrorBox`, `UTCDateTime`, `Layout`) so states stay consistent and accessible.
- **Responsive & accessible UI** leveraging MUI Grid, Typography, and semantic interactions.

---

## Architecture at a Glance

```
User Action → Search component → GeoDB Cities API
              ↓
          City selection
              ↓
      `fetchWeatherData(lat, lon)`
              ↓
    ┌─────────────────────────────┐
    │ OpenWeather `/weather`      │
    │ OpenWeather `/forecast`     │
    └─────────────────────────────┘
              ↓
    `DataUtils` transforms + splits
              ↓
    React state in `App.jsx`
              ↓
TodayWeather • WeeklyForecast • Favorites
```

- State management lives in `App.jsx`, keeping the data-loading surface single-sourced.
- Derived data (e.g., filtering forecasts for “today”, grouping by weekday) resides in `src/utilities`.
- Presentation components remain stateless; they accept `data` and `temperatureUnit` props.

---

## Data Sources

| Provider | Endpoint(s) | Purpose |
| --- | --- | --- |
| **OpenWeather REST** | `/data/2.5/weather`, `/data/2.5/forecast` | Current conditions + 3-hour forecasts (used to compute today cards and the 6-day outlook). Requires an API key provided via `VITE_OPENWEATHER_API_KEY`. |
| **GeoDB Cities (RapidAPI)** | `/v1/geo/cities` | Autocomplete dataset limited to populations ≥ 10k. The sample RapidAPI key is hard-coded in `OpenWeatherService.jsx`; replace with your own before production. |

> **Security tip:** do not expose personal RapidAPI keys in public repos. Use environment variables / server proxies if you intend to open-source.

---

## UI Walkthrough

- `Search`: Debounced text input using MUI Autocomplete, renders custom options with add/remove favorite button. Emits `onSearchChange` when a city is chosen.
- `TodayWeather`: Wrapper combining:
  - `Details/CityDateDetail` (localized time), `TemperatureWeatherDetail` (headline temp + feels-like), `WeatherIconDetail`, `AirConditions` (humidity, visibility, wind, pressure, sunrise/sunset).
  - `Forecast/DailyForecast` that filters the 3-hour forecast list to the current day and surfaces microcards.
- `WeeklyForecast`: Groups forecast data by day label using `getWeekForecastWeather` and displays min/max, icon, and condition string. Includes an unfed-state component while awaiting data.
- `Favorites`: Reads from `FavoritesUtils`, shows empty-state messaging, and provides quick actions to re-fetch stored cities or delete them.
- Global header: branding, real-time UTC clock (auto-updates every second), and the temperature unit toggle that updates React state across child components.

---

## Project Structure

```
├─ public/                # Static assets served as-is by Vite
├─ src/
│  ├─ api/                # OpenWeather + GeoDB request helpers
│  ├─ assets/             # Icons, logos, splash artwork
│  ├─ components/
│  │  ├─ Favorites/       # Favorites list and storage interactions
│  │  ├─ Reusable/        # Layout, ErrorBox, LoadingBox, UTCDateTime
│  │  ├─ Search/          # Autocomplete search input
│  │  ├─ TodayWeather/    # Air conditions, detail cards, intraday forecast
│  │  └─ WeeklyForecast/  # Week-long forecast widgets
│  ├─ utilities/          # Data transforms, date constants, temperature helpers
│  ├─ App.jsx             # Root component, state orchestrator
│  ├─ main.jsx            # ReactDOM bootstrap
│  ├─ App.css / index.css # Global styling (including Tailwind resets)
│  └─ vite.config.js      # Build + alias config
├─ package.json           # Scripts and dependencies
└─ README.md              # You are here
```

---

## Getting Started

### Prerequisites
- Node.js ≥ 18 (recommended) and npm ≥ 9
- An active [OpenWeather API key](https://openweathermap.org/appid)
- A RapidAPI account + GeoDB Cities subscription if you replace the sample key

### Installation
```bash
npm install
```

### Configure environment variables
Create `.env.local` in the project root:
```
VITE_OPENWEATHER_API_KEY=your_openweather_key
```

Restart `npm run dev` whenever `.env.local` changes; Vite injects `import.meta.env` at build time.

> Optional: add `VITE_RAPIDAPI_KEY` and read it inside `OpenWeatherService.jsx` if you want to remove the placeholder key from source control.

### Run the app locally
```bash
npm run dev
```
Open the printed URL (default `http://localhost:5173`). Vite’s overlay will flag runtime or compilation errors immediately.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite dev server with hot reload. |
| `npm run build` | Creates a production build in `dist/` (ES modules + asset hashes). |
| `npm run preview` | Serves the production build locally (great smoke test before deploy). |
| `npm run lint` | Runs ESLint (`eslint.config.js`) across the project. Fix warnings before committing. |

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_OPENWEATHER_API_KEY` | ✅ | Client-side key for OpenWeather REST calls. Keep it secret—do not commit `.env.local`. |

Only `VITE_`-prefixed variables are exposed to the browser by Vite. If you introduce server-side code, prefer unprefixed variables and access them exclusively on the server.

---

## Quality & Testing

- **Static analysis:** `npm run lint` enforces React rules, hooks conventions, and refresh-safe patterns.
- **Manual QA checklist:**
  - Search debouncing works (no API spam when typing quickly).
  - Handling of invalid API keys shows an error toast (inspect console for 401).
  - Favorites persist after refresh and sync between multiple tabs.
  - Temperature toggle recalculates °F without refetching data.
  - Responsive layout verified at 375px, 768px, 1024px, 1440px.
- **Potential automated testing:** The repo includes Testing Library dependencies; add component tests under `src/__tests__` or `src/components/**/__tests__` to cover search, favorites, and forecast rendering.

---

## Deployment

1. Build the app:
   ```bash
   npm run build
   ```
2. Deploy the contents of `dist/` to any static host (Netlify, Vercel, GitHub Pages, S3, Azure Static Web Apps, etc.).
3. Ensure environment variables are configured on the host (inject `VITE_OPENWEATHER_API_KEY` as a build-time variable or via `.env` in CI).

---

Built with ❤️ using React 18, Vite 7, Tailwind resets and Material UI.