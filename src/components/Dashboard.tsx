import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { Property } from '../types';
import { INITIAL_PROPERTIES } from '../lib/sampleData';
import { Search, MapPin, ChevronRight, Info, Filter, Map as MapIcon, History } from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardProps {
  onSelectProperty: (prop: Property) => void;
  onViewChange: (view: any) => void;
}

export default function Dashboard({ onSelectProperty, onViewChange }: DashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(INITIAL_PROPERTIES);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        // We only set loading if properties are empty (first load)
        if (properties.length === 0) setLoading(true);
        setError(null);
        console.log('Intentando cargar predios desde Firestore...');
        const snapshot = await getDocs(collection(db, 'properties'));
        
        if (!snapshot.empty) {
          const props = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Property));
          console.log(`Cargados ${props.length} predios desde Firestore`);
          setProperties(props);
        } else {
          console.log('Firestore vacío, manteniendo datos locales');
        }
      } catch (err: any) {
        console.error('Firestore fetch failed, staying with local data:', err);
        setError('Aviso: Mostrando datos precargados (Sin conexión a la base de datos).');
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  useEffect(() => {
    try {
      const term = searchTerm.trim().toLowerCase();
      if (!term) {
        setFilteredProperties(properties);
        return;
      }
      
      const filtered = properties.filter(p => 
        (p.municipio?.toLowerCase() || '').includes(term) || 
        (p.numero_catastral?.toLowerCase() || '').includes(term) ||
        (p.nombre?.toLowerCase() || '').includes(term)
      );
      setFilteredProperties(filtered);
    } catch (e) {
      console.error('Error filtering properties:', e);
    }
  }, [searchTerm, properties]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Banner de Bienvenida */}
      <section className="bg-[#E3F2FD] rounded-3xl p-6 flex gap-4 items-start border border-[#D5E3FF]">
        <Info className="text-primary w-6 h-6 shrink-0 mt-1" />
        <div>
          <h2 className="text-xl font-bold text-primary mb-1">Bienvenido a ÁGORA</h2>
          <p className="text-sm text-gray-600 leading-relaxed">Encuentre información oficial sobre predios rurales buscando por nombre, municipio o número catastral.</p>
        </div>
      </section>

      {/* Buscador */}
      <div className="space-y-3">
        <label className="text-sm font-bold text-gray-500 ml-1">Buscar por municipio o número catastral</label>
        <div className="relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary w-5 h-5" />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Ej. Apartadó o 05045..."
            className="w-full h-16 pl-14 pr-4 bg-white border-2 border-gray-100 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none text-lg"
          />
        </div>
      </div>

      {/* Categorías Rápidas */}
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
        {["Turbo", "Apartadó", "Carepa", "Chigorodó", "Necoclí"].map((mun) => (
          <button 
            key={mun}
            onClick={() => setSearchTerm(mun)}
            className={`px-6 py-3 rounded-full whitespace-nowrap font-bold text-sm transition-all active:scale-95 ${
              searchTerm === mun ? 'bg-primary text-white' : 'bg-white border-2 border-gray-100 text-gray-600'
            }`}
          >
            {mun}
          </button>
        ))}
      </div>

      {/* Resultados */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-2xl font-bold text-primary">Resultados</h3>
          <span className="text-sm font-bold text-gray-400">Limpiar</span>
        </div>

        {loading ? (
          <div className="flex justify-center p-10">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {error && (
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-center justify-between mb-4">
                <p className="text-amber-700 text-xs font-bold">{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="px-3 py-1 bg-amber-200 text-amber-800 rounded-lg text-[10px] font-extrabold uppercase tracking-wider"
                >
                  Actualizar
                </button>
              </div>
            )}

            {filteredProperties.length > 0 ? (
              <div className="grid gap-4">
                {filteredProperties.map((prop) => (
                  <motion.button
                    key={prop.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectProperty(prop)}
                    className="w-full bg-white p-5 rounded-3xl border-2 border-gray-50 flex items-center justify-between hover:border-gray-100 transition-all group shadow-sm"
                  >
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-14 h-14 bg-[#D5E3FF]/30 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary/10 transition-colors">
                        <MapPin className="w-7 h-7" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-primary">{prop.municipio}, Antioquia</h4>
                        <p className="text-sm text-gray-400 font-medium truncate max-w-[180px]">Catastro: {prop.numero_catastral}</p>
                        <p className="text-sm font-bold text-accent mt-1">{prop.nombre}</p>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-300 group-hover:text-primary transition-colors shrink-0" />
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-10 border-2 border-dashed border-gray-100 text-center">
                <Filter className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-400 font-bold">No se encontraron predios para esta búsqueda.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Acciones Rápidas Inferiores */}
      <div className="grid grid-cols-2 gap-4">
        <div 
          onClick={() => onViewChange('map')}
          className="bg-accent/10 p-6 rounded-3xl border border-accent/20 flex flex-col gap-4 group cursor-pointer hover:bg-accent/20 transition-all"
        >
          <div className="w-12 h-12 bg-accent text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <MapIcon />
          </div>
          <span className="font-bold text-accent text-lg leading-tight">Explorar Mapa</span>
        </div>
        <div 
          onClick={() => onViewChange('tradition')}
          className="bg-primary/5 p-6 rounded-3xl border border-primary/10 flex flex-col gap-4 group cursor-pointer hover:bg-primary/10 transition-all"
        >
          <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <History />
          </div>
          <span className="font-bold text-primary text-lg leading-tight">Consultas</span>
        </div>
      </div>
    </div>
  );
}
