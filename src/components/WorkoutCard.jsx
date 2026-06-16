import { Clock, Flame, ChevronRight } from 'lucide-react';

export default function WorkoutCard({ workout, onClick }) {
  return (
    <div 
      onClick={() => onClick(workout)}
      className="glass rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:bg-dark-800/50 transition-colors"
    >
      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
        <img 
          src={workout.image} 
          alt={workout.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-semibold text-primary-400 uppercase tracking-wider">
            {workout.category}
          </span>
          {workout.completed && (
            <span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">
              ✓
            </span>
          )}
        </div>
        <h3 className="text-sm font-semibold text-white truncate">{workout.name}</h3>
        
        <div className="flex items-center gap-3 mt-1">
          <div className="flex items-center gap-1 text-dark-500">
            <Clock size={12} />
            <span className="text-xs">{workout.duration} min</span>
          </div>
          <div className="flex items-center gap-1 text-dark-500">
            <Flame size={12} className="text-orange-500" />
            <span className="text-xs">{workout.calories} kcal</span>
          </div>
        </div>
      </div>
      
      <ChevronRight size={18} className="text-dark-500 flex-shrink-0" />
    </div>
  );
}
