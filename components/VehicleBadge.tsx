
import React from 'react';
import { VehicleStatus } from '../types';

interface VehicleBadgeProps {
  status: VehicleStatus;
}

const VehicleBadge: React.FC<VehicleBadgeProps> = ({ status }) => {
  const getStyles = () => {
    switch (status) {
      case 'Disponible':
        return 'bg-[var(--success-bg)] text-[var(--success-text)]';
      case 'Reservado':
        return 'bg-[var(--warning-bg)] text-[var(--warning-text)]';
      case 'Vendido':
        return 'bg-[var(--neutral-bg)] text-[var(--neutral-text)]';
      default:
        return 'bg-[var(--neutral-bg)] text-[var(--neutral-text)]';
    }
  };

  return (
    <span className={`inline-flex px-2.5 py-1 rounded-full text-[12px] font-medium leading-none ${getStyles()}`}>
      {status}
    </span>
  );
};

export default VehicleBadge;
