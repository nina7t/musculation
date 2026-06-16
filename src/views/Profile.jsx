import { Settings, Bell, Shield, HelpCircle, ChevronRight, LogOut, Trophy, Target, Calendar, TrendingUp, Award, Loader2 } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useState } from 'react';

const menuItems = [
  { icon: Settings, label: 'Paramètres', action: 'settings' },
  { icon: Bell, label: 'Notifications', badge: '3', action: 'notifications' },
  { icon: Shield, label: 'Confidentialité', action: 'privacy' },
  { icon: HelpCircle, label: 'Aide', action: 'help' },
];

export default function Profile() {
  const { user, achievements, loading } = useData();
  const [activeMenu, setActiveMenu] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleMenuClick = (action) => {
    setActiveMenu(action);
    setTimeout(() => setActiveMenu(null), 1000);
  };

  if (loading || !user) {
    return (
      <div className="page-enter pb-24 flex items-center justify-center min-h-[60vh]">
        <Loader2 size={32} className="text-primary-400 animate-spin" />
      </div>
    );
  }

  const stats = [
    { label: 'Séances', value: user.stats.totalWorkouts.toString(), icon: Trophy },
    { label: 'Calories', value: (user.stats.totalCalories / 1000).toFixed(1) + 'k', icon: Target },
    { label: 'Jours', value: user.stats.totalDays.toString(), icon: Calendar },
  ];

  return (
    <div className="page-enter pb-24">
      <div className="px-4 py-6">
        <div className="glass rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary-400/10 rounded-full blur-3xl" />
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-2xl font-bold text-dark-900">
              {user.initials}
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-white">{user.name}</h1>
              <p className="text-sm text-dark-400">Membre depuis {new Date(user.memberSince).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs bg-primary-400/20 text-primary-400 px-2 py-1 rounded-full">Niveau {user.level}</span>
                <span className="text-xs bg-dark-700 text-dark-400 px-2 py-1 rounded-full">{user.xp.toLocaleString()} XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="glass rounded-xl p-4">
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <Icon size={20} className="mx-auto mb-2 text-primary-400" />
                  <p className="text-lg font-bold text-white">{stat.value}</p>
                  <p className="text-[10px] text-dark-500 uppercase">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Award size={16} className="text-primary-400" /> Badges
          </h3>
          <span className="text-xs text-primary-400">{achievements.filter(a => a.unlocked).length}/{achievements.length}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {achievements.filter(a => a.unlocked).map((a) => (
            <div key={a.id} className="glass rounded-xl p-3 border border-primary-400/20">
              <div className="text-2xl mb-2">{a.icon}</div>
              <p className="text-sm font-semibold text-white">{a.label}</p>
              <p className="text-xs text-dark-500">{a.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4">
        <div className="glass rounded-xl overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.action;
            return (
              <button
                key={item.label}
                onClick={() => handleMenuClick(item.action)}
                className={`w-full flex items-center justify-between p-4 hover:bg-dark-800/50 ${index !== menuItems.length - 1 ? 'border-b border-dark-700' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className={isActive ? 'text-primary-400' : 'text-dark-400'} />
                  <span className="text-sm text-white">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {isActive ? <Loader2 size={16} className="text-primary-400 animate-spin" /> : (
                    <>
                      {item.badge && <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px] text-white">{item.badge}</span>}
                      <ChevronRight size={16} className="text-dark-500" />
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 mt-6">
        {showLogoutConfirm ? (
          <div className="glass rounded-xl p-4">
            <p className="text-center text-white mb-4">Déconnexion ?</p>
            <div className="flex gap-3">
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-2 rounded-lg bg-dark-800 text-dark-400 text-sm">Annuler</button>
              <button onClick={() => window.location.reload()} className="flex-1 py-2 rounded-lg bg-red-500/20 text-red-400 text-sm">Déconnexion</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowLogoutConfirm(true)} className="w-full flex items-center justify-center gap-2 p-4 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10">
            <LogOut size={18} /> <span className="text-sm font-medium">Déconnexion</span>
          </button>
        )}
      </div>
    </div>
  );
}
