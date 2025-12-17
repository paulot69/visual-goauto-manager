
import React from 'react';

export type ViewType = 'dashboard' | 'entry' | 'stock' | 'integrations' | 'audit' | 'config';

interface SidebarProps {
  activeView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
  const menuItems: { icon: string; label: string; id: ViewType }[] = [
    { icon: 'dashboard', label: 'Tablero', id: 'dashboard' },
    { icon: 'add_circle', label: 'Nuevo Ingreso', id: 'entry' },
    { icon: 'directions_car', label: 'Inventario', id: 'stock' },
    { icon: 'sync', label: 'Integraciones', id: 'integrations' },
    { icon: 'fact_check', label: 'Auditoría', id: 'audit' },
    { icon: 'settings', label: 'Configuración', id: 'config' },
  ];

  return (
    <aside className="w-[250px] h-screen bg-[var(--sidebar-bg)] flex flex-col fixed left-0 top-0 z-40 shadow-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-[var(--primary)] rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined text-white">directions_car</span>
        </div>
        <span className="text-white font-black text-lg tracking-tight">GoAuto Manager</span>
      </div>
      
      <nav className="flex-1 mt-4 px-3 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full h-11 flex items-center gap-3 px-3 rounded-md transition-all group ${
              activeView === item.id 
                ? 'bg-white/10 text-[var(--sidebar-text-active)] border-l-[3px] border-[var(--primary)] rounded-l-none' 
                : 'text-[var(--sidebar-text)] hover:text-white hover:bg-white/5'
            }`}
          >
            <span className={`material-symbols-outlined ${activeView === item.id ? 'text-[var(--primary)]' : 'group-hover:text-white'}`}>
              {item.icon}
            </span>
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--primary-container)] flex items-center justify-center text-[var(--primary)] font-bold text-xs">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">Juan Dealer</p>
            <p className="text-xs text-[var(--sidebar-text)] truncate">Administrador</p>
          </div>
          <span className="material-symbols-outlined text-[var(--sidebar-text)] cursor-pointer hover:text-white transition-colors">logout</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
