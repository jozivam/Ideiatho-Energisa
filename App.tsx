
import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ReportRisk from './pages/ReportRisk';
import MyReports from './pages/MyReports';
import SafetyTips from './pages/SafetyTips';
import Dashboard from './pages/Dashboard';
import { ReportProvider } from './ReportContext';

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 px-6 py-5" role="banner">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 focus-ring group" aria-label="Energisa Home">
          <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-white !text-2xl font-black">bolt</span>
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900 hidden sm:block uppercase italic">Energisa</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-10" role="navigation">
          <Link to="/" className={`text-xs font-black uppercase tracking-widest transition-all ${location.pathname === '/' ? 'text-primary' : 'text-slate-400 hover:text-slate-900'}`}>Início</Link>
          <Link to="/meus-relatos" className={`text-xs font-black uppercase tracking-widest transition-all ${location.pathname === '/meus-relatos' ? 'text-primary' : 'text-slate-400 hover:text-slate-900'}`}>Comunidade</Link>
          <Link to="/dicas" className={`text-xs font-black uppercase tracking-widest transition-all ${location.pathname === '/dicas' ? 'text-primary' : 'text-slate-400 hover:text-slate-900'}`}>Segurança</Link>
          <Link to="/dashboard" className={`text-xs font-black uppercase tracking-widest transition-all ${location.pathname === '/dashboard' ? 'text-primary' : 'text-slate-400 hover:text-slate-900'}`}>Insights</Link>
        </nav>

        <div className="flex items-center gap-5">
          <button className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-primary transition-colors focus-ring" aria-label="Acessibilidade: Ativar Guia de Voz">
            <span className="material-symbols-outlined !text-2xl">settings_accessibility</span>
          </button>
          <div className="h-10 w-10 rounded-full border-2 border-slate-50 p-0.5 overflow-hidden shadow-sm">
            <img src="https://picsum.photos/seed/user/80/80" alt="Perfil do usuário" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-16" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 items-center gap-12">
        <div className="flex items-center gap-3 opacity-30 grayscale">
           <div className="bg-slate-900 p-2 rounded-lg"><span className="material-symbols-outlined text-white !text-xl">bolt</span></div>
           <span className="font-black tracking-widest uppercase text-[10px]">Energisa Safety Portal</span>
        </div>
        <div className="flex justify-center gap-10">
          <a href="#" className="text-[10px] font-black text-slate-400 hover:text-primary transition-colors uppercase tracking-widest">Termos</a>
          <a href="#" className="text-[10px] font-black text-slate-400 hover:text-primary transition-colors uppercase tracking-widest">Privacidade</a>
          <a href="#" className="text-[10px] font-black text-slate-400 hover:text-primary transition-colors uppercase tracking-widest">Suporte</a>
        </div>
        <p className="text-[10px] text-slate-300 font-bold md:text-right uppercase tracking-widest leading-relaxed">© 2024 Energisa S.A.<br/>Design de Classe Executiva</p>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <ReportProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col selection:bg-primary selection:text-white">
          <Navbar />
          <main className="flex-grow flex flex-col" id="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/reportar" element={<ReportRisk />} />
              <Route path="/meus-relatos" element={<MyReports />} />
              <Route path="/dicas" element={<SafetyTips />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </ReportProvider>
  );
};

export default App;
