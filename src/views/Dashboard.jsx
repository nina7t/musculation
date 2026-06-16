import { useState } from 'react';
import { Calendar, ChevronRight, Dumbbell, TrendingUp, Zap, Trophy, Target, Flame } from 'lucide-react';
import { workouts } from '../data/workouts';
import { recipes } from '../data/recipes';
import WorkoutCard from '../components/WorkoutCard';
import RecipeCard from '../components/RecipeCard';
import { useData } from '../context/DataContext';

export default function Dashboard({ onWorkoutClick, onRecipeClick, onTabChange }) {
  const [selectedDay] = useState(4);
  const { user, completedWorkouts } = useData();
  
  const dayOfWeek = new Date().getDay();
  const workoutIndex = dayOfWeek % workouts.length;
  const todayWorkout = workouts[workoutIndex] || workouts[0];
  const todayRecipe = recipes.find(r => r.id === 2);
  const weekDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

  return (
    <div className="page-enter pb-24">
      <section className="px-4 mb-6">
        <div className="glass rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-400/10 rounded-full blur-3xl" />
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap size={18} className="text-primary-400" />
              <span className="text-sm font-semibold text-white">Aujourd'hui</span>
            </div>
            <div className="flex items-center gap-2">
              {user && (
                <span className="text-xs bg-primary-400/20 text-primary-400 px-2 py-1 rounded-full">
                  Niveau {user.level}
                </span>
              )}
              <span className="text-xs text-primary-400">
                {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
              </span>
            </div>
          </div>
          
          <div className="space-y-3">
            <div 
              onClick={() => onWorkoutClick(todayWorkout)}
              className="flex items-center gap-4 p-3 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <Dumbbell size={22} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-dark-500 uppercase tracking-wider">Séance</p>
                <p className="text-sm font-semibold text-white">{todayWorkout?.name}</p>
                <p className="text-xs text-dark-400">{todayWorkout?.duration} min • {todayWorkout?.calories} kcal</p>
              </div>
              <ChevronRight size={18} className="text-dark-500" />
            </div>
            
            <div 
              onClick={() => onRecipeClick(todayRecipe)}
              className="flex items-center gap-4 p-3 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center overflow-hidden">
                <img src={todayRecipe?.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-dark-500 uppercase tracking-wider">Ce soir</p>
                <p className="text-sm font-semibold text-white">{todayRecipe?.name}</p>
                <p className="text-xs text-dark-400">{todayRecipe?.calories} kcal • {todayRecipe?.protein}g prot</p>
              </div>
              <ChevronRight size={18} className="text-dark-500" />
            </div>
          </div>
        </div>
      </section>

      {user && (
        <section className="px-4 mb-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="glass rounded-xl p-3 text-center">
              <Trophy size={16} className="text-primary-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-white">{user.stats.totalWorkouts}</p>
              <p className="text-[10px] text-dark-500">Séances</p>
            </div>
            <div className="glass rounded-xl p-3 text-center">
              <Target size={16} className="text-orange-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-white">{(user.stats.totalCalories / 1000).toFixed(1)}k</p>
              <p className="text-[10px] text-dark-500">Kcal</p>
            </div>
            <div className="glass rounded-xl p-3 text-center">
              <Flame size={16} className="text-red-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-white">{user.stats.streak}</p>
              <p className="text-[10px] text-dark-500">Jours</p>
            </div>
          </div>
        </section>
      )}

      <section className="px-4 mb-6">
        <div className="glass rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-primary-400" />
              <span className="text-sm font-semibold text-white">Activité hebdo</span>
            </div>
            <button 
              onClick={() => onTabChange('progress')}
              className="text-xs text-primary-400 hover:text-primary-300"
            >
              Voir tout
            </button>
          </div>
          
          <div className="flex justify-between items-end h-24 gap-2">
            {weekDays.map((day, index) => (
              <div key={index} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-dark-800 rounded-full relative overflow-hidden" style={{ height: `${[60, 80, 45, 0, 90, 70, 30][index]}%` }}>
                  <div className={`absolute inset-0 rounded-full ${
                    index === selectedDay 
                      ? 'bg-gradient-to-t from-primary-600 to-primary-400' 
                      : 'bg-gradient-to-t from-dark-600 to-dark-500'
                  }`} />
                </div>
                <span className={`text-[10px] font-medium ${index === selectedDay ? 'text-primary-400' : 'text-dark-500'}`}>
                  {day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-white">Séances à venir</h2>
          <button 
            onClick={() => onTabChange('workouts')}
            className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1"
          >
            Tout voir <ChevronRight size={14} />
          </button>
        </div>
        
        <div className="space-y-3">
          {workouts.filter(w => !w.completed).slice(0, 2).map(workout => (
            <WorkoutCard 
              key={workout.id} 
              workout={workout} 
              onClick={onWorkoutClick}
            />
          ))}
        </div>
      </section>

      <section className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-white">Repas post-séance</h2>
          <button 
            onClick={() => onTabChange('recipes')}
            className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1"
          >
            Planning <Calendar size={14} />
          </button>
        </div>
        
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {recipes.slice(0, 3).map(recipe => (
            <div key={recipe.id} className="w-64 flex-shrink-0">
              <RecipeCard 
                recipe={recipe} 
                onClick={onRecipeClick}
                isPlanned={recipe.id === 2}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
