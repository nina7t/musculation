import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [completedWorkouts, setCompletedWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentWorkout, setCurrentWorkout] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [userData, progressData, achievementsData, completedData] = await Promise.all([
        api.getUser().catch(() => null),
        api.getProgress().catch(() => null),
        api.getAchievements().catch(() => []),
        api.getCompletedWorkouts().catch(() => [])
      ]);
      
      setUser(userData);
      setProgress(progressData);
      setAchievements(achievementsData);
      setCompletedWorkouts(completedData);
      setError(null);
    } catch (err) {
      setError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  const completeWorkout = useCallback(async (workout, exercises) => {
    try {
      const completedData = {
        workoutId: workout.id,
        exercises: exercises.map(e => ({ id: e.id, name: e.name })),
        duration: workout.duration,
        calories: workout.calories
      };
      
      await api.completeWorkout(completedData);
      await loadData();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const startWorkout = useCallback((workout) => {
    setCurrentWorkout(workout);
  }, []);

  const finishWorkout = useCallback(async () => {
    if (!currentWorkout) return { success: false, error: 'No active workout' };
    setCurrentWorkout(null);
    return { success: true };
  }, [currentWorkout]);

  const cancelWorkout = useCallback(() => {
    setCurrentWorkout(null);
  }, []);

  const resetWeeklyGoals = useCallback(async () => {
    try {
      await api.resetWeekly();
      await loadData();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const value = {
    user,
    progress,
    achievements,
    completedWorkouts,
    loading,
    error,
    currentWorkout,
    loadData,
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
