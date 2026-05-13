import { collection, getDocs, setDoc, doc } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { db, auth, OperationType, handleFirestoreError } from './firebase';
import { Property } from '../types';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    nombre: 'Finca La Esperanza',
    municipio: 'Apartadó',
    numero_catastral: '050450100000000010001',
    area_hectareas: 15.5,
    estado_catastral: 'Vigente',
    titular_registral: 'Carlos Alberto Montoya',
    estado_legal: 'Propiedad Privada',
    coordenadas_utm: 'X: 435678, Y: 890123',
    lat: 7.8829,
    lng: -76.6259,
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop',
    historial: [
      { fecha: '2023', titulo: 'Actualización de linderos', descripcion: 'Ajuste técnico cartográfico realizado por la autoridad catastral.' }
    ]
  },
  {
    id: 'prop-2',
    nombre: 'Lote Vereda El Totumo',
    municipio: 'Turbo',
    numero_catastral: '058370101000000020050',
    area_hectareas: 45.2,
    estado_catastral: 'Vigente',
    titular_registral: 'Maria Elena Restrepo',
    estado_legal: 'Propiedad Privada',
    coordenadas_utm: 'X: 421000, Y: 912000',
    lat: 8.0942,
    lng: -76.7283,
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop',
    historial: [
      { fecha: '2024', titulo: 'Englobe de predios', descripcion: 'Unión física y jurídica de dos lotes colindantes.' }
    ]
  },
  {
    id: 'prop-3',
    nombre: 'Hacienda El Oasis',
    municipio: 'Necoclí',
    numero_catastral: '054900100000005200001',
    area_hectareas: 120.0,
    estado_catastral: 'Vigente',
    titular_registral: 'Ganados de Urabá S.A.S.',
    estado_legal: 'Propiedad Privada',
    coordenadas_utm: 'X: 415000, Y: 955000',
    lat: 8.4231,
    lng: -76.7842,
    imageUrl: 'https://images.unsplash.com/photo-1533577116850-9cc66acd8a94?q=80&w=1000&auto=format&fit=crop',
    historial: [
      { fecha: '2022', titulo: 'Certificación Ambiental', descripcion: 'Predio declarado como reserva forestal parcial.' }
    ]
  },
  {
    id: 'prop-4',
    nombre: 'Parcela Los Almendros',
    municipio: 'Carepa',
    numero_catastral: '051470100000000150001',
    area_hectareas: 5.8,
    estado_catastral: 'En trámite',
    titular_registral: 'Juan Diego Garcés',
    estado_legal: 'Baldío',
    coordenadas_utm: 'X: 442000, Y: 875000',
    lat: 7.7614,
    lng: -76.6578,
    imageUrl: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?q=80&w=1000&auto=format&fit=crop',
    historial: [
      { fecha: '2023', titulo: 'Inicio Saneamiento', descripcion: 'Proceso administrativo de titulación en curso.' }
    ]
  },
  {
    id: 'prop-5',
    nombre: 'Predio La Chichiguare',
    municipio: 'Chigorodó',
    numero_catastral: '051720100000003001500',
    area_hectareas: 85.3,
    estado_catastral: 'Vigente',
    titular_registral: 'Cooperativa de Bananeros',
    estado_legal: 'Propiedad Privada',
    coordenadas_utm: 'X: 438000, Y: 845000',
    lat: 7.6658,
    lng: -76.6825,
    imageUrl: 'https://images.unsplash.com/photo-1542601063-7ac719f38bb6?q=80&w=1000&auto=format&fit=crop',
    historial: [
      { fecha: '2024', titulo: 'Actualización Catastral', descripcion: 'Nuevos valores de avalúo para el periodo fiscal.' }
    ]
  }
];

export async function initializeSampleData() {
  try {
    // 1. Create Demo User silently
    try {
      console.log('Verificando usuario demo...');
      await createUserWithEmailAndPassword(auth, 'demo@agora.com', 'agora2026');
      console.log('Usuario demo creado exitosamente.');
    } catch (e: any) {
      if (e.code === 'auth/email-already-in-use') {
        console.log('El usuario demo ya existe.');
      } else if (e.code === 'auth/operation-not-allowed') {
        console.warn('El registro con correo/contraseña no está habilitado en Firebase Auth.');
      } else {
        console.warn('Error al inicializar usuario demo:', e.code, e.message);
      }
    }

    // 2. Initialize Properties
    console.log('Verificando colección de predios...');
    const snapshot = await getDocs(collection(db, 'properties'));
    if (snapshot.empty) {
      console.log('Inicializando datos de muestra (5 predios)...');
      for (const prop of INITIAL_PROPERTIES) {
        await setDoc(doc(db, 'properties', prop.id), prop);
      }
      console.log('Datos de muestra inicializados correctamente.');
    } else {
      console.log(`La base de datos ya tiene ${snapshot.size} predios.`);
    }
  } catch (error: any) {
    console.error('Error crítico en initializeSampleData:', error.code, error.message);
  }
}
