import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Mail, Lock, LogIn, UserPlus, Eye, EyeOff, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface LoginProps {
  onSwitch: () => void;
}

export default function Login({ onSwitch }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      console.error('Login error:', err.code, err.message);
      if (err.code === 'auth/operation-not-allowed') {
        setError('El método de inicio de sesión con Correo/Contraseña no está habilitado en la consola de Firebase. Por favor, actívelo en Authentication > Sign-in method.');
      } else if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Credenciales incorrectas. Verifique correo y contraseña.');
      } else if (err.code === 'auth/network-request-failed') {
        setError('Error de conexión. Verifique su internet o asegúrese de que el sitio no esté bloqueado por un firewall/adblocker.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Banner de ayuda */}
      <div className="bg-[#E3F2FD] p-5 flex items-start gap-4">
        <HelpCircle className="text-primary w-6 h-6 shrink-0" />
        <div className="flex flex-col">
          <span className="font-bold text-primary text-sm">¿Necesita ayuda?</span>
          <span className="text-sm text-gray-600">Ingrese sus datos para acceder a sus registros de tierras.</span>
        </div>
      </div>

      <main className="flex-1 w-full max-w-md mx-auto px-5 py-10 flex flex-col items-center">
        {/* Logo */}
        <div className="mb-10 text-center">
          <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-2xl shadow-md flex items-center justify-center p-2 overflow-hidden border border-gray-100">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzw0hiN0PExCtt9oikbHbCku82dtC48jiyQYiEXDBxKSgsEBBCc4GWvmpFbrGNOsPMkqesoY4j9F_nfh3LqDlIH7QdNpVxGiirYRu2YBGLaXqVUeF2pVeR2ILKnFoXdb745lo3qgwgdziD-J8Jwi_UxroJhr_L1CUdmepCafutJzQovrTwzmPlB7Llp42Pf6bn3c-9qHq6_mCVmR-qObY80zXbpjliTeNktfnqn3g6mDeBYY4QHWa-mYZ-lxmghL98Xeq0OqecU20" 
              alt="Ágora Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-4xl font-bold text-primary tracking-tight">ÁGORA</h1>
          <p className="text-lg font-semibold text-accent mt-2">Verificación predial en tiempo real</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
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
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full h-14 pl-12 pr-12 bg-white border-2 border-gray-100 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-sm font-bold text-primary hover:underline">
              ¿Olvidó su contraseña?
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
              <p className="text-red-500 text-sm text-center font-medium leading-relaxed">{error}</p>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-[#003366] text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? 'Entrando...' : (
              <>
                <LogIn className="w-5 h-5" />
                Iniciar sesión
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
            <UserPlus className="w-5 h-5" />
            Crear una cuenta nueva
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
