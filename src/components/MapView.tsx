import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { collection, getDocs } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { Property } from '../types';
import { INITIAL_PROPERTIES } from '../lib/sampleData';
import { Info, MapPin, Search, ChevronRight, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MapViewProps {
  onSelectProperty: (prop: Property) => void;
}

// Fixed Leaflet icon initialization - using a component-level approach to avoid illegal constructor errors
const getIcons = () => {
  const baseIconUrl = 'https://cdn0.iconfinder.com/data/icons/small-n-flat/24/678111-map-marker-512.png';
  
  return {
    customIcon: L.icon({
      iconUrl: baseIconUrl,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40],
    }),
    selectedIcon: L.icon({
      iconUrl: baseIconUrl,
      iconSize: [50, 50],
      iconAnchor: [25, 50],
      className: 'filter hue-rotate-[180deg]'
    })
  };
};

export default function MapView({ onSelectProperty }: MapViewProps) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedProp, setSelectedProp] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [icons, setIcons] = useState<{customIcon: L.Icon, selectedIcon: L.Icon} | null>(null);

  useEffect(() => {
    // Only initialize icons after mount to ensure L and DOM are ready
    setIcons(getIcons());
  }, []);

  const urabaCenter: [number, number] = [7.8829, -76.6259]; // Apartadó area

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setError(null);
        const snapshot = await getDocs(collection(db, 'properties'));
        
        if (snapshot.empty) {
          setProperties(INITIAL_PROPERTIES);
        } else {
          const props = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Property));
          setProperties(props);
        }
      } catch (err: any) {
        console.error('Error fetching map properties:', err);
        setProperties(INITIAL_PROPERTIES);
        setError('Aviso: Cargando datos de mapa precargados.');
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  return (
    <div className="relative h-[calc(100vh-144px)] rounded-3xl overflow-hidden shadow-inner bg-gray-100">
      {/* Search overlay */}
      <div className="absolute top-4 left-4 right-4 z-[1000] space-y-4">
        {error ? (
          <div className="bg-red-50 border border-red-200 p-4 rounded-2xl flex items-start gap-3 shadow-md">
            <div className="flex flex-col">
              <p className="text-sm font-bold text-red-600">{error}</p>
              <p className="text-xs text-red-500">Revise su conexión a internet.</p>
            </div>
          </div>
        ) : (
          <div className="bg-[#E3F2FD] border border-blue-200 p-4 rounded-2xl flex items-start gap-3 shadow-md">
            <Info className="text-primary w-5 h-5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-primary">Toca un predio para ver detalles</p>
              <p className="text-xs text-gray-500">Explora la región de Urabá, Antioquia.</p>
            </div>
          </div>
        )}
      </div>

      <MapContainer 
        center={urabaCenter} 
        zoom={10} 
        className="w-full h-full z-0"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {icons && properties.map((prop) => (
          <Marker 
            key={prop.id} 
            position={[prop.lat, prop.lng]} 
            icon={selectedProp?.id === prop.id ? icons.selectedIcon : icons.customIcon}
            eventHandlers={{
              click: () => setSelectedProp(prop),
            }}
          >
            <Popup className="property-popup">
              <div className="p-1">
                <h3 className="font-bold text-primary">{prop.nombre}</h3>
                <p className="text-xs text-gray-500">{prop.municipio}</p>
              </div>
            </Popup>
          </Marker>
        ))}
        <MapControls />
      </MapContainer>

      {/* Floating Search Button */}
      <button className="absolute bottom-4 right-4 z-[1000] w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-xl active:scale-90 transition-transform">
        <Search className="w-6 h-6" />
      </button>

      {/* Selected Property Sheet */}
      <AnimatePresence>
        {selectedProp && (
          <motion.div 
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            exit={{ y: 200 }}
            className="absolute bottom-0 left-0 right-0 z-[1001] bg-white rounded-t-[32px] shadow-2xl border-t border-gray-100 p-6 pb-2"
          >
            <div className="flex flex-col items-center">
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mb-6"></div>
              
              <div className="w-full flex gap-5 mb-6">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                  <img 
                    src={selectedProp.imageUrl || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef'} 
                    alt="Propiedad" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center gap-1">
                  <h2 className="text-xl font-bold text-primary">{selectedProp.nombre}</h2>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Maximize2 className="w-4 h-4" />
                    <span className="text-sm font-medium">Código: {selectedProp.numero_catastral.substring(0, 10)}...</span>
                  </div>
                  <div className="flex items-center gap-2 text-accent font-bold mt-1">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{selectedProp.area_hectareas} Hectáreas</span>
                  </div>
                </div>
              </div>

              <div className="w-full flex gap-3 mb-4">
                <button 
                  onClick={() => setSelectedProp(null)}
                  className="flex-1 h-16 rounded-2xl bg-gray-50 text-gray-500 font-bold flex items-center justify-center gap-2"
                >
                  Cerrar
                </button>
                <button 
                  onClick={() => onSelectProperty(selectedProp)}
                  className="flex-[2] h-16 rounded-2xl bg-primary text-white font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
                >
                  Ver detalles
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MapControls() {
  const map = useMap();
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-[1000] flex flex-col gap-2">
      <button 
        onClick={() => map.zoomIn()}
        className="w-10 h-10 bg-white border border-gray-100 rounded-xl shadow-md flex items-center justify-center text-primary font-bold text-xl active:bg-gray-50 transition-colors"
      >
        +
      </button>
      <button 
        onClick={() => map.zoomOut()}
        className="w-10 h-10 bg-white border border-gray-100 rounded-xl shadow-md flex items-center justify-center text-primary font-bold text-xl active:bg-gray-50 transition-colors"
      >
        -
      </button>
    </div>
  );
}
