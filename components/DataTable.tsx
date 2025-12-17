
import React from 'react';
import { Vehicle, SortField, SortOrder } from '../types';
import { formatCurrency, formatNumber } from '../utils';
import VehicleBadge from './VehicleBadge';

interface DataTableProps {
  vehicles: Vehicle[];
  onSelect: (id: string) => void;
  onOpenDetail: (vehicle: Vehicle) => void;
  selectedId: string | null;
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
}

const DataTable: React.FC<DataTableProps> = ({
  vehicles,
  onSelect,
  onOpenDetail,
  selectedId,
  sortField,
  sortOrder,
  onSort,
}) => {
  const HeaderCell = ({ field, label, align = 'left', sortable = true }: { field?: SortField, label: string, align?: 'left' | 'right' | 'center', sortable?: boolean }) => (
    <th 
      className={`px-4 py-3 sticky top-0 table-header border-b border-[var(--border)] z-10 ${sortable ? 'cursor-pointer select-none hover:bg-[var(--divider)]' : ''} text-${align}`}
      onClick={() => sortable && field && onSort(field)}
    >
      <div className={`flex items-center gap-1.5 ${align === 'right' ? 'justify-end' : align === 'center' ? 'justify-center' : ''}`}>
        <span>{label}</span>
        {sortable && field && (
          <span className={`material-symbols-outlined text-[14px] transition-opacity ${sortField === field ? 'opacity-100' : 'opacity-20'}`}>
            {sortField === field && sortOrder === 'desc' ? 'arrow_downward' : 'arrow_upward'}
          </span>
        )}
      </div>
    </th>
  );

  return (
    <div className="bg-white border border-[var(--border)] rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[900px]">
          <thead>
            <tr className="shadow-[0_1px_0_0_rgba(0,0,0,0.05)]">
              <th className="w-[100px] px-4 py-3 table-header border-b border-[var(--border)] text-left">Miniatura</th>
              <HeaderCell field="marca" label="Modelo y Versión" />
              <HeaderCell field="precio_usd" label="Precio" align="right" />
              <HeaderCell field="km" label="Días en Stock" align="center" />
              <th className="w-[120px] px-4 py-3 table-header border-b border-[var(--border)] text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {vehicles.length > 0 ? (
              vehicles.map((v, idx) => {
                const isSelected = selectedId === v.id;
                // Mock days in stock
                const daysInStock = v.km > 80000 ? 32 : v.km > 40000 ? 15 : 8;
                
                return (
                  <tr 
                    key={v.id}
                    onClick={() => onSelect(v.id)}
                    onDoubleClick={() => onOpenDetail(v)}
                    className={`
                      group transition-all cursor-pointer
                      ${idx % 2 === 0 ? 'bg-white' : 'bg-[var(--surface-variant)]'}
                      ${isSelected ? 'bg-[var(--row-hover)] border-l-4 border-l-[var(--primary)]' : 'hover:bg-[var(--row-hover)]'}
                    `}
                  >
                    <td className="px-4 py-3.5">
                      <div className="w-[80px] h-[50px] bg-gray-200 rounded border border-[var(--border)] flex items-center justify-center text-gray-400">
                        <span className="material-symbols-outlined text-xl">image</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-sm font-bold text-[var(--text-main)] uppercase tracking-tight">
                          {v.marca} {v.modelo}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="inline-flex px-2 py-0.5 text-[10px] font-bold bg-[var(--primary)] text-white rounded">AE191MX</span>
                          <span className="inline-flex px-2 py-0.5 text-[10px] font-medium bg-[var(--neutral)] text-[var(--text-main)] rounded">{v.año}</span>
                          <span className="inline-flex px-2 py-0.5 text-[10px] font-medium bg-[var(--neutral)] text-[var(--text-main)] rounded">{v.km > 50000 ? 'AT' : 'MT'}</span>
                          <span className="inline-flex px-2 py-0.5 text-[10px] font-medium bg-[var(--neutral)] text-[var(--text-main)] rounded">{formatNumber(v.km)} km</span>
                          {v.km < 30000 && <span className="inline-flex px-2 py-0.5 text-[10px] font-medium bg-[var(--neutral)] text-[var(--text-main)] rounded">Única Mano</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold text-[var(--text-main)]">
                      <span className="text-green-600">{formatCurrency(v.precio_usd)}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <div className={`inline-flex px-2.5 py-1 rounded-full text-[12px] font-medium leading-none ${
                        daysInStock > 28 ? 'bg-[var(--error)] text-[var(--error-text)]' : 
                        daysInStock > 24 ? 'bg-[var(--warning)] text-[var(--warning-text)]' : 
                        'bg-[var(--success)] text-[var(--success-text)]'
                      }`}>
                        {daysInStock}d
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 hover:bg-white rounded-lg text-[var(--text-secondary)] hover:text-[var(--primary)]" title="Abrir Carpeta">
                          <span className="material-symbols-outlined">folder_open</span>
                        </button>
                        <button className="p-1.5 hover:bg-white rounded-lg text-[var(--text-secondary)] hover:text-[var(--primary)]" title="Editar">
                          <span className="material-symbols-outlined">edit_note</span>
                        </button>
                        <button className="p-1.5 hover:bg-white rounded-lg text-[var(--text-secondary)] hover:text-[var(--primary)]" title="Ver Publicaciones">
                          <span className="material-symbols-outlined">rocket_launch</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-16 text-center text-[var(--text-muted)]">
                  <span className="material-symbols-outlined text-4xl mb-3 opacity-30">inventory_2</span>
                  <p className="text-sm font-medium">No se encontraron vehículos</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="px-5 py-3 bg-[var(--surface-variant)] border-t border-[var(--border)] flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[var(--text-secondary)] text-xs font-medium">Filas por página:</span>
            <select className="bg-transparent text-xs font-bold focus:outline-none">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
          </div>
          <span className="text-[var(--text-secondary)] text-xs font-medium">1-10 of {vehicles.length}</span>
        </div>
        <div className="flex gap-2">
          <button className="p-1.5 rounded-lg hover:bg-[var(--divider)] disabled:opacity-30" disabled>
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="p-1.5 rounded-lg hover:bg-[var(--divider)] disabled:opacity-30" disabled>
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
