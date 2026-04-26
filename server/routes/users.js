const express = require('express');
const { db } = require('../db');
const router = express.Router();

let currentUserId = null;

router.get('/current', (req, res) => {
  if (!currentUserId) {
    const user = db.prepare('SELECT * FROM users ORDER BY id DESC LIMIT 1').get();
    if (user) {
      currentUserId = user.id;
      return res.json(user);
    }
    return res.json(null);
  }
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(currentUserId);
  if (!user) {
    currentUserId = null;
    return res.json(null);
  }
  res.json(user);
});

router.post('/', (req, res) => {
  const { name, age, fitness_level, goal } = req.body;
  if (!name || !age || !fitness_level || !goal) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  const result = db.prepare(
    'INSERT INTO users (name, age, fitness_level, goal) VALUES (?, ?, ?, ?)'
  ).run(name, age, fitness_level, goal);
  currentUserId = result.lastInsertRowid;
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(currentUserId);
  res.status(201).json(user);
});

module.exports = router;
