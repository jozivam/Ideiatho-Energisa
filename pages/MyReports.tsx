
import React from 'react';
import { ReportStatus, RiskLevel } from '../types';
import { useReports } from '../ReportContext';

const LevelBadge: React.FC<{ level: RiskLevel }> = ({ level }) => {
  const styles = {
    'BAIXO': 'bg-slate-100 text-slate-600',
    'MÉDIO': 'bg-yellow-50 text-yellow-700 border border-yellow-100',
    'ALTO': 'bg-accent-orange/10 text-accent-orange border border-accent-orange/20',
    'CRÍTICO': 'bg-red-500 text-white shadow-lg shadow-red-500/20'
  };

  return (
    <span className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${styles[level]}`}>
      {level}
    </span>
  );
};

const MyReports: React.FC = () => {
  const { reports, voteReport } = useReports();

  return (
    <main className="max-w-6xl mx-auto px-6 py-16 w-full flex-1">
      <div className="mb-16">
        <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-3">Mural de <span className="text-primary">Monitoramento</span></h1>
        <p className="text-slate-500 font-medium text-lg">Histórico de intervenções e alertas da comunidade.</p>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {reports.length === 0 ? (
          <div className="py-32 text-center border-2 border-dashed border-slate-100 rounded-3xl">
             <span className="material-symbols-outlined !text-5xl text-slate-200 mb-4">analytics</span>
             <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Nenhum registro encontrado</p>
          </div>
        ) : (
          reports.map((report) => (
            <div key={report.id} className="executive-card flex flex-col md:flex-row overflow-hidden group">
              <div className="flex-1 p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <LevelBadge level={report.level} />
                    {report.confirmedByIA && (
                      <span className="text-primary font-bold text-[10px] uppercase tracking-widest flex items-center gap-1.5 bg-primary/5 px-3 py-1 rounded-md border border-primary/10">
                        <span className="material-symbols-outlined !text-sm">verified</span> IA VALIDATED
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">{report.type}</h3>
                  <div className="flex flex-col gap-3 mb-10 text-slate-500">
                    <div className="flex items-center gap-3 text-sm font-medium">
                      <span className="material-symbols-outlined !text-lg text-slate-400">location_on</span>
                      {report.address}
                    </div>
                    <div className="flex items-center gap-3 text-sm font-medium">
                      <span className="material-symbols-outlined !text-lg text-slate-400">schedule</span>
                      {report.date}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 border-t border-slate-50 pt-8">
                  <button 
                    onClick={() => voteReport(report.id)}
                    className="flex items-center gap-3 bg-slate-900 text-white px-6 py-3 rounded-xl hover:bg-primary transition-all active:scale-95"
                    aria-label="Validar este risco como verídico"
                  >
                    <span className="material-symbols-outlined !text-xl">thumb_up</span>
                    <span className="text-xs font-bold uppercase tracking-widest">{report.votes} Validações</span>
                  </button>

                  <div className="px-5 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Status: <span className="text-slate-900 ml-1">{report.status}</span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-80 h-72 md:h-auto bg-slate-100 overflow-hidden">
                 <img 
                    src={report.imageUrl || "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=400"} 
                    className="w-full h-full object-cover grayscale-0 group-hover:scale-105 transition-transform duration-700" 
                    alt={`Foto de: ${report.type}`}
                 />
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-20 bg-primary text-white p-16 rounded-3xl shadow-2xl relative overflow-hidden group">
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-3xl font-black mb-4 tracking-tight">Colaboração de Dados</h3>
          <p className="text-lg opacity-90 font-medium leading-relaxed">
            Seu reporte alimenta nosso modelo preditivo, permitindo que a Energisa resolva falhas antes mesmo de causarem interrupções.
          </p>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 scale-150 rotate-12 transition-transform group-hover:scale-110">
          <span className="material-symbols-outlined !text-[12rem]">hub</span>
        </div>
      </div>
    </main>
  );
};

export default MyReports;
