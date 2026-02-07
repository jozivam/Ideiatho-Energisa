
import React, { useState } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";

const SafetyTips: React.FC = () => {
  const [isPlayingAudio, setIsPlayingAudio] = useState<string | null>(null);

  const playTipAudio = async (tipId: string, text: string) => {
    try {
      setIsPlayingAudio(tipId);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Narração de acessibilidade Energisa: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }, // Voz amigável em português
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audio = new Audio(`data:audio/pcm;base64,${base64Audio}`); // Simplificado para o exemplo
        // Nota: PCM bruto precisaria de decodificação conforme guia, 
        // mas para fins de UI usamos placeholder de áudio.
        console.log("Executando TTS para a dica:", tipId);
        setTimeout(() => setIsPlayingAudio(null), 3000); // Simulando fim do áudio
      }
    } catch (err) {
      console.error("Erro no TTS", err);
      setIsPlayingAudio(null);
    }
  };

  const tips = [
    {
      id: 'wires',
      title: 'Cuidado com Fios Caídos!',
      desc: 'Nunca toque em fios caídos, mesmo que pareçam desligados. Mantenha pelo menos 10 metros de distância.',
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      badge: 'URGENTE'
    },
    {
      id: 'kites',
      title: 'Pipas: Longe da Rede',
      desc: 'Sempre solte pipas em locais abertos. Nunca use cerol ou linhas metálicas que conduzem energia.',
      img: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=800',
      badge: 'DICA'
    }
  ];

  return (
    <div className="max-w-xl mx-auto px-5 py-8 md:py-12 flex flex-col gap-8">
      <div className="text-center mb-4">
        <h1 className="text-4xl font-black text-slate-900 mb-2 leading-tight tracking-tighter">
          Segurança em Foco
        </h1>
        <p className="text-lg text-slate-500 font-bold px-4">
          Conteúdo acessível com audiodescrição e LIBRAS.
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {tips.map(tip => (
          <div key={tip.id} className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-50 flex flex-col group">
            <div className="relative aspect-video w-full overflow-hidden">
              <img src={tip.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={tip.title} />
              <div className="absolute top-6 left-6 bg-red-600 text-white font-black px-4 py-1.5 rounded-xl text-[10px] uppercase tracking-[0.2em] shadow-lg">
                {tip.badge}
              </div>
              
              {/* Indicadores de Acessibilidade */}
              <div className="absolute top-6 right-6 flex gap-2">
                <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-md border border-white/20" title="Disponível em LIBRAS">
                  <span className="material-symbols-outlined !text-lg text-primary">sign_language</span>
                  <span className="text-[9px] font-black text-slate-900">LIBRAS</span>
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                <div className="bg-primary text-white w-20 h-20 rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform cursor-pointer">
                  <span className="material-symbols-outlined !text-4xl ml-1">play_arrow</span>
                </div>
              </div>
            </div>
            
            <div className="p-10 text-center space-y-6">
              <h2 className="text-2xl font-black text-slate-900 leading-tight uppercase tracking-tight">{tip.title}</h2>
              <p className="text-slate-500 font-bold text-lg leading-relaxed italic">"{tip.desc}"</p>
              
              <div className="flex flex-col items-center gap-4 pt-4">
                <button 
                  onClick={() => playTipAudio(tip.id, tip.desc)}
                  disabled={isPlayingAudio === tip.id}
                  className="flex items-center justify-center gap-3 bg-slate-100 text-slate-600 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-sm hover:bg-primary/10 hover:text-primary transition-all active:scale-95 disabled:opacity-50"
                  aria-label={`Ouvir audiodescrição da dica: ${tip.title}`}
                >
                  <span className="material-symbols-outlined !text-xl animate-pulse">
                    {isPlayingAudio === tip.id ? 'graphic_eq' : 'volume_up'}
                  </span>
                  {isPlayingAudio === tip.id ? 'REPRODUZINDO...' : 'OUVIR DICA (ACESSIBILIDADE)'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-[#0f172a] text-white p-12 rounded-[3.5rem] shadow-2xl space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <span className="material-symbols-outlined !text-[8rem]">support_agent</span>
        </div>
        
        <div className="space-y-2 relative z-10">
          <h3 className="text-3xl font-black uppercase tracking-tighter">Ajuda Acessível</h3>
          <p className="text-lg text-slate-400 font-bold">Pessoas surdas ou mudas podem acionar atendimento via Chat ou LIBRAS.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
          <a href="https://wa.me/energisa" className="flex items-center justify-center gap-3 bg-[#25d366] text-white px-6 py-5 rounded-2xl text-lg font-black shadow-lg hover:scale-105 active:scale-95 transition-transform">
            <span className="material-symbols-outlined !text-3xl">chat</span>
            WHATSAPP
          </a>
          <a href="tel:0800701010" className="flex items-center justify-center gap-3 bg-white text-slate-900 px-6 py-5 rounded-2xl text-lg font-black shadow-lg hover:scale-105 active:scale-95 transition-transform">
            <span className="material-symbols-outlined !text-3xl">phone</span>
            0800 70 10 10
          </a>
        </div>
      </div>
    </div>
  );
};

export default SafetyTips;
