import { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Dashboard from './views/Dashboard';
import WorkoutsList from './views/WorkoutsList';
import WorkoutDetail from './views/WorkoutDetail';
import ActiveWorkout from './views/ActiveWorkout';
import Recipes from './views/Recipes';
import RecipeDetail from './views/RecipeDetail';
import Progress from './views/Progress';
import Profile from './views/Profile';
import { useData } from './context/DataContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const { currentWorkout, loading, error, startWorkout, finishWorkout, cancelWorkout } = useData();

  const handleWorkoutClick = (workout) => {
    setSelectedWorkout(workout);
  };

  const handleStartWorkout = (workout) => {
    startWorkout(workout);
  };

  const handleFinishWorkout = async () => {
    const result = await finishWorkout();
    if (result.success) {
      setSelectedWorkout(null);
      setActiveTab('dashboard');
    }
  };

  const handleCancelWorkout = () => {
    cancelWorkout();
    setSelectedWorkout(null);
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleBack = () => {
    setSelectedWorkout(null);
    setSelectedRecipe(null);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedWorkout(null);
    setSelectedRecipe(null);
  };

  const renderContent = () => {
    if (currentWorkout) {
      return (
        <ActiveWorkout
          workout={currentWorkout}
          onFinish={handleFinishWorkout}
          onCancel={handleCancelWorkout}
        />
      );
    }

    if (selectedWorkout) {
      return (
        <WorkoutDetail 
          workout={selectedWorkout} 
          onBack={handleBack}
          onStartWorkout={() => handleStartWorkout(selectedWorkout)}
        />
      );
    }

    if (selectedRecipe) {
      return (
        <RecipeDetail 
          recipe={selectedRecipe} 
          onBack={handleBack}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            onWorkoutClick={handleWorkoutClick}
            onRecipeClick={handleRecipeClick}
            onTabChange={handleTabChange}
          />
        );
      case 'workouts':
        return <WorkoutsList onWorkoutClick={handleWorkoutClick} />;
      case 'recipes':
        return <Recipes onRecipeClick={handleRecipeClick} />;
      case 'progress':
        return <Progress />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard onWorkoutClick={handleWorkoutClick} onRecipeClick={handleRecipeClick} onTabChange={handleTabChange} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 max-w-md mx-auto flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-dark-400">Chargement...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-dark-900 max-w-md mx-auto flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary-600 text-dark-900 rounded-lg font-medium"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 max-w-md mx-auto relative">
      {!selectedWorkout && !selectedRecipe && !currentWorkout && <Header />}
      
      <main className="relative">
        {renderContent()}
      </main>
      
      {!selectedWorkout && !selectedRecipe && !currentWorkout && (
        <Navigation activeTab={activeTab} setActiveTab={handleTabChange} />
      )}
    </div>
  );
}

export default App;
