import React from 'react';
import { View } from '../App';
import { User } from 'firebase/auth';
import { LogOut, Search, Map as MapIcon, History, User as UserIcon, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  setView: (view: View) => void;
  onLogout: () => void;
  user: User;
}

export default function Layout({ children, currentView, setView, onLogout, user }: LayoutProps) {
  const navItems = [
    { id: 'search', label: 'Buscar', icon: Search },
    { id: 'map', label: 'Mapa', icon: MapIcon },
    { id: 'tradition', label: 'Consultas', icon: History },
    { id: 'profile', label: 'Perfil', icon: UserIcon },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-5 h-16 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <MapIcon className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-extrabold text-primary tracking-tighter">ÁGORA</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Usuario Registrado</span>
            <span className="text-xs font-semibold text-primary">{user.email?.split('@')[0]}</span>
          </div>
          <button 
            onClick={() => setView('profile')}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-all p-0.5"
          >
            <img 
              src={`https://ui-avatars.com/api/?name=${user.email}&background=1F497D&color=fff&bold=true`} 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
            />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 w-full max-w-lg mx-auto p-5">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] h-20 px-4 pb-safe">
        <div className="max-w-lg mx-auto h-full flex justify-around items-center">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id as View)}
                className={`relative flex flex-col items-center justify-center min-w-[64px] h-full transition-all duration-300 ${
                  isActive ? 'text-primary' : 'text-gray-400 opacity-70 hover:opacity-100'
                }`}
              >
                <div className={`p-2.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-primary/10 text-primary scale-110' : 'hover:bg-gray-50'}`}>
                  <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                </div>
                <span className={`text-[10px] font-bold mt-1 tracking-wider uppercase ${isActive ? 'opacity-100' : 'opacity-40'}`}>{item.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="nav-indicator"
                    className="absolute bottom-0 w-10 h-1 bg-primary rounded-t-full shadow-[0_0_8px_rgba(31,73,125,0.4)]"
                  />
                )}
              </button>
            );
          })}
          
          <button
            onClick={onLogout}
            className="flex flex-col items-center justify-center min-w-[64px] h-full text-gray-400 opacity-70 hover:text-red-500 hover:opacity-100 transition-all"
          >
            <div className="p-2.5 rounded-2xl hover:bg-red-50">
              <LogOut className="w-6 h-6 stroke-2" />
            </div>
            <span className="text-[10px] font-bold mt-1 tracking-wider uppercase opacity-40">Salir</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
