
import React, { useState, useMemo } from 'react';
import { INITIAL_VEHICLES } from './constants';
import { Vehicle, SortField, SortOrder } from './types';
import Sidebar, { ViewType } from './components/Sidebar';
import FilterBar from './components/FilterBar';
import DataTable from './components/DataTable';
import DetailPanel from './components/DetailPanel';
import DashboardView from './views/DashboardView';
import NewEntryView from './views/NewEntryView';
import ConfigView from './views/ConfigView';
import AuditView from './views/AuditView';
import IntegrationsView from './views/IntegrationsView';
import JulesChat from './components/JulesChat';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('stock');
  const [vehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('Todas');
  const [maxPrice, setMaxPrice] = useState(100000);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);
  
  const [sortField, setSortField] = useState<SortField>('precio_usd');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const filteredVehicles = useMemo(() => {
    let result = vehicles.filter(v => {
      const matchesSearch = (v.marca + v.modelo).toLowerCase().includes(search.toLowerCase());
      const matchesBrand = brand === 'Todas' || v.marca === brand;
      const matchesPrice = v.precio_usd <= maxPrice;
      const matchesAvailable = !onlyAvailable || v.estado === 'Disponible';
      
      return matchesSearch && matchesBrand && matchesPrice && matchesAvailable;
    });

    result.sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortOrder === 'asc' ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
    });

    return result;
  }, [vehicles, search, brand, maxPrice, onlyAvailable, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'entry':
        return <NewEntryView />;
      case 'stock':
        return (
          <div className="flex flex-col gap-6 animate-in fade-in duration-500">
            <FilterBar 
              search={search} setSearch={setSearch}
              brand={brand} setBrand={setBrand}
              maxPrice={maxPrice} setMaxPrice={setMaxPrice}
              onlyAvailable={onlyAvailable} setOnlyAvailable={setOnlyAvailable}
            />
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h2 className="text-[11px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">
                  Stock Activo ({filteredVehicles.length})
                </h2>
                <span className="text-[10px] font-bold text-[var(--text-muted)]">Última actualización: hace 5m</span>
              </div>
              <DataTable 
                vehicles={filteredVehicles}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onOpenDetail={setDetailVehicle}
                sortField={sortField}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
            </div>
          </div>
        );
      case 'integrations':
        return <IntegrationsView />;
      case 'audit':
        return <AuditView />;
      case 'config':
        return <ConfigView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-[var(--text-muted)]">
            <span className="material-symbols-outlined text-6xl opacity-20">construction</span>
            <p className="mt-4 font-bold text-sm uppercase tracking-widest">Módulo en Desarrollo</p>
          </div>
        );
    }
  };

  const getPageTitle = () => {
    const titles: Record<ViewType, string> = {
      dashboard: 'Tablero',
      entry: 'Ingreso de Vehículos',
      stock: 'Stock Actual',
      integrations: 'Integration Status',
      audit: 'Centro de Auditoría',
      config: 'Estado del Sistema'
    };
    return titles[activeView];
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-main)]">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      
      <main className="flex-1 ml-[250px] h-screen overflow-y-auto">
        <div className="max-w-[1440px] mx-auto px-[40px] py-[30px] flex flex-col gap-[24px]">
          
          <header className="flex items-end justify-between">
            <div>
              <h1 className="text-[32px] font-[900] tracking-tight text-[var(--text-main)] leading-none">
                {getPageTitle()}
              </h1>
              {activeView === 'stock' && <p className="mt-2 text-[var(--text-secondary)] font-medium">Gestión y control de stock activo</p>}
              {activeView === 'dashboard' && <p className="mt-2 text-[var(--text-secondary)] font-medium">Vista general del negocio y salud del sistema</p>}
            </div>
            {activeView === 'stock' && (
              <div className="flex gap-3">
                <button className="h-10 px-5 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-white text-sm font-semibold hover:bg-[var(--surface-variant)] transition-colors">
                  <span className="material-symbols-outlined text-[20px]">upload_file</span> Exportar
                </button>
                <button onClick={() => setActiveView('entry')} className="h-10 px-6 flex items-center gap-2 rounded-lg bg-[var(--primary)] text-white text-sm font-[700] shadow-lg shadow-blue-500/20 hover:bg-[var(--primary-hover)] transition-all active:scale-95">
                  <span className="material-symbols-outlined text-[20px]">add</span> Agregar Vehículo
                </button>
              </div>
            )}
          </header>

          {renderContent()}

          <footer className="py-8 border-t border-[var(--divider)] text-center mt-auto">
            <p className="text-[11px] text-[var(--text-muted)] font-black uppercase tracking-[0.3em]">
              GoAuto Manager &copy; 2024 • Sistema de Alto Rendimiento
            </p>
          </footer>
        </div>
      </main>

      <JulesChat />
      <DetailPanel vehicle={detailVehicle} onClose={() => setDetailVehicle(null)} />
    </div>
  );
};

export default App;
