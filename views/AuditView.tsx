
import React from 'react';

const AuditView: React.FC = () => {
  const statusItems = [
    { label: 'Google Sheets', count: '23 autos', status: 'OK', sub: 'Conectado' },
    { label: 'Fichas Locales', count: '23 fichas', status: 'OK', sub: 'OK' },
    { label: 'Wix CMS', count: 'Pendiente', status: 'Error', sub: 'Desconectado' },
    { label: 'Auditor', count: '2 cerebros', status: 'OK', sub: 'cada 60s' },
  ];

  const summary = [
    { label: 'Críticos', count: 0, icon: 'error', bg: 'bg-[var(--error)]', text: 'text-[var(--error-text)]' },
    { label: 'Advertencias', count: 3, icon: 'warning', bg: 'bg-[var(--warning)]', text: 'text-[var(--warning-text)]' },
    { label: 'Informativos', count: 5, icon: 'info', bg: 'bg-[var(--info)]', text: 'text-[var(--info-text)]' },
    { label: 'Autos OK', count: 18, icon: 'check_circle', bg: 'bg-[var(--success)]', text: 'text-[var(--success-text)]' },
  ];

  const errors = [
    { id: 'AC123AB', title: 'Precio Inconsistente', detail: 'Sheets: $25000 vs Local: $28000', severity: 'warning', repairable: true },
    { id: 'BB456CD', title: 'KM Formato Inválido', detail: 'Valor encontrado: "45.000 km" (texto, no número)', severity: 'warning', repairable: false },
    { id: 'AE191MX', title: 'Miniatura Faltante', detail: 'No se detectó imagen de portada en carpeta', severity: 'info', repairable: false },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {statusItems.map(item => (
          <div key={item.label} className={`p-4 rounded-xl border border-[var(--border)] shadow-sm flex items-center gap-4 ${
            item.status === 'OK' ? 'bg-[var(--success)]' : 'bg-[var(--error)]'
          }`}>
            <span className={`material-symbols-outlined font-black ${
              item.status === 'OK' ? 'text-green-600' : 'text-red-600'
            }`}>
              {item.status === 'OK' ? 'check_circle' : 'cancel'}
            </span>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-black uppercase tracking-wider text-[var(--text-main)]">{item.label}</h4>
              <p className="text-[10px] font-bold text-[var(--text-secondary)] truncate">{item.count} • {item.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[var(--border)] rounded-xl p-6 shadow-sm">
        <h3 className="text-sm font-black uppercase tracking-[0.1em] text-[var(--text-secondary)] mb-6">Resumen de Auditoría</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {summary.map(s => (
            <div key={s.label} className={`${s.bg} p-5 rounded-xl border border-black/5 flex items-center gap-4`}>
              <span className={`material-symbols-outlined text-2xl ${s.text}`}>{s.icon}</span>
              <div>
                <p className={`text-2xl font-black ${s.text}`}>{s.count}</p>
                <p className={`text-[10px] font-black uppercase tracking-wider opacity-70 ${s.text}`}>{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-[var(--border)] rounded-xl shadow-sm">
        <div className="px-6 py-4 border-b border-[var(--border)] flex justify-between items-center">
          <h3 className="text-sm font-black uppercase tracking-[0.1em] text-[var(--text-secondary)]">Errores Detectados</h3>
          <span className="text-[10px] font-bold text-[var(--text-muted)]">Último escaneo: hace 2 minutos</span>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {errors.map(err => (
            <div key={err.id} className="p-5 flex items-start gap-4 hover:bg-[var(--surface-variant)] transition-colors group">
              <span className={`material-symbols-outlined mt-1 ${
                err.severity === 'error' ? 'text-red-500' : err.severity === 'warning' ? 'text-orange-500' : 'text-blue-500'
              }`}>
                {err.severity === 'error' ? 'error' : err.severity === 'warning' ? 'warning' : 'info'}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h5 className="text-sm font-black text-[var(--text-main)]">{err.title}</h5>
                  <span className="bg-[var(--divider)] px-2 py-0.5 rounded text-[10px] font-bold text-[var(--text-secondary)]">{err.id}</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{err.detail}</p>
              </div>
              {err.repairable && (
                <button className="px-4 py-1.5 border border-green-600 text-green-600 rounded-lg text-xs font-bold hover:bg-green-600 hover:text-white transition-all">
                  Reparar
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between bg-white border border-[var(--border)] p-4 rounded-xl shadow-sm">
        <div className="flex gap-3">
          <button className="px-6 py-2 bg-[var(--primary)] text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20">
            <span className="material-symbols-outlined text-sm">sync</span> Ejecutar Auditoría
          </button>
          <button className="px-6 py-2 border border-[var(--border)] text-[var(--text-main)] rounded-lg text-xs font-bold">Sincronizar Todo</button>
          <button className="px-6 py-2 border border-[var(--border)] text-[var(--text-main)] rounded-lg text-xs font-bold">Exportar Reporte</button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-[var(--text-secondary)]">Auditoría automática</span>
          <div className="w-10 h-6 bg-[var(--primary)] rounded-full relative">
            <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
          </div>
          <select className="bg-transparent text-xs font-bold focus:outline-none">
            <option>cada 60s</option>
            <option>cada 5m</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default AuditView;
