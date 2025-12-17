
export type VehicleStatus = 'Disponible' | 'Reservado' | 'Vendido';

export interface Vehicle {
  id: string;
  marca: string;
  modelo: string;
  version?: string;
  año: number;
  precio_usd: number;
  km: number;
  estado: VehicleStatus;
  image?: string;
}

export type SortField = 'marca' | 'año' | 'precio_usd' | 'km';
export type SortOrder = 'asc' | 'desc';
