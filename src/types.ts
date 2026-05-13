export interface Property {
  id: string;
  nombre: string;
  municipio: string;
  numero_catastral: string;
  area_hectareas: number;
  estado_catastral: string;
  titular_registral: string;
  estado_legal: string;
  coordenadas_utm: string;
  lat: number;
  lng: number;
  historial: HistoryEntry[];
  imageUrl?: string;
}

export interface HistoryEntry {
  fecha: string;
  titulo: string;
  descripcion: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  nombre: string;
}
