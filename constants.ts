
import { Vehicle } from './types';

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: '1',
    marca: 'Ford',
    modelo: 'Ranger XLT 3.2 4x4',
    año: 2019,
    precio_usd: 28500,
    km: 85000,
    estado: 'Disponible'
  },
  {
    id: '2',
    marca: 'Chevrolet',
    modelo: 'Onix 1.4 LTZ',
    año: 2021,
    precio_usd: 12300,
    km: 45000,
    estado: 'Reservado'
  },
  {
    id: '3',
    marca: 'Renault',
    modelo: 'Captur 2.0 Zen',
    año: 2020,
    precio_usd: 18900,
    km: 65000,
    estado: 'Disponible'
  },
  {
    id: '4',
    marca: 'Toyota',
    modelo: 'Hilux SRV 2.8 TDI',
    año: 2022,
    precio_usd: 42000,
    km: 12000,
    estado: 'Disponible'
  },
  {
    id: '5',
    marca: 'Volkswagen',
    modelo: 'Amarok V6 Extreme',
    año: 2018,
    precio_usd: 31500,
    km: 110000,
    estado: 'Vendido'
  },
  {
    id: '6',
    marca: 'Peugeot',
    modelo: '208 Feline Tiptronic',
    año: 2023,
    precio_usd: 21000,
    km: 5000,
    estado: 'Disponible'
  },
  {
    id: '7',
    marca: 'Fiat',
    modelo: 'Cronos Precision 1.8',
    año: 2021,
    precio_usd: 14500,
    km: 32000,
    estado: 'Disponible'
  },
  {
    id: '8',
    marca: 'Honda',
    modelo: 'HR-V EX-L',
    año: 2017,
    precio_usd: 16800,
    km: 98000,
    estado: 'Reservado'
  }
];

export const BRANDS = [
  'Todas',
  'Ford',
  'Chevrolet',
  'Renault',
  'Toyota',
  'Volkswagen',
  'Peugeot',
  'Fiat',
  'Honda'
];
