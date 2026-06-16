import { Search, Filter } from 'lucide-react';
import { recipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';

export default function Recipes({ onRecipeClick }) {
  return (
    <div className="page-enter pb-24">
      <div className="px-4 py-4">
        <h1 className="text-2xl font-bold text-white mb-1">Recettes</h1>
        <p className="text-sm text-dark-400">Nutrition pour ta prise de masse</p>
      </div>

      <div className="px-4 mb-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-500" />
          <input 
            type="text"
            placeholder="Rechercher une recette..."
            className="w-full pl-10 pr-4 py-3 bg-dark-800 rounded-xl text-sm text-white placeholder-dark-500 border border-dark-700 focus:border-primary-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['Tous', 'Petit-déj', 'Déjeuner', 'Dîner', 'Snack'].map((filter, index) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                index === 0 
                  ? 'bg-primary-500 text-dark-900' 
                  : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 grid grid-cols-2 gap-3">
        {recipes.map(recipe => (
          <RecipeCard 
            key={recipe.id} 
            recipe={recipe} 
            onClick={onRecipeClick}
          />
        ))}
      </div>
    </div>
  );
}
