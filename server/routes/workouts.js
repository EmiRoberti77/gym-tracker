const express = require('express');
const { db } = require('../db');
const router = express.Router();

const PLAN_TEMPLATES = {
  lose_weight: {
    beginner: {
      name: 'Fat Burn Starter',
      description: 'Light cardio and bodyweight exercises to kickstart fat loss',
      days_per_week: 3,
      days: {
        1: [
          { exercise_name: 'Walking Lunges', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Jumping Jacks', sets: 3, reps: '30', rest_seconds: 30 },
          { exercise_name: 'Bodyweight Squats', sets: 3, reps: '15', rest_seconds: 45 },
          { exercise_name: 'Mountain Climbers', sets: 3, reps: '20', rest_seconds: 30 },
        ],
        2: [
          { exercise_name: 'Push-ups', sets: 3, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Plank', sets: 3, reps: '30s', rest_seconds: 30 },
          { exercise_name: 'Burpees', sets: 3, reps: '8', rest_seconds: 60 },
          { exercise_name: 'High Knees', sets: 3, reps: '30', rest_seconds: 30 },
        ],
        3: [
          { exercise_name: 'Step-ups', sets: 3, reps: '12 each', rest_seconds: 45 },
          { exercise_name: 'Bicycle Crunches', sets: 3, reps: '20', rest_seconds: 30 },
          { exercise_name: 'Jump Rope', sets: 3, reps: '60s', rest_seconds: 45 },
          { exercise_name: 'Glute Bridge', sets: 3, reps: '15', rest_seconds: 30 },
        ],
      },
    },
    intermediate: {
      name: 'Lean & Mean',
      description: 'HIIT-style circuits for efficient fat burning',
      days_per_week: 4,
      days: {
        1: [
          { exercise_name: 'Barbell Squats', sets: 4, reps: '12', rest_seconds: 60 },
          { exercise_name: 'Box Jumps', sets: 3, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Kettlebell Swings', sets: 4, reps: '15', rest_seconds: 45 },
          { exercise_name: 'Burpees', sets: 3, reps: '12', rest_seconds: 30 },
        ],
        2: [
          { exercise_name: 'Bench Press', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Dumbbell Rows', sets: 4, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Battle Ropes', sets: 3, reps: '30s', rest_seconds: 30 },
          { exercise_name: 'Mountain Climbers', sets: 3, reps: '30', rest_seconds: 30 },
        ],
        3: [
          { exercise_name: 'Deadlifts', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Lunges', sets: 3, reps: '12 each', rest_seconds: 45 },
          { exercise_name: 'Rowing Machine', sets: 3, reps: '500m', rest_seconds: 60 },
          { exercise_name: 'Plank', sets: 3, reps: '45s', rest_seconds: 30 },
        ],
        4: [
          { exercise_name: 'Thrusters', sets: 4, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Pull-ups', sets: 3, reps: '8', rest_seconds: 60 },
          { exercise_name: 'Jump Squats', sets: 3, reps: '15', rest_seconds: 30 },
          { exercise_name: 'Russian Twists', sets: 3, reps: '20', rest_seconds: 30 },
        ],
      },
    },
    advanced: {
      name: 'Shred Protocol',
      description: 'High-intensity training for maximum calorie burn',
      days_per_week: 5,
      days: {
        1: [
          { exercise_name: 'Clean and Press', sets: 5, reps: '8', rest_seconds: 60 },
          { exercise_name: 'Box Jumps', sets: 4, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Battle Ropes', sets: 4, reps: '45s', rest_seconds: 30 },
          { exercise_name: 'Burpee Box Jumps', sets: 3, reps: '10', rest_seconds: 45 },
        ],
        2: [
          { exercise_name: 'Front Squats', sets: 5, reps: '8', rest_seconds: 60 },
          { exercise_name: 'Walking Lunges', sets: 4, reps: '16', rest_seconds: 45 },
          { exercise_name: 'Leg Press', sets: 4, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Jump Rope', sets: 4, reps: '90s', rest_seconds: 30 },
        ],
        3: [
          { exercise_name: 'Bench Press', sets: 5, reps: '8', rest_seconds: 60 },
          { exercise_name: 'Incline Dumbbell Press', sets: 4, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Cable Flyes', sets: 3, reps: '12', rest_seconds: 30 },
          { exercise_name: 'Rowing Machine', sets: 4, reps: '500m', rest_seconds: 60 },
        ],
        4: [
          { exercise_name: 'Deadlifts', sets: 5, reps: '6', rest_seconds: 90 },
          { exercise_name: 'Barbell Rows', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Pull-ups', sets: 4, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Kettlebell Swings', sets: 4, reps: '20', rest_seconds: 30 },
        ],
        5: [
          { exercise_name: 'Thrusters', sets: 5, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Sled Push', sets: 4, reps: '40m', rest_seconds: 60 },
          { exercise_name: 'Mountain Climbers', sets: 4, reps: '40', rest_seconds: 30 },
          { exercise_name: 'Plank', sets: 3, reps: '60s', rest_seconds: 30 },
        ],
      },
    },
  },
  build_muscle: {
    beginner: {
      name: 'Muscle Foundation',
      description: 'Basic compound movements to build a strength base',
      days_per_week: 3,
      days: {
        1: [
          { exercise_name: 'Bench Press', sets: 3, reps: '10', rest_seconds: 90 },
          { exercise_name: 'Dumbbell Flyes', sets: 3, reps: '12', rest_seconds: 60 },
          { exercise_name: 'Tricep Dips', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Overhead Press', sets: 3, reps: '10', rest_seconds: 60 },
        ],
        2: [
          { exercise_name: 'Barbell Squats', sets: 3, reps: '10', rest_seconds: 90 },
          { exercise_name: 'Leg Press', sets: 3, reps: '12', rest_seconds: 60 },
          { exercise_name: 'Leg Curls', sets: 3, reps: '12', rest_seconds: 60 },
          { exercise_name: 'Calf Raises', sets: 3, reps: '15', rest_seconds: 45 },
        ],
        3: [
          { exercise_name: 'Barbell Rows', sets: 3, reps: '10', rest_seconds: 90 },
          { exercise_name: 'Lat Pulldown', sets: 3, reps: '12', rest_seconds: 60 },
          { exercise_name: 'Bicep Curls', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Face Pulls', sets: 3, reps: '15', rest_seconds: 45 },
        ],
      },
    },
    intermediate: {
      name: 'Hypertrophy Builder',
      description: 'Push/Pull/Legs split for muscle growth',
      days_per_week: 4,
      days: {
        1: [
          { exercise_name: 'Bench Press', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Incline Dumbbell Press', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Cable Flyes', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Overhead Press', sets: 4, reps: '8', rest_seconds: 60 },
          { exercise_name: 'Lateral Raises', sets: 3, reps: '15', rest_seconds: 45 },
        ],
        2: [
          { exercise_name: 'Barbell Rows', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Pull-ups', sets: 4, reps: '8', rest_seconds: 60 },
          { exercise_name: 'Seated Cable Row', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Barbell Curls', sets: 3, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Hammer Curls', sets: 3, reps: '12', rest_seconds: 45 },
        ],
        3: [
          { exercise_name: 'Barbell Squats', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Romanian Deadlifts', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Leg Press', sets: 3, reps: '12', rest_seconds: 60 },
          { exercise_name: 'Leg Curls', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Calf Raises', sets: 4, reps: '15', rest_seconds: 45 },
        ],
        4: [
          { exercise_name: 'Deadlifts', sets: 4, reps: '6', rest_seconds: 120 },
          { exercise_name: 'Dumbbell Rows', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Close-grip Bench Press', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Skull Crushers', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Plank', sets: 3, reps: '60s', rest_seconds: 30 },
        ],
      },
    },
    advanced: {
      name: 'Mass Protocol',
      description: 'High-volume split for maximum hypertrophy',
      days_per_week: 5,
      days: {
        1: [
          { exercise_name: 'Bench Press', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Incline Barbell Press', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Dumbbell Flyes', sets: 4, reps: '12', rest_seconds: 60 },
          { exercise_name: 'Overhead Press', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Lateral Raises', sets: 4, reps: '15', rest_seconds: 45 },
        ],
        2: [
          { exercise_name: 'Barbell Squats', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Front Squats', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Leg Press', sets: 4, reps: '12', rest_seconds: 60 },
          { exercise_name: 'Leg Curls', sets: 4, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Calf Raises', sets: 5, reps: '15', rest_seconds: 45 },
        ],
        3: [
          { exercise_name: 'Deadlifts', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Barbell Rows', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Pull-ups', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Face Pulls', sets: 4, reps: '15', rest_seconds: 45 },
          { exercise_name: 'Barbell Curls', sets: 4, reps: '10', rest_seconds: 45 },
        ],
        4: [
          { exercise_name: 'Close-grip Bench Press', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Dips', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Skull Crushers', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Hammer Curls', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Concentration Curls', sets: 3, reps: '12', rest_seconds: 45 },
        ],
        5: [
          { exercise_name: 'Romanian Deadlifts', sets: 4, reps: '10', rest_seconds: 90 },
          { exercise_name: 'Bulgarian Split Squats', sets: 4, reps: '10 each', rest_seconds: 60 },
          { exercise_name: 'Seated Cable Row', sets: 4, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Lateral Raises', sets: 4, reps: '15', rest_seconds: 45 },
          { exercise_name: 'Plank', sets: 3, reps: '60s', rest_seconds: 30 },
        ],
      },
    },
  },
  stay_fit: {
    beginner: {
      name: 'Active Lifestyle',
      description: 'Full-body workouts to maintain general fitness',
      days_per_week: 3,
      days: {
        1: [
          { exercise_name: 'Bodyweight Squats', sets: 3, reps: '15', rest_seconds: 45 },
          { exercise_name: 'Push-ups', sets: 3, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Plank', sets: 3, reps: '30s', rest_seconds: 30 },
          { exercise_name: 'Dumbbell Rows', sets: 3, reps: '12', rest_seconds: 45 },
        ],
        2: [
          { exercise_name: 'Lunges', sets: 3, reps: '12 each', rest_seconds: 45 },
          { exercise_name: 'Overhead Press', sets: 3, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Bicycle Crunches', sets: 3, reps: '20', rest_seconds: 30 },
          { exercise_name: 'Glute Bridge', sets: 3, reps: '15', rest_seconds: 30 },
        ],
        3: [
          { exercise_name: 'Deadlifts', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Bench Press', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Lat Pulldown', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Jump Rope', sets: 3, reps: '60s', rest_seconds: 30 },
        ],
      },
    },
    intermediate: {
      name: 'Balanced Fitness',
      description: 'Mix of strength, cardio, and flexibility work',
      days_per_week: 4,
      days: {
        1: [
          { exercise_name: 'Barbell Squats', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Bench Press', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Barbell Rows', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Plank', sets: 3, reps: '45s', rest_seconds: 30 },
        ],
        2: [
          { exercise_name: 'Kettlebell Swings', sets: 4, reps: '15', rest_seconds: 45 },
          { exercise_name: 'Box Jumps', sets: 3, reps: '10', rest_seconds: 45 },
          { exercise_name: 'Battle Ropes', sets: 3, reps: '30s', rest_seconds: 30 },
          { exercise_name: 'Burpees', sets: 3, reps: '10', rest_seconds: 45 },
        ],
        3: [
          { exercise_name: 'Deadlifts', sets: 3, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Overhead Press', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Pull-ups', sets: 3, reps: '8', rest_seconds: 60 },
          { exercise_name: 'Russian Twists', sets: 3, reps: '20', rest_seconds: 30 },
        ],
        4: [
          { exercise_name: 'Lunges', sets: 3, reps: '12 each', rest_seconds: 45 },
          { exercise_name: 'Dumbbell Curls', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Tricep Dips', sets: 3, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Jump Rope', sets: 3, reps: '90s', rest_seconds: 30 },
        ],
      },
    },
    advanced: {
      name: 'Peak Performance',
      description: 'High-performance training for all-around fitness',
      days_per_week: 5,
      days: {
        1: [
          { exercise_name: 'Clean and Press', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Front Squats', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Pull-ups', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Plank', sets: 3, reps: '60s', rest_seconds: 30 },
        ],
        2: [
          { exercise_name: 'Rowing Machine', sets: 4, reps: '500m', rest_seconds: 60 },
          { exercise_name: 'Box Jumps', sets: 4, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Kettlebell Swings', sets: 4, reps: '20', rest_seconds: 45 },
          { exercise_name: 'Burpees', sets: 4, reps: '12', rest_seconds: 30 },
        ],
        3: [
          { exercise_name: 'Bench Press', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Barbell Rows', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Dips', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Face Pulls', sets: 3, reps: '15', rest_seconds: 45 },
        ],
        4: [
          { exercise_name: 'Deadlifts', sets: 4, reps: '6', rest_seconds: 120 },
          { exercise_name: 'Bulgarian Split Squats', sets: 4, reps: '10 each', rest_seconds: 60 },
          { exercise_name: 'Calf Raises', sets: 4, reps: '15', rest_seconds: 45 },
          { exercise_name: 'Hanging Leg Raises', sets: 3, reps: '12', rest_seconds: 45 },
        ],
        5: [
          { exercise_name: 'Thrusters', sets: 4, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Battle Ropes', sets: 4, reps: '45s', rest_seconds: 30 },
          { exercise_name: 'Mountain Climbers', sets: 4, reps: '30', rest_seconds: 30 },
          { exercise_name: 'Jump Rope', sets: 4, reps: '90s', rest_seconds: 30 },
        ],
      },
    },
  },
  increase_strength: {
    beginner: {
      name: 'Strength Foundations',
      description: 'Learn the big lifts with proper form',
      days_per_week: 3,
      days: {
        1: [
          { exercise_name: 'Barbell Squats', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Bench Press', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Barbell Rows', sets: 3, reps: '8', rest_seconds: 90 },
        ],
        2: [
          { exercise_name: 'Deadlifts', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Overhead Press', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Pull-ups', sets: 3, reps: '5', rest_seconds: 90 },
        ],
        3: [
          { exercise_name: 'Barbell Squats', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Bench Press', sets: 5, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Deadlifts', sets: 1, reps: '5', rest_seconds: 120 },
        ],
      },
    },
    intermediate: {
      name: 'Power Builder',
      description: 'Progressive overload with accessory work',
      days_per_week: 4,
      days: {
        1: [
          { exercise_name: 'Barbell Squats', sets: 5, reps: '5', rest_seconds: 180 },
          { exercise_name: 'Leg Press', sets: 3, reps: '10', rest_seconds: 90 },
          { exercise_name: 'Leg Curls', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Calf Raises', sets: 4, reps: '12', rest_seconds: 45 },
        ],
        2: [
          { exercise_name: 'Bench Press', sets: 5, reps: '5', rest_seconds: 180 },
          { exercise_name: 'Incline Dumbbell Press', sets: 3, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Tricep Dips', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Lateral Raises', sets: 3, reps: '12', rest_seconds: 45 },
        ],
        3: [
          { exercise_name: 'Deadlifts', sets: 5, reps: '3', rest_seconds: 180 },
          { exercise_name: 'Barbell Rows', sets: 4, reps: '6', rest_seconds: 90 },
          { exercise_name: 'Pull-ups', sets: 4, reps: '6', rest_seconds: 90 },
          { exercise_name: 'Barbell Curls', sets: 3, reps: '10', rest_seconds: 45 },
        ],
        4: [
          { exercise_name: 'Overhead Press', sets: 5, reps: '5', rest_seconds: 180 },
          { exercise_name: 'Close-grip Bench Press', sets: 3, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Face Pulls', sets: 3, reps: '15', rest_seconds: 45 },
          { exercise_name: 'Plank', sets: 3, reps: '60s', rest_seconds: 30 },
        ],
      },
    },
    advanced: {
      name: 'Max Strength',
      description: 'Heavy compound lifts with periodization',
      days_per_week: 5,
      days: {
        1: [
          { exercise_name: 'Barbell Squats', sets: 5, reps: '3', rest_seconds: 240 },
          { exercise_name: 'Pause Squats', sets: 3, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Leg Press', sets: 3, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Calf Raises', sets: 4, reps: '12', rest_seconds: 45 },
        ],
        2: [
          { exercise_name: 'Bench Press', sets: 5, reps: '3', rest_seconds: 240 },
          { exercise_name: 'Close-grip Bench Press', sets: 3, reps: '6', rest_seconds: 120 },
          { exercise_name: 'Dumbbell Flyes', sets: 3, reps: '10', rest_seconds: 60 },
          { exercise_name: 'Skull Crushers', sets: 3, reps: '10', rest_seconds: 45 },
        ],
        3: [
          { exercise_name: 'Deadlifts', sets: 5, reps: '3', rest_seconds: 240 },
          { exercise_name: 'Deficit Deadlifts', sets: 3, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Barbell Rows', sets: 4, reps: '6', rest_seconds: 90 },
          { exercise_name: 'Pull-ups', sets: 4, reps: '8', rest_seconds: 60 },
        ],
        4: [
          { exercise_name: 'Overhead Press', sets: 5, reps: '3', rest_seconds: 240 },
          { exercise_name: 'Push Press', sets: 3, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Lateral Raises', sets: 4, reps: '12', rest_seconds: 45 },
          { exercise_name: 'Face Pulls', sets: 3, reps: '15', rest_seconds: 45 },
        ],
        5: [
          { exercise_name: 'Front Squats', sets: 4, reps: '5', rest_seconds: 120 },
          { exercise_name: 'Romanian Deadlifts', sets: 4, reps: '8', rest_seconds: 90 },
          { exercise_name: 'Dumbbell Rows', sets: 4, reps: '8', rest_seconds: 60 },
          { exercise_name: 'Hanging Leg Raises', sets: 3, reps: '12', rest_seconds: 45 },
        ],
      },
    },
  },
};

router.get('/plans/:userId', (req, res) => {
  const plans = db.prepare('SELECT * FROM workout_plans WHERE user_id = ?').all(req.params.userId);
  res.json(plans);
});

router.get('/plans/:userId/:planId', (req, res) => {
  const plan = db.prepare('SELECT * FROM workout_plans WHERE id = ? AND user_id = ?').get(req.params.planId, req.params.userId);
  if (!plan) return res.status(404).json({ error: 'Plan not found' });
  const exercises = db.prepare('SELECT * FROM plan_exercises WHERE plan_id = ? ORDER BY day_number, id').all(plan.id);
  res.json({ ...plan, exercises });
});

router.post('/generate/:userId', (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const template = PLAN_TEMPLATES[user.goal]?.[user.fitness_level];
  if (!template) return res.status(400).json({ error: 'No plan template available' });

  const existing = db.prepare('SELECT * FROM workout_plans WHERE user_id = ?').get(user.id);
  if (existing) {
    const exercises = db.prepare('SELECT * FROM plan_exercises WHERE plan_id = ? ORDER BY day_number, id').all(existing.id);
    return res.json({ ...existing, exercises });
  }

  const insertPlan = db.prepare(
    'INSERT INTO workout_plans (user_id, name, description, days_per_week) VALUES (?, ?, ?, ?)'
  );
  const insertExercise = db.prepare(
    'INSERT INTO plan_exercises (plan_id, day_number, exercise_name, sets, reps, rest_seconds) VALUES (?, ?, ?, ?, ?, ?)'
  );

  const createPlan = db.transaction(() => {
    const result = insertPlan.run(user.id, template.name, template.description, template.days_per_week);
    const planId = result.lastInsertRowid;

    for (const [day, exercises] of Object.entries(template.days)) {
      for (const ex of exercises) {
        insertExercise.run(planId, parseInt(day), ex.exercise_name, ex.sets, ex.reps, ex.rest_seconds);
      }
    }

    return planId;
  });

  const planId = createPlan();
  const plan = db.prepare('SELECT * FROM workout_plans WHERE id = ?').get(planId);
  const exercises = db.prepare('SELECT * FROM plan_exercises WHERE plan_id = ? ORDER BY day_number, id').all(planId);
  res.status(201).json({ ...plan, exercises });
});

module.exports = router;
