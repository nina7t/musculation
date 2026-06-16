import { ArrowLeft, Clock, Flame, ChefHat, Users } from 'lucide-react';

export default function RecipeDetail({ recipe, onBack }) {
  return (
    <div className="page-enter pb-24">
      <div className="relative h-64">
        <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />
        
        <button onClick={onBack} className="absolute top-4 left-4 p-2 rounded-full glass hover:bg-dark-800/80">
          <ArrowLeft size={20} className="text-white" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <span className="text-xs text-primary-400 font-semibold uppercase tracking-wider">
            {recipe.category}
          </span>
          <h1 className="text-2xl font-bold text-white mt-1">{recipe.name}</h1>
          
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5 text-dark-400">
              <Clock size={14} />
              <span className="text-xs">{recipe.prepTime} min</span>
            </div>
            <div className="flex items-center gap-1.5 text-dark-400">
              <Flame size={14} className="text-orange-500" />
              <span className="text-xs">{recipe.calories} kcal</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="glass rounded-xl p-4 mb-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-lg font-bold text-primary-400">{recipe.protein}g</p>
              <p className="text-xs text-dark-500">Protéines</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">{recipe.carbs}g</p>
              <p className="text-xs text-dark-500">Glucides</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">{recipe.fat}g</p>
              <p className="text-xs text-dark-500">Lipides</p>
            </div>
          </div>
        </div>

        <h2 className="text-lg font-bold text-white mb-3">Ingrédients</h2>
        <div className="glass rounded-xl p-4 mb-4">
          <ul className="space-y-2">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-dark-400">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        <h2 className="text-lg font-bold text-white mb-3">Instructions</h2>
        <div className="space-y-3">
          {recipe.instructions.map((step, index) => (
            <div key={index} className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-dark-900">{index + 1}</span>
              </div>
              <p className="text-sm text-dark-400 pt-0.5">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
