import React from 'react';
import { User, LogOut, Shield, Settings, FileText } from 'lucide-react';

interface ProfileProps {
  user: any;
  onLogout: () => void;
}

export default function Profile({ user, onLogout }: ProfileProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center py-6">
        <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-xl mb-4">
          <img 
            src={`https://ui-avatars.com/api/?name=${user.email}&background=1F497D&color=fff&size=128`} 
            alt="Avatar" 
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="text-2xl font-bold text-primary">{user.email?.split('@')[0]}</h2>
        <p className="text-gray-400 font-medium">{user.email}</p>
      </div>

      <div className="bg-white rounded-[32px] border-2 border-gray-50 overflow-hidden shadow-sm divide-y divide-gray-50">
        <div className="p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
            <Shield className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-primary">Seguridad</p>
            <p className="text-xs text-gray-400 font-medium">Cambiar contraseña y biometría</p>
          </div>
        </div>
        
        <div className="p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
            <Settings className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-primary">Configuración</p>
            <p className="text-xs text-gray-400 font-medium">Idioma y notificaciones</p>
          </div>
        </div>

        <div className="p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
            <FileText className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-primary">Términos y Condiciones</p>
            <p className="text-xs text-gray-400 font-medium">Legal y privacidad</p>
          </div>
        </div>
      </div>

      <button 
        onClick={onLogout}
        className="w-full h-16 border-2 border-red-50 text-red-500 font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-red-50 transition-all active:scale-95 mt-10"
      >
        <LogOut className="w-5 h-5" />
        Cerrar sesión
      </button>
    </div>
  );
}
