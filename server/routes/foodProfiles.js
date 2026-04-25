const express = require('express');
const { db } = require('../db');
const router = express.Router();

const DIET_TYPES = ['omnivore', 'vegetarian', 'vegan', 'pescatarian', 'keto', 'paleo'];

function serialize(row) {
  if (!row) return null;
  let allergies = [];
  try {
    allergies = JSON.parse(row.allergies);
  } catch {
    allergies = [];
  }
  return { ...row, allergies };
}

router.get('/:userId', (req, res) => {
  const userId = parseInt(req.params.userId, 10);
  if (Number.isNaN(userId)) return res.status(400).json({ error: 'Invalid user id' });

  const user = db.prepare('SELECT id FROM users WHERE id = ?').get(userId);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const profile = db.prepare('SELECT * FROM food_profiles WHERE user_id = ?').get(userId);
  if (!profile) return res.status(404).json({ error: 'No food profile yet' });
  res.json(serialize(profile));
});

router.post('/:userId', (req, res) => {
  const userId = parseInt(req.params.userId, 10);
  if (Number.isNaN(userId)) return res.status(400).json({ error: 'Invalid user id' });

  const user = db.prepare('SELECT id FROM users WHERE id = ?').get(userId);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const {
    diet_type,
    allergies,
    daily_calories,
    meals_per_day,
    foods_to_avoid,
    foods_enjoyed,
  } = req.body || {};

  if (!DIET_TYPES.includes(diet_type)) {
    return res.status(400).json({ error: `diet_type must be one of: ${DIET_TYPES.join(', ')}` });
  }
  const calories = parseInt(daily_calories, 10);
  if (!calories || calories < 800 || calories > 6000) {
    return res.status(400).json({ error: 'daily_calories must be between 800 and 6000' });
  }
  const meals = parseInt(meals_per_day, 10);
  if (!meals || meals < 1 || meals > 8) {
    return res.status(400).json({ error: 'meals_per_day must be between 1 and 8' });
  }

  const allergiesArr = Array.isArray(allergies) ? allergies.map(String).map(s => s.trim()).filter(Boolean) : [];
  const allergiesJson = JSON.stringify(allergiesArr);
  const avoid = typeof foods_to_avoid === 'string' ? foods_to_avoid.trim() : '';
  const enjoyed = typeof foods_enjoyed === 'string' ? foods_enjoyed.trim() : '';

  const existing = db.prepare('SELECT id FROM food_profiles WHERE user_id = ?').get(userId);

  if (existing) {
    db.prepare(`
      UPDATE food_profiles
      SET diet_type = ?, allergies = ?, daily_calories = ?, meals_per_day = ?,
          foods_to_avoid = ?, foods_enjoyed = ?, updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ?
    `).run(diet_type, allergiesJson, calories, meals, avoid, enjoyed, userId);
  } else {
    db.prepare(`
      INSERT INTO food_profiles (user_id, diet_type, allergies, daily_calories, meals_per_day, foods_to_avoid, foods_enjoyed)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(userId, diet_type, allergiesJson, calories, meals, avoid, enjoyed);
  }

  const profile = db.prepare('SELECT * FROM food_profiles WHERE user_id = ?').get(userId);
  res.status(existing ? 200 : 201).json(serialize(profile));
});

module.exports = router;
