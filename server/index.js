const express = require('express');
const cors = require('cors');
const { initDb } = require('./db');
const userRoutes = require('./routes/users');
const exerciseRoutes = require('./routes/exercises');
const workoutRoutes = require('./routes/workouts');
const logRoutes = require('./routes/logs');
const foodProfileRoutes = require('./routes/foodProfiles');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

initDb();

app.use('/api/users', userRoutes);
app.use('/api/exercises', exerciseRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/food-profile', foodProfileRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
