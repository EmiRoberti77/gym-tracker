const express = require('express');
const router = express.Router();

const EXERCISE_DB_BASE = 'https://exercisedb-api.vercel.app/api/v1';

router.get('/search/:term', async (req, res) => {
  try {
    const response = await fetch(`${EXERCISE_DB_BASE}/exercises?search=${encodeURIComponent(req.params.term)}&limit=10`);
    const data = await response.json();
    res.json(data.data || data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch exercises' });
  }
});

router.get('/bodypart/:bodyPart', async (req, res) => {
  try {
    const response = await fetch(`${EXERCISE_DB_BASE}/exercises?bodyPart=${encodeURIComponent(req.params.bodyPart)}&limit=10`);
    const data = await response.json();
    res.json(data.data || data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch exercises' });
  }
});

module.exports = router;
