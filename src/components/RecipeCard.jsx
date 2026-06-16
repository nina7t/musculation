import { Clock, Flame, Check } from 'lucide-react';

export default function RecipeCard({ recipe, onClick, isPlanned }) {
  return (
    <div 
      onClick={() => onClick(recipe)}
      className="glass rounded-xl overflow-hidden cursor-pointer hover:bg-dark-800/50 transition-colors"
    >
      <div className="relative h-32">
        <img 
          src={recipe.image} 
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />
        
        {isPlanned && (
          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
            <Check size={14} className="text-dark-900" />
          </div>
        )}
        
        <div className="absolute bottom-2 left-2 right-2">
          <h3 className="text-sm font-semibold text-white truncate">{recipe.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] text-dark-400">{recipe.calories} kcal</span>
            <span className="text-[10px] text-primary-400">{recipe.protein}g prot</span>
          </div>
        </div>
      </div>
    </div>
  );
}
