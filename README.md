# Gym Tracker

A full-stack web app to **onboard**, get a **goal-based workout plan**, browse **exercises with images**, **log sets and reps**, and see **progress** (streaks and completed workouts) on a simple dashboard.

## Features

- **Onboarding** — Name, age, fitness level (beginner / intermediate / advanced), and goal (e.g. lose weight, build muscle).
- **Workout plans** — Plans are generated from templates that match your goal and level.
- **Exercise cards** — Exercise details with images from the [ExerciseDB API](https://exercisedb-api.vercel.app/api/v1) (no API key required).
- **Logging** — Record completed exercises with sets, reps, and weight.
- **Dashboard** — Streaks, workout days, and exercise stats for the current user.

Data is stored in a local **SQLite** file; there is no separate database server or Docker.

## Tech stack

| Layer    | Technology |
|----------|------------|
| Frontend | React (Vite), React Router, Tailwind CSS |
| Backend  | Node.js, Express |
| Database | SQLite via `better-sqlite3` |

## Prerequisites

- **Node.js** — Use a current LTS version (for example **20.x** or **22.x**). If you use [nvm](https://github.com/nvm-sh/nvm) or similar, align the project with one Node version and run `npm install` in both `server/` and `client/` after any Node upgrade. The server depends on `better-sqlite3`, a native module; if you change Node versions, run `npm rebuild better-sqlite3` in `server/` if load errors appear.

## Getting started

Install dependencies, then use **two terminal tabs (or two windows)**: one for the API, one for the Vite dev server. The API process is **meant to keep running** with **no new shell prompt** under it; if you get your prompt back, you stopped the server (for example with **Ctrl+C**) or something exited with an error.

**1. API (Express, port 3001)**

```bash
cd server
npm install
npm start
```

You should see: `Server running on http://localhost:3001` and a line that says to keep the terminal open. The script `npm run dev` in `server/` uses **Node’s `--watch`** and will print messages like `Restarting 'index.js'` / `Completed running` when the process restarts or stops; that is expected when you edit server files. For a plain long‑running process, use **`npm start`**.

`npm start` and `node index.js` are equivalent.

**2. Web UI (Vite dev server, port 5173)**

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. The Vite config proxies `/api` to the Express server, so the client can call the API on port 3001 during development.

### Production build (client only)

```bash
cd client
npm run build
npm run preview
```

Serve the built assets behind your HTTP server of choice; configure it to **proxy `/api`** to the same Express backend (or run the API and client under one origin).

## How to use the app

1. **First visit** — You are sent to **onboarding** until a user profile exists for this browser session (the app uses the `current` user from the API).
2. **Complete onboarding** — Submit your details; the app creates your user and generates a workout plan.
3. **Dashboard** — See your plan, open exercises, log workouts, and view streaks and stats.

## Project layout

```
gym-tracker/
├── client/          # React + Vite + Tailwind (dev: npm run dev)
├── server/          # Express API (start: node index.js)
│   ├── db.js        # SQLite connection and schema
│   ├── gym-tracker.db   # Local database file (created on first run; ignored via *.db in .gitignore)
│   └── routes/      # /api/users, /api/exercises, /api/workouts, /api/logs
├── CHANGELOG.md     # Feature history
└── README.md
```

The SQLite database file is created under `server/` when the server starts.

## API overview

REST routes are mounted under `/api`:

- **`/api/users`** — Create and fetch the current user / profile.
- **`/api/exercises`** — Exercise data and images (may integrate with ExerciseDB).
- **`/api/workouts`** — Workout plans and plan exercises.
- **`/api/logs`** — Logged sets and workout history for progress.

For exact request and response shapes, see the route files in `server/routes/`.

## License

See the repository’s `package.json` for the declared license (if any).
