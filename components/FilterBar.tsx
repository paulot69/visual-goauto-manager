
import React from 'react';
import { BRANDS } from '../constants';

interface FilterBarProps {
  search: string;
  setSearch: (v: string) => void;
  brand: string;
  setBrand: (v: string) => void;
  maxPrice: number;
  setMaxPrice: (v: number) => void;
  onlyAvailable: boolean;
  setOnlyAvailable: (v: boolean) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  search, setSearch, brand, setBrand, maxPrice, setMaxPrice, onlyAvailable, setOnlyAvailable
}) => {
  return (
    <div className="bg-white border border-[var(--border)] rounded-xl p-5 shadow-sm space-y-5">
      {/* Search Input */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-[var(--text-muted)]">search</span>
        <input 
          type="text" 
          placeholder="Buscar por marca, modelo o dominio..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-11 pl-10 pr-4 bg-[var(--surface-alt)] border border-transparent rounded-lg text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)] focus:bg-white transition-all placeholder:text-[var(--text-muted)]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        {/* Brand Dropdown */}
        <div className="flex flex-col gap-1.5 flex-1 min-w-[180px]">
          <label className="text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Marca</label>
          <div className="relative">
            <select 
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full h-11 pl-4 pr-10 bg-[var(--surface-alt)] border border-transparent rounded-lg text-sm text-[var(--text-main)] appearance-none focus:outline-none focus:border-[var(--primary)] transition-all"
            >
              {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-[var(--text-secondary)] pointer-events-none">arrow_drop_down</span>
          </div>
        </div>

        {/* Price Slider */}
        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <div className="flex justify-between items-center">
            <label className="text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Precio Máx. USD</label>
            <span className="text-sm font-bold text-[var(--primary)]">{maxPrice.toLocaleString()}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100000" 
            step="1000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
            className="w-full h-1.5 bg-[var(--divider)] rounded-full appearance-none cursor-pointer accent-[var(--primary)]"
          />
        </div>

        {/* Toggle Available */}
        <div className="flex items-center gap-3 self-end h-11">
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-[var(--divider)] rounded-full peer peer-checked:bg-[var(--primary)] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
          </label>
          <span className="text-sm font-medium text-[var(--text-main)]">Solo disponibles</span>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
