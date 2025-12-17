
import React from 'react';

const NewEntryView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white border border-[var(--border)] rounded-2xl shadow-sm overflow-hidden">
        <div className="p-8 space-y-8">
          {/* Dropzone */}
          <div className="bg-[#EFF6FF] border-2 border-dashed border-[var(--primary)] rounded-xl p-8 text-center cursor-pointer hover:bg-blue-100 transition-all group">
            <span className="material-symbols-outlined text-4xl text-[var(--primary)] group-hover:scale-110 transition-transform">cloud_upload</span>
            <p className="mt-2 text-sm font-bold text-[var(--primary)]">Hace clic para subir tu Cédula o Título</p>
            <p className="text-[11px] text-[var(--text-secondary)]">Formatos: PDF o Imagen (JPG/PNG)</p>
          </div>

          <div className="space-y-6">
            <section>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-4 flex items-center gap-2">
                <span className="w-4 h-px bg-[var(--divider)]"></span> Información Básica
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Marca', 'Modelo', 'Versión', 'Año', 'KM', 'Patente'].map(label => (
                  <div key={label} className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[var(--text-secondary)] uppercase">{label}</label>
                    <input type="text" className="w-full h-11 px-4 bg-[var(--surface-alt)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--primary)] focus:bg-white transition-all" />
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-4 flex items-center gap-2">
                <span className="w-4 h-px bg-[var(--divider)]"></span> Detalles Técnicos
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Transmisión', 'Combustible', 'Carrocería'].map(label => (
                  <div key={label} className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[var(--text-secondary)] uppercase">{label}</label>
                    <select className="w-full h-11 px-4 bg-[var(--surface-alt)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--primary)] focus:bg-white transition-all appearance-none">
                      <option>Seleccionar...</option>
                    </select>
                  </div>
                ))}
              </div>
            </section>

            <section className="p-5 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[var(--primary)]">auto_awesome</span>
                <div>
                  <h4 className="text-sm font-bold">✨ AI Features</h4>
                  <p className="text-[11px] text-[var(--text-secondary)]">Próximamente - Generación de textos automática</p>
                </div>
              </div>
              <div className="w-10 h-6 bg-gray-300 rounded-full relative cursor-not-allowed">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
              </div>
            </section>
          </div>

          <div className="pt-6 border-t border-[var(--divider)] flex justify-end">
            <button className="h-12 px-8 bg-[var(--primary)] text-white rounded-full font-bold text-sm shadow-lg shadow-[rgba(19,127,236,0.3)] hover:bg-[var(--primary-hover)] transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">check</span>
              Guardar y Publicar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewEntryView;
