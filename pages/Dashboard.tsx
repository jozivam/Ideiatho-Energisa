
import React, { useEffect, useRef, useState } from 'react';
import { useReports } from '../ReportContext';

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

const Dashboard: React.FC = () => {
  const { reports } = useReports();
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const metrics = {
    total: reports.length,
    critical: reports.filter(r => r.level === 'CRÍTICO').length,
    active: reports.filter(r => r.status !== 'Tudo resolvido!').length,
    verified: reports.filter(r => r.votes > 10).length
  };

  useEffect(() => {
    // Carrega o script do Google Maps se ainda não estiver carregado
    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.API_KEY}&libraries=visualization`;
      script.async = true;
      script.defer = true;
      script.onload = () => setMapLoaded(true);
      document.head.appendChild(script);
    } else {
      setMapLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (mapLoaded && mapRef.current && window.google) {
      const center = reports.length > 0 
        ? { lat: reports[0].lat, lng: reports[0].lng } 
        : { lat: -23.5505, lng: -46.6333 }; // Default: SP

      const map = new window.google.maps.Map(mapRef.current, {
        center,
        zoom: 12,
        styles: [
          { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
          { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
          { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
          { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
          // Estilo dark mode completo conforme o dashboard original
        ],
        disableDefaultUI: true,
      });

      // Adiciona marcadores para cada relato
      reports.forEach(report => {
        new window.google.maps.Marker({
          position: { lat: report.lat, lng: report.lng },
          map,
          title: report.type,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            fillColor: report.level === 'CRÍTICO' ? '#ef4444' : '#0097d8',
            fillOpacity: 0.8,
            strokeWeight: 2,
            strokeColor: '#fff',
            scale: 10,
          }
        });
      });

      // Simulação de Heatmap se houver dados
      if (reports.length > 0) {
        const heatmapData = reports.map(r => new window.google.maps.LatLng(r.lat, r.lng));
        const heatmap = new window.google.maps.visualization.HeatmapLayer({
          data: heatmapData,
          map,
          radius: 40,
        });
      }
    }
  }, [mapLoaded, reports]);

  return (
    <div className="bg-[#0b1121] min-h-screen text-white p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl font-black tracking-tighter uppercase mb-2">Painel de Controle</h1>
            <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Centro de Gestão de Crises Energisa</p>
          </div>
          <div className="bg-[#0097d820] text-primary px-8 py-4 rounded-[1.5rem] border border-primary/30 flex items-center gap-4">
            <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
            </span>
            <span className="font-black text-sm uppercase tracking-widest">Live Monitor</span>
          </div>
        </header>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {[
            { label: 'Total de Ocorrências', val: metrics.total, color: 'text-primary' },
            { label: 'Alertas Críticos', val: metrics.critical, color: 'text-red-500' },
            { label: 'Em Atendimento', val: metrics.active, color: 'text-secondary' },
            { label: 'Validados pela Comunidade', val: metrics.verified, color: 'text-emerald-500' }
          ].map((kpi, i) => (
            <div key={i} className="bg-[#1a2333] border border-slate-800 p-10 rounded-[2.5rem] shadow-2xl">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-4">{kpi.label}</span>
              <span className={`text-6xl font-black ${kpi.color}`}>{kpi.val}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Mapa Real de Calor */}
          <div className="lg:col-span-2 bg-[#1a2333] border border-slate-800 rounded-[3.5rem] p-12 min-h-[600px] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black uppercase tracking-tight">Mapa de Calor Preditivo</h3>
              <div className="bg-slate-900/50 px-6 py-2 rounded-xl border border-slate-800">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dados Reais do Usuário</span>
              </div>
            </div>
            
            <div className="flex-1 rounded-[2.5rem] overflow-hidden relative bg-slate-900">
              <div ref={mapRef} className="w-full h-full"></div>
              
              {!mapLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm">
                  <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-6"></div>
                  <p className="font-black uppercase tracking-widest text-xs">Carregando Mapa Energisa...</p>
                </div>
              )}
            </div>
            
            <p className="text-slate-500 font-bold italic mt-8 text-center text-sm leading-relaxed">
              * O mapa acima é gerado em tempo real com base nos locais reportados. Clusterização e calor indicam as zonas de maior risco.
            </p>
          </div>

          {/* Lista de Prioridades */}
          <div className="bg-[#1a2333] border border-slate-800 rounded-[3.5rem] p-10 shadow-2xl">
            <h3 className="text-2xl font-black mb-10 uppercase tracking-tight">Fila de Prioridade</h3>
            <div className="space-y-6">
              {reports.length === 0 ? (
                <div className="text-center py-20">
                  <span className="material-symbols-outlined !text-6xl text-slate-700 mb-4">location_off</span>
                  <p className="text-slate-600 font-black uppercase text-xs tracking-widest">Sem riscos registrados</p>
                </div>
              ) : (
                reports.sort((a,b) => b.votes - a.votes).slice(0, 6).map(report => (
                  <div key={report.id} className="bg-[#0b1121]/50 p-6 rounded-[1.75rem] border border-slate-800 flex items-center gap-6 group hover:border-primary transition-all">
                    <div className={`w-4 h-4 rounded-full flex-shrink-0 ${report.level === 'CRÍTICO' ? 'bg-red-500 shadow-[0_0_15px_#ef4444]' : 'bg-primary'}`}></div>
                    <div className="flex-1 overflow-hidden">
                      <p className="font-black text-lg uppercase leading-none truncate mb-2">{report.type}</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider truncate">{report.address}</p>
                    </div>
                    <div className="text-right">
                      <span className="block text-xl font-black text-emerald-500 leading-none">{report.votes}</span>
                      <span className="text-[8px] text-slate-600 uppercase font-black tracking-widest">Votos</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
