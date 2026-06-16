import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DataContext = createContext();

const defaultUser = {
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
};

const defaultProgress = {
  weekly: {
    workouts: { current: 3, target: 4 },
    minutes: { current: 135, target: 180 },
    calories: { current: 1250, target: 2000 }
  }
};

const defaultAchievements = [
  { id: 1, icon: '🏆', label: 'Première séance', description: 'Compléter 1 séance', unlocked: true },
  { id: 2, icon: '🔥', label: 'Série de 7 jours', description: '7 jours consécutifs', unlocked: true },
  { id: 3, icon: '💪', label: 'Force max', description: '100kg développé', unlocked: false },
  { id: 4, icon: '🥗', label: 'Nutritionniste', description: '10 recettes suivies', unlocked: true },
  { id: 5, icon: '⭐', label: 'Débutant', description: '10 séances', unlocked: true },
  { id: 6, icon: '🚀', label: 'Intermédiaire', description: '50 séances', unlocked: false },
  { id: 7, icon: '👑', label: 'Expert', description: '100 séances', unlocked: false },
  { id: 8, icon: '⏱️', label: 'Endurant', description: '1000 minutes', unlocked: true }
];

function getStorage(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage error:', e);
  }
}

export function DataProvider({ children }) {
  const [user, setUser] = useState(() => getStorage('user', defaultUser));
  const [progress, setProgress] = useState(() => getStorage('progress', defaultProgress));
  const [achievements, setAchievements] = useState(() => getStorage('achievements', defaultAchievements));
  const [completedWorkouts, setCompletedWorkouts] = useState(() => getStorage('completedWorkouts', []));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentWorkout, setCurrentWorkout] = useState(null);

  // Persist to localStorage on change
  useEffect(() => setStorage('user', user), [user]);
  useEffect(() => setStorage('progress', progress), [progress]);
  useEffect(() => setStorage('achievements', achievements), [achievements]);
  useEffect(() => setStorage('completedWorkouts', completedWorkouts), [completedWorkouts]);

  const completeWorkout = useCallback(async (workout, exercises) => {
    const completedData = {
      id: Date.now(),
      workoutId: workout.id,
      workoutName: workout.name,
      exercises: exercises.map(e => ({ id: e.id, name: e.name })),
      duration: workout.duration,
      calories: workout.calories,
      completedAt: new Date().toISOString()
    };
    
    setCompletedWorkouts(prev => [...prev, completedData]);
    
    // Update user stats
    setUser(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        totalWorkouts: prev.stats.totalWorkouts + 1,
        totalCalories: prev.stats.totalCalories + workout.calories,
        streak: prev.stats.streak + 1
      },
      xp: prev.xp + Math.floor(workout.calories / 10)
    }));
    
    // Update progress
    setProgress(prev => ({
      ...prev,
      weekly: {
        workouts: { ...prev.weekly.workouts, current: prev.weekly.workouts.current + 1 },
        minutes: { ...prev.weekly.minutes, current: prev.weekly.minutes.current + workout.duration },
        calories: { ...prev.weekly.calories, current: prev.weekly.calories.current + workout.calories }
      }
    }));
    
    return { success: true };
  }, []);

  const startWorkout = useCallback((workout) => {
    setCurrentWorkout(workout);
  }, []);

  const finishWorkout = useCallback(async () => {
    setCurrentWorkout(null);
    return { success: true };
  }, []);

  const cancelWorkout = useCallback(() => {
    setCurrentWorkout(null);
  }, []);

  const resetWeeklyGoals = useCallback(async () => {
    setProgress(prev => ({
      ...prev,
      weekly: {
        workouts: { ...prev.weekly.workouts, current: 0 },
        minutes: { ...prev.weekly.minutes, current: 0 },
        calories: { ...prev.weekly.calories, current: 0 }
      }
    }));
    return { success: true };
  }, []);

  const value = {
    user,
    progress,
    achievements,
    completedWorkouts,
    loading,
    error,
    currentWorkout,
    completeWorkout,
    startWorkout,
    finishWorkout,
    cancelWorkout,
    resetWeeklyGoals
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
