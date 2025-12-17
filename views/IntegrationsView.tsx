
import React from 'react';
import { INITIAL_VEHICLES } from '../constants';

const IntegrationsView: React.FC = () => {
  const summary = [
    { label: 'Complete', count: 5, icon: 'check_circle', color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Partial', count: 3, icon: 'warning', color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Missing', count: 2, icon: 'cancel', color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Total', count: 10, icon: 'bar_chart', color: 'text-[var(--text-secondary)]', bg: 'bg-gray-50' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {summary.map(s => (
          <div key={s.label} className={`${s.bg} p-6 rounded-xl border border-black/5 shadow-sm`}>
            <div className="flex justify-between items-center mb-2">
              <span className={`material-symbols-outlined text-3xl ${s.color}`}>{s.icon}</span>
              <span className={`text-2xl font-black ${s.color}`}>{s.count}</span>
            </div>
            <p className={`text-[10px] font-black uppercase tracking-widest opacity-70 ${s.color}`}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[var(--border)] rounded-xl shadow-sm">
        <div className="px-6 py-4 border-b border-[var(--border)] flex justify-between items-center">
          <h3 className="text-sm font-black uppercase tracking-[0.1em] text-[var(--text-secondary)]">Pipeline de Integración</h3>
          <div className="flex gap-2">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--text-secondary)] mr-4">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> 📹 Video
              <span className="w-2 h-2 rounded-full bg-blue-500 ml-2"></span> 🔗 Link MD
              <span className="w-2 h-2 rounded-full bg-orange-500 ml-2"></span> 🌐 Wix
            </div>
          </div>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {INITIAL_VEHICLES.map(v => (
            <div key={v.id} className="p-5 flex items-center gap-6 hover:bg-[var(--surface-variant)] transition-colors group">
              <div className="w-[100px] h-[60px] bg-gray-200 rounded border border-[var(--border)] flex items-center justify-center text-gray-400">
                <span className="material-symbols-outlined text-2xl">movie</span>
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-black text-[var(--text-main)] uppercase tracking-tight">{v.marca} {v.modelo}</h5>
                <p className="text-[11px] font-bold text-[var(--text-secondary)] mt-0.5">AE191MX • {v.año}</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-black uppercase text-[var(--text-muted)]">Video</span>
                    <span className={`material-symbols-outlined text-lg ${v.km > 80000 ? 'text-green-500' : 'text-red-500'}`}>
                      {v.km > 80000 ? 'check_circle' : 'cancel'}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-black uppercase text-[var(--text-muted)]">Link</span>
                    <span className={`material-symbols-outlined text-lg ${v.km > 50000 ? 'text-green-500' : 'text-red-500'}`}>
                      {v.km > 50000 ? 'check_circle' : 'cancel'}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-black uppercase text-[var(--text-muted)]">Wix</span>
                    <span className={`material-symbols-outlined text-lg ${v.km > 20000 ? 'text-orange-500' : 'text-red-500'}`}>
                      {v.km > 20000 ? 'report' : 'cancel'}
                    </span>
                  </div>
                </div>
                <div className="w-[120px] flex justify-end">
                  <button className="px-4 py-1.5 bg-[var(--primary)] text-white rounded-lg text-[11px] font-bold hover:bg-[var(--primary-hover)] transition-all">
                    {v.km > 80000 ? 'Sync to Wix' : 'Upload Video'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntegrationsView;
