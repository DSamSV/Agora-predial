import React, { useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  User,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { auth } from './lib/firebase';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import MapView from './components/MapView';
import PropertyDetail from './components/PropertyDetail';
import TraditionHistory from './components/TraditionHistory';
import Profile from './components/Profile';
import Layout from './components/Layout';
import { Property } from './types';
import { AnimatePresence, motion } from 'framer-motion';

export type View = 'login' | 'register' | 'search' | 'map' | 'detail' | 'tradition' | 'profile';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<View>('login');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const currentViewRef = React.useRef(currentView);

  useEffect(() => {
    currentViewRef.current = currentView;
  }, [currentView]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
      if (u) {
        if (currentViewRef.current === 'login' || currentViewRef.current === 'register') {
          setCurrentView('search');
        }
      } else {
        // If logged out and not on login/register, go to login
        if (currentViewRef.current !== 'login' && currentViewRef.current !== 'register') {
          setCurrentView('login');
        }
      }
    });
    return unsubscribe;
  }, []); // Only run once on mount

  const handleLogout = async () => {
    await signOut(auth);
    setCurrentView('login');
  };

  const navigateToDetail = (prop: Property) => {
    setSelectedProperty(prop);
    setCurrentView('detail');
  };

  const navigateToTradition = (prop: Property) => {
    setSelectedProperty(prop);
    setCurrentView('tradition');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-[#1b1c1c] overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!user ? (
          <motion.div
            key={currentView === 'login' ? 'login' : 'register'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full"
          >
            {currentView === 'login' ? (
              <Login onSwitch={() => setCurrentView('register')} />
            ) : (
              <Register onSwitch={() => setCurrentView('login')} />
            )}
          </motion.div>
        ) : (
          <Layout 
            currentView={currentView} 
            setView={setCurrentView} 
            onLogout={handleLogout}
            user={user}
          >
            <motion.div
              key={currentView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="pb-24"
            >
              {currentView === 'search' && <Dashboard onSelectProperty={navigateToDetail} onViewChange={setCurrentView} />}
              {currentView === 'map' && <MapView onSelectProperty={navigateToDetail} />}
              {currentView === 'profile' && <Profile user={user} onLogout={handleLogout} />}
              {currentView === 'detail' && selectedProperty && (
                <PropertyDetail 
                  property={selectedProperty} 
                  onViewTradition={() => navigateToTradition(selectedProperty)} 
                />
              )}
              {currentView === 'tradition' && selectedProperty && (
                <TraditionHistory 
                  property={selectedProperty} 
                  onBack={() => setCurrentView('detail')} 
                />
              )}
              {currentView === 'detail' && !selectedProperty && (
                <div className="p-6 text-center">No hay predio seleccionado</div>
              )}
            </motion.div>
          </Layout>
        )}
      </AnimatePresence>
    </div>
  );
}
