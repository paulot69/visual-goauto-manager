
import React from 'react';

const ConfigView: React.FC = () => {
  const services = [
    { title: 'Servidor LAN (GoAuto)', desc: 'Punto de acceso para dispositivos móviles', detail: 'IP: 192.168.1.45:8550', status: 'OK' },
    { title: 'Motor de Automatización (n8n)', desc: 'Gestión de flujos de trabajo y webhooks', detail: 'Puerto: 5678', status: 'OK', action: 'Abrir n8n' },
    { title: 'Google Workspace API', desc: 'Conexión con Sheets, Drive y Calendar', detail: 'Creds: goauto_credentials.json', status: 'OK' },
    { title: 'Servidor Web Legacy', desc: 'Servidor de respaldo (gam_server)', detail: 'Puerto: 80', status: 'Error' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="space-y-4">
        {services.map(s => (
          <div key={s.title} className="bg-white p-5 rounded-xl border border-[var(--border)] shadow-sm flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${s.status === 'OK' ? 'bg-[var(--success-bg)] text-[var(--success-text)]' : 'bg-[var(--error-bg)] text-[var(--error-text)]'}`}>
                <span className="material-symbols-outlined">{s.status === 'OK' ? 'check_circle' : 'error'}</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-[var(--text-main)]">{s.title}</h4>
                <p className="text-[11px] text-[var(--text-secondary)]">{s.desc} • <span className="font-bold">{s.detail}</span></p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {s.action && (
                <button className="px-4 py-1.5 border border-[var(--primary)] text-[var(--primary)] rounded-lg text-[11px] font-bold hover:bg-[var(--primary)] hover:text-white transition-all">
                  {s.action}
                </button>
              )}
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                s.status === 'OK' ? 'bg-[var(--success-bg)] text-[var(--success-text)]' : 'bg-[var(--error-bg)] text-[var(--error-text)]'
              }`}>
                {s.status === 'OK' ? 'CONECTADO' : 'DESCONECTADO'}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-6 border-t border-[var(--divider)]">
        <button className="flex items-center gap-2 px-6 py-2 bg-[var(--primary)] text-white rounded-lg text-xs font-bold">
          <span className="material-symbols-outlined text-sm">sync</span>
          Actualizar Ahora
        </button>
        <p className="text-[10px] text-[var(--text-muted)] font-medium uppercase tracking-widest">Última actualización: 12:45:02</p>
      </div>
    </div>
  );
};

export default ConfigView;
