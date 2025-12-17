
import React from 'react';
import { INITIAL_VEHICLES } from '../constants';
import { formatCurrency } from '../utils';

const DashboardView: React.FC = () => {
  const stockCount = INITIAL_VEHICLES.length;
  const totalValue = INITIAL_VEHICLES.reduce((acc, curr) => acc + curr.precio_usd, 0);

  const kpis = [
    { label: 'Stock Total', value: stockCount.toString(), icon: 'inventory_2', color: 'text-[var(--primary)]', bg: 'bg-[var(--primary-container)]', trend: '+5.2%', trendColor: 'text-green-600' },
    { label: 'Valor Stock', value: formatCurrency(totalValue), icon: 'account_balance_wallet', color: 'text-green-600', bg: 'bg-green-50', trend: '+1.8%', trendColor: 'text-green-600' },
    { label: 'Rotación Prom.', value: '18 días', icon: 'autorenew', color: 'text-orange-600', bg: 'bg-orange-50', trend: '-2.1%', trendColor: 'text-red-600' },
    { label: 'Ventas Mes', value: '182', icon: 'trending_up', color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12.5%', trendColor: 'text-green-600' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white p-5 rounded-xl border border-[var(--border)] shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">{kpi.label}</p>
                <h3 className="text-2xl font-black mt-1">{kpi.value}</h3>
                <p className={`text-[10px] font-bold mt-1 ${kpi.trendColor}`}>{kpi.trend} ↑</p>
              </div>
              <div className={`p-3 rounded-lg ${kpi.bg}`}>
                <span className={`material-symbols-outlined ${kpi.color}`}>{kpi.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white rounded-xl border border-[var(--border)] p-6 space-y-4">
          <h4 className="text-base font-bold">Acciones Rápidas</h4>
          <div className="space-y-2">
            {[
              { label: 'Nuevo Ingreso', icon: 'add' },
              { label: 'Ver Stock', icon: 'visibility' },
              { label: 'Auditoría (Atención)', icon: 'warning_amber', color: 'text-orange-600' },
              { label: 'Configuración', icon: 'settings' },
            ].map(action => (
              <button key={action.label} className="w-full flex items-center gap-3 p-3 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-variant)] transition-colors text-sm font-medium">
                <span className={`material-symbols-outlined text-lg ${action.color || 'text-[var(--primary)]'}`}>{action.icon}</span>
                {action.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-[var(--border)] p-6">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-base font-bold">Alertas de Stock</h4>
            <span className="text-xs text-[var(--text-secondary)] font-medium">Más de 28 días</span>
          </div>
          <div className="space-y-4">
            {INITIAL_VEHICLES.filter(v => v.estado === 'Reservado' || v.km > 90000).slice(0, 3).map(v => (
              <div key={v.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-[var(--surface-variant)] transition-colors cursor-pointer group">
                <div className="w-16 h-12 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center text-gray-400">
                  <span className="material-symbols-outlined">image</span>
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold uppercase tracking-tight">{v.marca} {v.modelo}</h5>
                  <div className="flex gap-2 items-center text-[11px] text-[var(--text-secondary)] mt-0.5">
                    <span className="font-bold">AA123BB</span>
                    <span className="opacity-40">|</span>
                    <span>{formatCurrency(v.precio_usd)}</span>
                  </div>
                </div>
                <div className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-[10px] font-black uppercase">
                  32 días
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
