const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

const defaultDB = {
  user: {
    id: 1,
    name: 'Nina',
    initials: 'N',
    level: 12,
    xp: 2450,
    memberSince: '2024-01-15',
    stats: {
      totalWorkouts: 47,
      totalCalories: 18500,
      totalDays: 156,
      streak: 5,
      bestStreak: 12
    }
  },
  workouts: [],
  completedWorkouts: [],
  progress: {
    weekly: {
      workouts: { current: 3, target: 4 },
      minutes: { current: 135, target: 180 },
      calories: { current: 1250, target: 2000 }
    },
    monthly: [
      { month: 'Jan', workouts: 12, calories: 3200 },
      { month: 'Fév', workouts: 15, calories: 4100 },
      { month: 'Mar', workouts: 18, calories: 5200 },
      { month: 'Avr', workouts: 14, calories: 3800 },
      { month: 'Mai', workouts: 20, calories: 5800 },
      { month: 'Juin', workouts: 16, calories: 4500 }
    ]
  },
  achievements: [
    { id: 1, icon: '🏆', label: 'Première séance', description: 'Compléter 1 séance', unlocked: true },
    { id: 2, icon: '🔥', label: 'Série de 7 jours', description: '7 jours consécutifs', unlocked: true },
    { id: 3, icon: '💪', label: 'Force max', description: '100kg développé', unlocked: false },
    { id: 4, icon: '🥗', label: 'Nutritionniste', description: '10 recettes suivies', unlocked: true },
    { id: 5, icon: '⭐', label: 'Débutant', description: '10 séances', unlocked: true },
    { id: 6, icon: '🚀', label: 'Intermédiaire', description: '50 séances', unlocked: false },
    { id: 7, icon: '👑', label: 'Expert', description: '100 séances', unlocked: false },
    { id: 8, icon: '⏱️', label: 'Endurant', description: '1000 minutes', unlocked: true }
  ]
};

async function initDB() {
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify(defaultDB, null, 2));
  }
}

async function readDB() {
  const data = await fs.readFile(DB_FILE, 'utf8');
  return JSON.parse(data);
}

async function writeDB(data) {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/user', async (req, res) => {
  const db = await readDB();
  res.json(db.user);
});

app.get('/api/workouts', async (req, res) => {
  const db = await readDB();
  res.json(db.workouts);
});

app.get('/api/completed-workouts', async (req, res) => {
  const db = await readDB();
  res.json(db.completedWorkouts);
});

app.post('/api/complete-workout', async (req, res) => {
  const db = await readDB();
  const { workoutId, exercises, duration, calories } = req.body;
  
  const completedWorkout = {
    id: Date.now(),
    workoutId,
    exercises,
    duration,
    calories,
    completedAt: new Date().toISOString()
  };
  
  db.completedWorkouts.push(completedWorkout);
  db.user.stats.totalWorkouts += 1;
  db.user.stats.totalCalories += calories;
  db.user.xp += Math.floor(calories / 10);
  db.progress.weekly.workouts.current += 1;
  db.progress.weekly.minutes.current += duration;
  db.progress.weekly.calories.current += calories;
  
  await writeDB(db);
  res.status(201).json(completedWorkout);
});

app.get('/api/progress', async (req, res) => {
  const db = await readDB();
  res.json(db.progress);
});

app.post('/api/reset-weekly', async (req, res) => {
  const db = await readDB();
  db.progress.weekly = {
    workouts: { current: 0, target: 4 },
    minutes: { current: 0, target: 180 },
    calories: { current: 0, target: 2000 }
  };
  await writeDB(db);
  res.json(db.progress.weekly);
});

app.get('/api/achievements', async (req, res) => {
  const db = await readDB();
  res.json(db.achievements);
});

app.get('/api/dashboard', async (req, res) => {
  const db = await readDB();
  res.json({
    user: db.user,
    progress: db.progress,
    completedWorkouts: db.completedWorkouts.slice(-5)
  });
});

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
