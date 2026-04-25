# Changelog

## Todo
- [x] Project scaffolding: Express server + React/Vite client + Tailwind CSS
- [x] Database setup: SQLite schema (users, exercises, workout_plans, workout_logs)
- [x] User onboarding: API + UI for name, age, fitness level, goals
- [x] Workout plan generation: create plans based on user goals
- [x] Exercise cards with images from ExerciseDB API
- [x] Workout logging: log completed exercises with sets/reps/weight
- [x] Progress tracking: dashboard with streaks and completed workouts
- [x] Food questionnaire: capture diet type, allergies, daily calories, meals/day, food prefs

## Completed

### 2026-04-25 — Food questionnaire
- Added `food_profiles` table (one-per-user) to SQLite schema
- New API at `/api/food-profile/:userId` (GET / POST upsert) with input validation
- New `/food` route with multi-step `FoodQuestionnaire` page (diet type, allergies, daily targets, food prefs)
- Dashboard shows `FoodProfileCard` summarizing diet/calories/meals/allergies with edit link
- Smoke-tested end to end: create, fetch, update, validation errors, missing-user 404


### 2026-04-14 — Full app implementation
- Set up Express server (port 3001) with CORS and JSON middleware
- Set up React + Vite client with Tailwind CSS v4 and API proxy
- Created SQLite schema: users, workout_plans, plan_exercises, workout_logs
- Built 3-step onboarding flow (name/age, fitness level, goal selection)
- Built workout plan generator with 12 templates (4 goals × 3 levels)
- Built exercise cards that fetch images from ExerciseDB API
- Built workout logging with sets/reps/weight tracking per exercise
- Built dashboard with streak counter, workout days, and exercises logged stats
- Server tested via curl: user creation, plan generation, logging all work
- Client builds successfully with no errors

## Failed Approaches
(none so far)
