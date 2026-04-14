# Gym Tracker App — Agent Instructions

## Project Goal
Build a full-stack gym tracking app with:
- User onboarding (name, age, fitness level, goals)
- Workout plan generation based on goals
- Exercise cards with images (use the ExerciseDB API or picsum for placeholders)
- Workout logging and progress tracking
- Simple dashboard showing streaks and completed workouts

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: SQLite (via better-sqlite3) — keep it simple, no Docker
- Images: https://exercisedb-api.vercel.app/api/v1 (free, no key needed)

## Architecture
- /client → React frontend
- /server → Express API
- /server/db.js → SQLite setup and seed data
- /server/routes/ → API routes

## Coding Rules
- Always write working code — no TODOs, no placeholders
- After every feature, run the app and verify it works
- Commit after each completed feature with a clear message
- Update CHANGELOG.md after every commit
- Never break existing features when adding new ones
- Use Tailwind utility classes only, no custom CSS files

## Current Sprint
See CHANGELOG.md for what's done and what's next.
