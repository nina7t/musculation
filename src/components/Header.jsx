import { Bell, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="px-4 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
          <User size={20} className="text-dark-900" />
        </div>
        <div>
          <p className="text-xs text-dark-400">Bonjour,</p>
          <p className="text-sm font-semibold text-white">Nina</p>
        </div>
      </div>
      
      <button className="p-2 rounded-full hover:bg-dark-800 transition-colors relative">
        <Bell size={20} className="text-dark-400" />
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>
    </header>
  );
}
