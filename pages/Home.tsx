
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col flex-1 bg-white">
      {/* Botão de Urgência Flutuante para Acessibilidade Imediata */}
      <div className="fixed bottom-8 right-8 z-[60] md:bottom-12 md:right-12">
        <button 
          className="group flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-full shadow-[0_20px_50px_rgba(220,38,38,0.4)] transition-all active:scale-95 focus:outline-none focus:ring-4 focus:ring-red-300"
          aria-label="Emergência: Ligar para Energisa Agora"
          onClick={() => window.location.href = 'tel:0800701010'}
        >
          <span className="material-symbols-outlined !text-2xl animate-pulse">emergency</span>
          <span className="font-black text-sm uppercase tracking-widest pr-2">Urgência 24h</span>
        </button>
      </div>

      {/* Hero Section - Executive Dark Mode */}
      <section className="bg-slate-950 text-white px-6 py-20 md:py-32 relative overflow-hidden flex items-center min-h-[70vh]">
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 leading-[0.95]">
              Tecnologia a serviço <br/>
              da sua <span className="text-primary italic">segurança.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 font-medium mb-12 leading-relaxed max-w-xl">
              Utilize nossa inteligência artificial para identificar riscos na rede elétrica e proteger sua comunidade em tempo real.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Link 
                to="/reportar" 
                className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-xl font-black text-sm transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 uppercase tracking-widest border-b-4 border-black/20 active:translate-y-1 active:border-b-0"
              >
                <span className="material-symbols-outlined !text-2xl">add_a_photo</span>
                Reportar Risco Agora
              </Link>
              <Link 
                to="/dicas" 
                className="bg-slate-900 hover:bg-slate-800 text-white px-10 py-5 rounded-xl font-black text-sm transition-all flex items-center justify-center gap-3 uppercase tracking-widest border border-slate-800"
              >
                <span className="material-symbols-outlined !text-2xl">info</span>
                Guias de Segurança
              </Link>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-1/2 -right-20 w-1/2 h-full bg-primary/5 blur-[120px] rounded-full transform -translate-y-1/2"></div>
      </section>

      {/* Feature Grid - Clean Design */}
      <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 pb-20 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="executive-card p-12 bg-white flex flex-col items-start gap-8 group">
            <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center border border-primary/10 transition-all group-hover:bg-primary group-hover:text-white">
              <span className="material-symbols-outlined !text-3xl">groups</span>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Comunidade Ativa</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Visualize relatos de vizinhos e colabore para uma rede elétrica mais estável e segura.</p>
            </div>
            <Link to="/meus-relatos" className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2 hover:gap-4 transition-all">
              Acessar Mural <span className="material-symbols-outlined !text-lg">arrow_right_alt</span>
            </Link>
          </div>

          <div className="executive-card p-12 bg-white flex flex-col items-start gap-8 group">
            <div className="w-14 h-14 bg-orange-50 text-accent-orange rounded-2xl flex items-center justify-center border border-orange-100 transition-all group-hover:bg-accent-orange group-hover:text-white">
              <span className="material-symbols-outlined !text-3xl">monitoring</span>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Insights em Tempo Real</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Painel técnico com mapas de calor e priorização de atendimento baseada em análise de IA.</p>
            </div>
            <Link to="/dashboard" className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-accent-orange flex items-center gap-2 hover:gap-4 transition-all">
              Ver Painel <span className="material-symbols-outlined !text-lg">arrow_right_alt</span>
            </Link>
          </div>

          <div className="executive-card p-12 bg-white flex flex-col items-start gap-8 group">
            <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center border border-slate-200 transition-all group-hover:bg-slate-900 group-hover:text-white">
              <span className="material-symbols-outlined !text-3xl">settings_accessibility</span>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Acessibilidade Total</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Suporte nativo para comandos de voz, audiodescrição e alto contraste para todos os perfis.</p>
            </div>
            <button className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-900 flex items-center gap-2 hover:gap-4 transition-all">
              Configurar <span className="material-symbols-outlined !text-lg">arrow_right_alt</span>
            </button>
          </div>

        </div>
      </section>

      {/* Bottom Emergency Strip - Subtle but functional */}
      <div className="bg-slate-50 py-12 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Suporte Técnico</span>
            <div className="h-4 w-[1px] bg-slate-200 hidden sm:block"></div>
            <p className="text-slate-900 font-bold text-xl">0800 70 10 10</p>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-sm font-bold text-slate-400">Atendimento oficial via</span>
             <a href="https://wa.me/energisa" className="bg-emerald-50 text-emerald-600 px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all">WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
