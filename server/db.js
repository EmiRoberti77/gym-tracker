const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'gym-tracker.db'));

function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      fitness_level TEXT NOT NULL CHECK(fitness_level IN ('beginner', 'intermediate', 'advanced')),
      goal TEXT NOT NULL CHECK(goal IN ('lose_weight', 'build_muscle', 'stay_fit', 'increase_strength')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS workout_plans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      days_per_week INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS plan_exercises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plan_id INTEGER NOT NULL,
      day_number INTEGER NOT NULL,
      exercise_name TEXT NOT NULL,
      sets INTEGER NOT NULL,
      reps TEXT NOT NULL,
      rest_seconds INTEGER DEFAULT 60,
      image_url TEXT,
      FOREIGN KEY (plan_id) REFERENCES workout_plans(id)
    );

    CREATE TABLE IF NOT EXISTS workout_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      plan_id INTEGER NOT NULL,
      plan_exercise_id INTEGER NOT NULL,
      sets_completed INTEGER NOT NULL,
      reps_completed TEXT NOT NULL,
      weight REAL,
      notes TEXT,
      logged_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (plan_id) REFERENCES workout_plans(id),
      FOREIGN KEY (plan_exercise_id) REFERENCES plan_exercises(id)
    );

    CREATE TABLE IF NOT EXISTS food_profiles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL UNIQUE,
      diet_type TEXT NOT NULL CHECK(diet_type IN ('omnivore', 'vegetarian', 'vegan', 'pescatarian', 'keto', 'paleo')),
      allergies TEXT NOT NULL DEFAULT '[]',
      daily_calories INTEGER NOT NULL,
      meals_per_day INTEGER NOT NULL,
      foods_to_avoid TEXT NOT NULL DEFAULT '',
      foods_enjoyed TEXT NOT NULL DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
}

module.exports = { db, initDb };
