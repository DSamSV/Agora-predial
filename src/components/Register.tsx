import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Mail, Lock, UserPlus, LogIn, User, HelpCircle } from 'lucide-react';

interface RegisterProps {
  onSwitch: () => void;
}

export default function Register({ onSwitch }: RegisterProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      console.error('Register error:', err.code, err.message);
      if (err.code === 'auth/operation-not-allowed') {
        setError('El registro con correo/contraseña está deshabilitado en la consola de Firebase. Por favor, actívelo en Authentication > Sign-in method.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('Este correo ya está en uso. Intente iniciar sesión.');
      } else if (err.code === 'auth/network-request-failed') {
        setError('Error de conexión. Verifique su internet o que el sitio no esté bloqueado.');
      } else {
        setError(`Error al crear la cuenta: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="bg-[#E3F2FD] p-5 flex items-start gap-4">
        <HelpCircle className="text-primary w-6 h-6 shrink-0" />
        <div className="flex flex-col">
          <span className="font-bold text-primary text-sm">Registro de usuario</span>
          <span className="text-sm text-gray-600">Cree su cuenta para empezar a gestionar sus predios.</span>
        </div>
      </div>

      <main className="flex-1 w-full max-w-md mx-auto px-5 py-10 flex flex-col items-center">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-primary tracking-tight">Registro</h1>
          <p className="text-lg font-semibold text-accent mt-2">Únete a la plataforma ÁGORA</p>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500 ml-1">Nombre completo</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary w-5 h-5" />
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Juan Pérez"
                required
                className="w-full h-14 pl-12 pr-4 bg-white border-2 border-gray-100 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500 ml-1">Correo electrónico</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary w-5 h-5" />
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@correo.com"
                required
                className="w-full h-14 pl-12 pr-4 bg-white border-2 border-gray-100 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500 ml-1">Contraseña</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary w-5 h-5" />
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full h-14 pl-12 pr-4 bg-white border-2 border-gray-100 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

          <button 
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-accent text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? 'Creando cuenta...' : (
              <>
                <UserPlus className="w-5 h-5" />
                Registrarse
              </>
            )}
          </button>
        </form>

        <div className="mt-10 w-full flex flex-col items-center gap-6">
          <div className="flex items-center w-full gap-4 text-gray-400">
            <div className="h-px bg-gray-200 flex-1"></div>
            <span className="text-sm font-bold uppercase tracking-widest">o</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          <button 
            type="button"
            onClick={onSwitch}
            className="w-full h-14 border-2 border-gray-200 rounded-full font-bold text-lg text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 active:scale-95 transition-all"
          >
            <LogIn className="w-5 h-5" />
            Ya tengo una cuenta
          </button>
        </div>
      </main>

      <footer className="mt-auto py-8 text-center px-6">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest leading-relaxed">
          © 2024 ÁGORA - Sistema de Gestión Predial Rural
        </p>
      </footer>
    </div>
  );
}
