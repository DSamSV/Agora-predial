import React from 'react';
import { Property } from '../types';
import { Info, MapPin, Square, CheckCircle, Fingerprint, User, Gavel, Share2, FileText, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface PropertyDetailProps {
  property: Property;
  onViewTradition: () => void;
}

export default function PropertyDetail({ property, onViewTradition }: PropertyDetailProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-10 duration-300">
      {/* Banner Informativo */}
      <section className="bg-[#E3F2FD] rounded-3xl p-6 flex gap-4 items-start border border-[#D5E3FF]">
        <Info className="text-primary-container w-6 h-6 shrink-0 mt-1" />
        <p className="text-sm text-gray-600 leading-relaxed font-medium">Revisa la información oficial de tu predio. Estos datos provienen del sistema nacional de catastro.</p>
      </section>

      {/* Encabezado con Imagen */}
      <div>
        <h2 className="text-3xl font-bold text-primary mb-6">Detalle del Predio</h2>
        <div className="relative h-56 w-full rounded-[32px] overflow-hidden shadow-xl group">
          <img 
            src={property.imageUrl || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef'} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            alt={property.nombre} 
          />
          <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl flex items-center gap-3 shadow-lg border border-white">
            <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
              <MapPin className="text-accent w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-primary text-base">{property.municipio}, Antioquia</span>
          </div>
        </div>
      </div>

      {/* Grid de Métricas Principales */}
      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white p-6 rounded-3xl border-2 border-gray-50 shadow-sm">
          <Square className="text-accent w-6 h-6 mb-3" />
          <p className="text-sm font-bold text-gray-400 mb-1 capitalize">Área</p>
          <p className="text-xl font-bold text-primary">{property.area_hectareas} hectáreas</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border-2 border-gray-50 shadow-sm">
          <CheckCircle className="text-accent w-6 h-6 mb-3" />
          <p className="text-sm font-bold text-gray-400 mb-1 capitalize">Estado catastral</p>
          <p className="text-xl font-bold text-primary">{property.estado_catastral}</p>
        </div>
      </div>

      {/* Lista de Identificadores */}
      <div className="bg-white rounded-[32px] border-2 border-gray-50 overflow-hidden shadow-sm divide-y divide-gray-50">
        <div className="p-6 flex items-start gap-5">
          <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
            <Fingerprint className="text-primary w-6 h-6" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold text-gray-400 mb-1">Número catastral</p>
            <p className="font-bold text-primary break-all leading-tight">
              {property.numero_catastral}
            </p>
          </div>
        </div>
        
        <div className="p-6 flex items-start gap-5">
          <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
            <User className="text-primary w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 mb-1">Titular registral</p>
            <p className="font-bold text-primary text-lg">{property.titular_registral}</p>
          </div>
        </div>

        <div className="p-6 flex items-start gap-5">
          <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
            <Gavel className="text-primary w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 mb-1">Estado legal</p>
            <p className="font-bold text-primary text-lg">{property.estado_legal}</p>
          </div>
        </div>

        <div className="p-6 flex items-start gap-5">
          <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
            <MapPin className="text-primary w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 mb-1">Coordenadas UTM</p>
            <p className="font-bold text-primary text-lg">{property.coordenadas_utm}</p>
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div className="flex flex-col gap-4">
        <button 
          onClick={onViewTradition}
          className="w-full h-16 bg-primary text-white font-bold text-lg rounded-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-lg hover:bg-[#002855]"
        >
          <FileText className="w-6 h-6" />
          Ver tradición y libertad
        </button>
        <button className="w-full h-16 border-2 border-gray-200 text-gray-500 font-bold text-lg rounded-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all hover:bg-gray-50">
          <Share2 className="w-6 h-6" />
          Compartir
        </button>
      </div>
    </div>
  );
}
