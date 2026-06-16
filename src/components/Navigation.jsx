import { Home, Dumbbell, Utensils, TrendingUp, User } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: Home, label: 'Accueil' },
  { id: 'workouts', icon: Dumbbell, label: 'Séances' },
  { id: 'recipes', icon: Utensils, label: 'Repas' },
  { id: 'progress', icon: TrendingUp, label: 'Progrès' },
  { id: 'profile', icon: User, label: 'Profil' },
];

export default function Navigation({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-dark-800/95 backdrop-blur-xl border-t border-dark-700 max-w-md mx-auto">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
                isActive ? 'text-primary-400' : 'text-dark-400 hover:text-dark-300'
              }`}
            >
              <Icon size={22} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
