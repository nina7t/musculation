import { ArrowLeft, Clock, Flame, Play, CheckCircle2, Dumbbell, Activity, RotateCcw, Timer } from 'lucide-react';

export default function WorkoutDetail({ workout, onBack, onStartWorkout }) {
  return (
    <div className="page-enter pb-24">
      <div className="relative h-64">
        <img src={workout.image} alt={workout.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />
        
        <button onClick={onBack} className="absolute top-4 left-4 p-2 rounded-full glass hover:bg-dark-800/80">
          <ArrowLeft size={20} className="text-white" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <span className="text-xs text-primary-400 font-semibold uppercase tracking-wider">
            {workout.category}
          </span>
          <h1 className="text-2xl font-bold text-white mt-1">{workout.name}</h1>
          
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5 text-dark-400">
              <Clock size={14} />
              <span className="text-xs">{workout.duration} min</span>
            </div>
            <div className="flex items-center gap-1.5 text-dark-400">
              <Flame size={14} className="text-orange-500" />
              <span className="text-xs">{workout.calories} kcal</span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-yellow-400 bg-yellow-400/10">
              {workout.difficulty}
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        <button 
          onClick={onStartWorkout}
          className="w-full py-4 bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl font-semibold text-dark-900 flex items-center justify-center gap-2 hover:from-primary-500 hover:to-primary-400 transition-all"
        >
          <Play size={20} fill="currentColor" />
          Commencer la séance
        </button>
      </div>

      <div className="px-4">
        <h2 className="text-lg font-bold text-white mb-3">
          Exercices ({workout.exercises.length})
        </h2>
        
        <div className="space-y-3">
          {workout.exercises.map((exercise, index) => (
            <div key={exercise.id} className="glass rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-dark-800 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-dark-400">{index + 1}</span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {exercise.type === 'warmup' ? <Activity size={14} className="text-yellow-400" /> :
                     exercise.type === 'cooldown' ? <RotateCcw size={14} className="text-blue-400" /> :
                     <Dumbbell size={14} className="text-primary-400" />}
                    <span className="text-[10px] text-dark-500 uppercase">{exercise.type}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white">{exercise.name}</h3>
                  
                  <div className="flex items-center gap-3 mt-2 text-xs text-dark-400">
                    {exercise.sets && <span>{exercise.sets} séries</span>}
                    {exercise.reps && <span className="text-primary-400">{exercise.reps}</span>}
                    {exercise.rest && (
                      <span className="flex items-center gap-1">
                        <Timer size={12} />
                        {exercise.rest}s repos
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
