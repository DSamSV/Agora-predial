import React from 'react';
import { Property } from '../types';
import { Info, CheckCircle, MapPin, Edit3, Handshake, Users, Download, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface TraditionHistoryProps {
  property: Property;
  onBack: () => void;
}

export default function TraditionHistory({ property, onBack }: TraditionHistoryProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-10 duration-300">
      {/* Botón Volver */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-primary font-bold hover:bg-primary/5 p-2 rounded-xl transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
        Volver a detalles
      </button>

      {/* Banner Informativo */}
      <div className="bg-[#E3F2FD] p-6 rounded-3xl flex items-start gap-4 border border-[#D5E3FF] shadow-sm">
        <Info className="text-primary w-6 h-6 shrink-0 mt-1" />
        <div>
          <h2 className="font-bold text-primary text-lg mb-1 tracking-tight">Certificado de Tradición y Libertad</h2>
          <p className="text-sm text-gray-600 leading-relaxed">Este documento resume la historia jurídica de su predio. Verifique los movimientos y el estado actual.</p>
        </div>
      </div>

      {/* Resumen del Predio */}
      <div className="bg-white border-2 border-gray-50 rounded-[32px] p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">Estado del Predio</span>
          <span className="bg-accent text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm">
            <CheckCircle className="w-3.5 h-3.5 fill-current" />
            Libre
          </span>
        </div>
        <h3 className="text-2xl font-bold text-primary mb-1">{property.nombre}</h3>
        <p className="text-sm text-gray-500 font-medium flex items-center gap-2 mt-2">
          <MapPinIcon className="w-4 h-4 text-gray-300" />
          Matrícula: {property.numero_catastral.substring(0, 10)} • Urabá, Antioquia
        </p>
      </div>

      {/* Línea de Tiempo */}
      <section className="relative px-2">
        <h4 className="text-2xl font-bold text-primary mb-8 ml-1">Historial Jurídico</h4>
        
        {/* Barra vertical central */}
        <div className="absolute left-7 top-16 bottom-0 w-0.5 bg-gray-100"></div>

        <div className="space-y-8 relative">
          {property.historial.map((entry, index) => {
            const Icon = index === 0 ? Edit3 : index === 1 ? Handshake : Users;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="z-10 bg-primary text-white rounded-2xl p-3 flex items-center justify-center shadow-lg border-4 border-background scale-110">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="bg-white p-6 rounded-[28px] flex-1 border-2 border-gray-50 shadow-sm relative before:absolute before:left-[-12px] before:top-6 before:w-6 before:h-6 before:bg-white before:rotate-45 before:border-l-2 before:border-b-2 before:border-gray-50">
                  <span className="text-sm font-bold text-accent uppercase tracking-widest">{entry.fecha}</span>
                  <h5 className="text-lg font-bold text-primary mt-1">{entry.titulo}</h5>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed italic">
                    {entry.descripcion}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Botón Descargar */}
      <div className="pt-4 pb-10">
        <button className="w-full h-16 bg-primary text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-xl active:scale-[0.98] transition-all">
          <Download className="w-6 h-6" />
          Descargar certificado
        </button>
        <p className="text-center text-xs font-bold text-gray-400 mt-4 uppercase tracking-widest">Documento en formato PDF con firma digital</p>
      </div>
    </div>
  );
}

function MapPinIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  );
}
