
import React from 'react';
import { Vehicle } from '../types';
import { formatCurrency, formatNumber } from '../utils';
import VehicleBadge from './VehicleBadge';

interface DetailPanelProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

const DetailPanel: React.FC<DetailPanelProps> = ({ vehicle, onClose }) => {
  if (!vehicle) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[var(--md-sys-color-surface)] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="relative h-48 bg-[var(--md-sys-color-primary-container)] flex items-center justify-center overflow-hidden">
          <span className="material-symbols-outlined text-[8rem] text-[var(--md-sys-color-on-primary-container)] opacity-20">directions_car</span>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="absolute bottom-4 left-6">
            <VehicleBadge status={vehicle.estado} />
          </div>
        </div>

        <div className="p-8 space-y-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{vehicle.marca}</h2>
            <p className="text-xl text-[var(--md-sys-color-on-surface-variant)]">{vehicle.modelo}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-[var(--md-sys-color-surface-variant)]/50 rounded-2xl">
              <span className="text-xs uppercase text-[var(--md-sys-color-on-surface-variant)] font-bold">Año</span>
              <p className="text-xl font-medium">{vehicle.año}</p>
            </div>
            <div className="p-4 bg-[var(--md-sys-color-surface-variant)]/50 rounded-2xl">
              <span className="text-xs uppercase text-[var(--md-sys-color-on-surface-variant)] font-bold">Recorrido</span>
              <p className="text-xl font-medium">{formatNumber(vehicle.km)} km</p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--md-sys-color-outline)]/20 pt-6">
            <div>
              <span className="text-xs uppercase text-[var(--md-sys-color-on-surface-variant)] font-bold">Precio de Lista</span>
              <p className="text-3xl font-black text-[var(--md-sys-color-primary)]">{formatCurrency(vehicle.precio_usd)}</p>
            </div>
            <button className="px-8 py-3 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] rounded-full font-bold hover:shadow-lg transition-all active:scale-95">
              Generar Cotización
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPanel;
