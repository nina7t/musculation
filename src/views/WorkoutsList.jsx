import { Dumbbell, Filter } from 'lucide-react';
import { workouts } from '../data/workouts';
import WorkoutCard from '../components/WorkoutCard';

export default function WorkoutsList({ onWorkoutClick }) {
  const categories = ['Tous', ...new Set(workouts.map(w => w.category))];
  
  return (
    <div className="page-enter pb-24">
      <div className="px-4 py-4">
        <h1 className="text-2xl font-bold text-white mb-1">Séances</h1>
        <p className="text-sm text-dark-400">Trouve ta séance du jour</p>
      </div>

      <div className="px-4 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category, index) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                index === 0 
                  ? 'bg-primary-500 text-dark-900' 
                  : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 space-y-3">
        {workouts.map(workout => (
          <WorkoutCard 
            key={workout.id} 
            workout={workout} 
            onClick={onWorkoutClick}
          />
        ))}
      </div>
    </div>
  );
}
