import { TrendingUp, Target, Award, Flame, Loader2, RotateCcw } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useState } from 'react';

export default function Progress() {
  const { user, progress, resetWeeklyGoals, loading } = useData();
  const [isResetting, setIsResetting] = useState(false);

  const handleResetWeekly = async () => {
    setIsResetting(true);
    await resetWeeklyGoals();
    setIsResetting(false);
  };

  const weeklyGoals = progress?.weekly ? [
    { label: 'Séances', current: progress.weekly.workouts.current, target: progress.weekly.workouts.target, color: 'bg-primary-400' },
    { label: 'Minutes', current: progress.weekly.minutes.current, target: progress.weekly.minutes.target, color: 'bg-blue-400' },
    { label: 'Calories', current: progress.weekly.calories.current, target: progress.weekly.calories.target, color: 'bg-orange-400' },
  ] : [
    { label: 'Séances', current: 0, target: 4, color: 'bg-primary-400' },
    { label: 'Minutes', current: 0, target: 180, color: 'bg-blue-400' },
    { label: 'Calories', current: 0, target: 2000, color: 'bg-orange-400' },
  ];

  if (loading) {
    return (
      <div className="page-enter pb-24 flex items-center justify-center min-h-[60vh]">
        <Loader2 size={32} className="text-primary-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="page-enter pb-24">
      <div className="px-4 py-4">
        <h1 className="text-2xl font-bold text-white mb-1">Progrès</h1>
        <p className="text-sm text-dark-400">Suivez tes performances</p>
      </div>

      <div className="px-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-primary-400/10 flex items-center justify-center">
                <Target size={16} className="text-primary-400" />
              </div>
              <span className="text-xs text-dark-500">Total séances</span>
            </div>
            <p className="text-2xl font-bold text-white">{user?.stats?.totalWorkouts || 0}</p>
            <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
              <TrendingUp size={12} /> +23% ce mois
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-orange-400/10 flex items-center justify-center">
                <Flame size={16} className="text-orange-400" />
              </div>
              <span className="text-xs text-dark-500">Calories brûlées</span>
            </div>
            <p className="text-2xl font-bold text-white">{((user?.stats?.totalCalories || 0) / 1000).toFixed(1)}k</p>
            <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
              <TrendingUp size={12} /> +15% ce mois
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="glass rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Award size={16} className="text-primary-400" />
              Objectifs hebdomadaires
            </h3>
            <button 
              onClick={handleResetWeekly}
              disabled={isResetting}
              className="text-xs text-dark-400 hover:text-primary-400 flex items-center gap-1"
            >
              {isResetting ? <Loader2 size={12} className="animate-spin" /> : <RotateCcw size={12} />}
              Reset
            </button>
          </div>
          
          <div className="space-y-4">
            {weeklyGoals.map((goal) => {
              const percentage = Math.min((goal.current / goal.target) * 100, 100);
              return (
                <div key={goal.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white">{goal.label}</span>
                    <span className="text-xs text-dark-400">{goal.current} / {goal.target}</span>
                  </div>
                  <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${goal.color}`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="glass rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-2xl">
                🔥
              </div>
              <div>
                <p className="text-lg font-bold text-white">{user?.stats?.streak || 0} jours</p>
                <p className="text-xs text-dark-400">Série en cours</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-dark-400">Record: <span className="text-white font-semibold">{user?.stats?.bestStreak || 0} jours</span></p>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, i) => {
              const dayOfWeek = new Date().getDay();
              const adjustedToday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
              const isCompleted = i < adjustedToday;
              const isToday = i === adjustedToday;
              return (
                <div key={i} className="text-center">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-1 ${
                    isCompleted ? 'bg-gradient-to-br from-orange-500 to-red-500' : 
                    isToday ? 'bg-dark-700 border-2 border-dashed border-primary-400' : 'bg-dark-800'
                  }`}>
                    {isCompleted && <Flame size={16} className="text-white" />}
                    {isToday && <span className="text-xs text-primary-400">Auj</span>}
                  </div>
                  <span className={`text-[10px] ${isToday ? 'text-primary-400' : 'text-dark-500'}`}>{day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
