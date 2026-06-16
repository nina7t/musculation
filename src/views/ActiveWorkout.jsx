import { useState, useEffect, useCallback } from 'react';
import { 
  X, CheckCircle2, Clock, Flame, Timer, Play, Pause,
  ChevronLeft, ChevronRight, Dumbbell, Activity, RotateCcw,
  SkipForward, Check
} from 'lucide-react';
import { useData } from '../context/DataContext';

export default function ActiveWorkout({ workout, onFinish, onCancel }) {
  const { completeWorkout } = useData();
  
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const [isResting, setIsResting] = useState(false);
  const [restTimeLeft, setRestTimeLeft] = useState(0);
  const [restDuration, setRestDuration] = useState(60);
  const [currentSet, setCurrentSet] = useState(1);

  const currentExercise = workout.exercises[currentExerciseIndex];
  const isLastExercise = currentExerciseIndex === workout.exercises.length - 1;
  const totalSets = currentExercise?.sets || 1;
  const isLastSet = currentSet >= totalSets;

  useEffect(() => {
    if (isPaused || isResting) return;
    const interval = setInterval(() => setElapsedTime(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, [isPaused, isResting]);

  useEffect(() => {
    if (!isResting || isPaused) return;
    const interval = setInterval(() => {
      setRestTimeLeft(prev => {
        if (prev <= 1) {
          setIsResting(false);
          if (isLastSet) completeCurrentExercise();
          else setCurrentSet(s => s + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isResting, isPaused, isLastSet]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const completeCurrentExercise = useCallback(() => {
    if (!completedExercises.includes(currentExercise.id)) {
      setCompletedExercises(prev => [...prev, currentExercise.id]);
    }
    if (isLastExercise) setShowFinishConfirm(true);
    else {
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentSet(1);
    }
  }, [currentExercise, completedExercises, isLastExercise]);

  const handleCompleteSet = () => {
    if (currentExercise.rest) {
      setRestDuration(currentExercise.rest);
      setRestTimeLeft(currentExercise.rest);
      setIsResting(true);
    } else if (isLastSet) {
      completeCurrentExercise();
    } else {
      setCurrentSet(s => s + 1);
    }
  };

  const handleSkipRest = () => {
    setIsResting(false);
    if (isLastSet) completeCurrentExercise();
    else setCurrentSet(s => s + 1);
  };

  const handlePrevious = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
      setCurrentSet(1);
      setIsResting(false);
    }
  };

  const handleNext = () => {
    if (!isLastExercise) {
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentSet(1);
      setIsResting(false);
    }
  };

  const handleFinish = async () => {
    await completeWorkout(workout, completedExercises.map(id => ({ id })));
    onFinish();
  };

  if (isResting) {
    return (
      <div className="min-h-screen bg-dark-900 flex flex-col">
        <div className="p-4 flex items-center justify-between">
          <button onClick={() => setIsPaused(!isPaused)} className="p-2 rounded-full hover:bg-dark-800">
            {isPaused ? <Play size={20} className="text-primary-400" /> : <Pause size={20} className="text-dark-400" />}
          </button>
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-dark-400" />
            <span className="text-xs text-dark-400">{formatTime(elapsedTime)}</span>
          </div>
          <div className="w-10" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <p className="text-lg text-dark-400 mb-4">Temps de repos</p>
          <div className="text-8xl font-bold text-primary-400 font-mono mb-6">{formatTime(restTimeLeft)}</div>
          <p className="text-dark-500 mb-8">Série {currentSet}/{totalSets} terminée</p>

          <div className="relative w-48 h-48 mb-8">
            <svg className="w-full h-full -rotate-90">
              <circle cx="96" cy="96" r="88" fill="none" stroke="#374151" strokeWidth="12" />
              <circle cx="96" cy="96" r="88" fill="none" stroke="#22d3ee" strokeWidth="12"
                strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 88}`}
                strokeDashoffset={`${2 * Math.PI * 88 * (1 - restTimeLeft / restDuration)}`}
                className="transition-all duration-1000" />
            </svg>
          </div>

          <div className="glass rounded-xl p-4 w-full max-w-sm">
            <p className="text-xs text-dark-500 mb-1">
              {!isLastSet ? 'Prochaine série' : isLastExercise ? 'Dernier exercice !' : 'Prochain exercice'}
            </p>
            <p className="text-white font-semibold text-lg">
              {!isLastSet ? currentExercise.name : isLastExercise ? 'Terminez fort !' : workout.exercises[currentExerciseIndex + 1].name}
            </p>
          </div>
        </div>

        <div className="p-4 pb-8">
          <button onClick={handleSkipRest} className="w-full py-4 rounded-xl bg-dark-800 text-dark-400 font-medium flex items-center justify-center gap-2 hover:bg-dark-700">
            <SkipForward size={18} /> Passer le repos
          </button>
        </div>

        {isPaused && (
          <div className="fixed inset-0 bg-dark-900/95 flex items-center justify-center z-50">
            <div className="text-center">
              <p className="text-2xl font-bold text-white mb-4">Repos en pause</p>
              <button onClick={() => setIsPaused(false)} className="px-8 py-4 bg-primary-500 rounded-xl font-semibold text-dark-900">
                Reprendre
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      <div className="p-4 flex items-center justify-between">
        <button onClick={onCancel} className="p-2 rounded-full hover:bg-dark-800">
          <X size={20} className="text-dark-400" />
        </button>
        <div className="text-center">
          <p className="text-xs text-dark-500">Exercice {currentExerciseIndex + 1} / {workout.exercises.length}</p>
        </div>
        <button onClick={() => setIsPaused(!isPaused)} className="p-2 rounded-full hover:bg-dark-800">
          {isPaused ? <Play size={20} className="text-primary-400" /> : <Pause size={20} className="text-dark-400" />}
        </button>
      </div>

      <div className="px-4 pb-2">
        <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all"
            style={{ width: `${((currentExerciseIndex) / workout.exercises.length) * 100}%` }} />
        </div>
      </div>

      <div className="flex-1 p-4">
        <div className="relative h-56 rounded-2xl overflow-hidden mb-6">
          <img src={currentExercise.image || 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400'} 
            alt={currentExercise.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
          
          <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center">
            <span className="text-xl font-bold text-dark-900">{currentExerciseIndex + 1}</span>
          </div>
          
          <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1.5 rounded-full bg-dark-900/80">
            <Clock size={14} className="text-primary-400" />
            <span className="text-sm font-medium text-white">{formatTime(elapsedTime)}</span>
          </div>
          
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 mb-1">
              {currentExercise.type === 'warmup' ? <Activity size={14} className="text-yellow-400" /> :
               currentExercise.type === 'cooldown' ? <RotateCcw size={14} className="text-blue-400" /> :
               currentExercise.type === 'hiit' ? <Flame size={14} className="text-orange-400" /> :
               <Dumbbell size={14} className="text-primary-400" />}
              <span className="text-xs text-dark-400 uppercase tracking-wider">
                {currentExercise.type === 'warmup' ? 'Échauffement' :
                 currentExercise.type === 'cooldown' ? 'Récupération' :
                 currentExercise.type === 'hiit' ? 'HIIT' :
                 currentExercise.type === 'strength' ? 'Force' : 'Exercice'}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white">{currentExercise.name}</h2>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 mb-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-4xl font-bold text-primary-400">{currentSet}</p>
              <p className="text-xs text-dark-500 mt-1">Série</p>
              <p className="text-xs text-primary-400">/ {totalSets}</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">{currentExercise.reps || '-'}</p>
              <p className="text-xs text-dark-500 mt-1">Répétitions</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">{currentExercise.rest || '-'}</p>
              <p className="text-xs text-dark-500 mt-1">Repos (s)</p>
            </div>
          </div>
        </div>

        {(currentExercise.machine || currentExercise.tip) && (
          <div className="space-y-3 mb-4">
            {currentExercise.machine && (
              <div className="flex items-center gap-3 text-sm">
                <Dumbbell size={16} className="text-primary-400" />
                <span className="text-dark-400">{currentExercise.machine}</span>
              </div>
            )}
            {currentExercise.tip && (
              <div className="bg-primary-400/10 rounded-lg p-3 border border-primary-400/20">
                <p className="text-xs text-primary-400 font-semibold mb-1">💡 Conseil</p>
                <p className="text-sm text-white">{currentExercise.tip}</p>
              </div>
            )}
          </div>
        )}

        {currentExercise.description && (
          <p className="text-sm text-dark-400 mb-4">{currentExercise.description}</p>
        )}
      </div>

      <div className="p-4 pb-8 space-y-3">
        <div className="flex gap-3">
          <button onClick={handlePrevious} disabled={currentExerciseIndex === 0}
            className="flex-1 py-3 rounded-xl bg-dark-800 text-dark-400 font-medium flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed">
            <ChevronLeft size={18} /> Précédent
          </button>
          <button onClick={handleNext} disabled={isLastExercise}
            className="flex-1 py-3 rounded-xl bg-dark-800 text-dark-400 font-medium flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed">
            Suivant <ChevronRight size={18} />
          </button>
        </div>

        <button onClick={handleCompleteSet}
          className="w-full py-5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-dark-900 font-bold text-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-transform shadow-lg shadow-primary-500/25">
          <Check size={24} strokeWidth={3} />
          {isLastSet ? (isLastExercise ? 'Terminer la séance' : 'Exercice terminé') : `Série ${currentSet} terminée`}
        </button>

        {!isLastExercise && (
          <button onClick={completeCurrentExercise} className="w-full py-3 text-sm text-dark-500 hover:text-dark-400 transition-colors">
            Passer cet exercice →
          </button>
        )}
      </div>

      {showFinishConfirm && (
        <div className="fixed inset-0 bg-dark-900/95 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-2xl p-6 w-full max-w-sm">
            <div className="text-center mb-6">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={40} className="text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Séance terminée ! 🎉</h3>
              <p className="text-dark-400">
                {completedExercises.length} exercices • {formatTime(elapsedTime)} • ~{workout.calories} kcal
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowFinishConfirm(false)} className="flex-1 py-3 rounded-xl bg-dark-800 text-dark-400 font-medium hover:bg-dark-700">
                Continuer
              </button>
              <button onClick={handleFinish} className="flex-1 py-3 rounded-xl bg-green-500 text-dark-900 font-bold hover:bg-green-400">
                Terminer
              </button>
            </div>
          </div>
        </div>
      )}

      {isPaused && (
        <div className="fixed inset-0 bg-dark-900/95 flex items-center justify-center z-50">
          <div className="text-center">
            <p className="text-3xl font-bold text-white mb-2">Séance en pause</p>
            <p className="text-dark-400 mb-8 text-lg">{currentExercise.name}</p>
            <button onClick={() => setIsPaused(false)} className="px-10 py-5 bg-primary-500 rounded-xl font-bold text-dark-900 text-lg">
              Reprendre la séance
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
