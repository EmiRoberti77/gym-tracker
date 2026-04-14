const express = require('express');
const { db } = require('../db');
const router = express.Router();

router.post('/', (req, res) => {
  const { user_id, plan_id, plan_exercise_id, sets_completed, reps_completed, weight, notes } = req.body;
  if (!user_id || !plan_id || !plan_exercise_id || !sets_completed || !reps_completed) {
    return res.status(400).json({ error: 'Required fields: user_id, plan_id, plan_exercise_id, sets_completed, reps_completed' });
  }
  const result = db.prepare(
    'INSERT INTO workout_logs (user_id, plan_id, plan_exercise_id, sets_completed, reps_completed, weight, notes) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(user_id, plan_id, plan_exercise_id, sets_completed, reps_completed, weight || null, notes || null);
  const log = db.prepare('SELECT * FROM workout_logs WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(log);
});

router.get('/user/:userId', (req, res) => {
  const logs = db.prepare(`
    SELECT wl.*, pe.exercise_name, pe.day_number
    FROM workout_logs wl
    JOIN plan_exercises pe ON wl.plan_exercise_id = pe.id
    WHERE wl.user_id = ?
    ORDER BY wl.logged_at DESC
  `).all(req.params.userId);
  res.json(logs);
});

router.get('/stats/:userId', (req, res) => {
  const totalWorkouts = db.prepare(`
    SELECT COUNT(DISTINCT date(logged_at)) as count FROM workout_logs WHERE user_id = ?
  `).get(req.params.userId);

  const totalExercises = db.prepare(
    'SELECT COUNT(*) as count FROM workout_logs WHERE user_id = ?'
  ).get(req.params.userId);

  const recentDays = db.prepare(`
    SELECT DISTINCT date(logged_at) as day FROM workout_logs
    WHERE user_id = ? ORDER BY day DESC LIMIT 30
  `).all(req.params.userId);

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < recentDays.length; i++) {
    const expectedDate = new Date(today);
    expectedDate.setDate(expectedDate.getDate() - i);
    const expected = expectedDate.toISOString().split('T')[0];
    if (recentDays[i]?.day === expected) {
      streak++;
    } else {
      break;
    }
  }

  res.json({
    total_workout_days: totalWorkouts.count,
    total_exercises_logged: totalExercises.count,
    current_streak: streak,
  });
});

module.exports = router;
