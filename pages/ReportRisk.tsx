
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RiskOption, RiskLevel } from '../types';
import { useReports } from '../ReportContext';
import { GoogleGenAI, Type } from "@google/genai";

const RISK_OPTIONS: RiskOption[] = [
  { id: 'tree', title: 'Árvore na Rede', imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=400', description: 'Vegetação em contato com condutores.' },
  { id: 'wire', title: 'Cabo Partido', imageUrl: 'https://images.unsplash.com/photo-1558444479-c8a027920927?auto=format&fit=crop&q=80&w=400', description: 'Condutor elétrico rompido no solo.' },
  { id: 'pole', title: 'Poste Avariado', imageUrl: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=400', description: 'Estrutura de concreto com danos visíveis.' },
  { id: 'accident', title: 'Falha Elétrica', imageUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=400', description: 'Curto-circuito ou fogo em ativos.' },
];

interface AnalysisResult {
  level: RiskLevel;
  guidance: string;
}

const ReportRisk: React.FC = () => {
  const { addReport } = useReports();
  const navigate = useNavigate();
  
  const [selectedRisk, setSelectedRisk] = useState<string | null>(null);
  const [observation, setObservation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((p) => setLocation({ lat: p.coords.latitude, lng: p.coords.longitude }));
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCapturedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (base64Image: string): Promise<AnalysisResult | null> => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Como um engenheiro de segurança, classifique este risco em BAIXO, MÉDIO, ALTO ou CRÍTICO. Retorne JSON com level e guidance (técnico).`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{
          parts: [
            { text: prompt },
            { inlineData: { mimeType: 'image/jpeg', data: base64Image.split(',')[1] } }
          ],
        }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              level: { type: Type.STRING },
              guidance: { type: Type.STRING },
            },
            required: ["level", "guidance"],
          },
        },
      });

      return JSON.parse(response.text) as AnalysisResult;
    } catch (error) {
      return { level: 'ALTO', guidance: 'Inconsistência na análise. Por segurança, mantenha distância e aguarde técnico.' };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRisk) return;
    setIsSubmitting(true);
    
    if (capturedImage) {
      setIsAnalyzing(true);
      const result = await analyzeImage(capturedImage);
      if (result) {
        setAnalysisResult(result);
        setIsAnalyzing(false);
        return;
      }
    }
    finalize('ALTO');
  };

  const finalize = (level: RiskLevel) => {
    const risk = RISK_OPTIONS.find(o => o.id === selectedRisk);
    addReport({ 
      type: risk?.title || "Risco", 
      date: "Hoje", 
      address: `Coordenadas: ${location?.lat.toFixed(4)}, ${location?.lng.toFixed(4)}`,
      level: level,
      lat: location?.lat || 0,
      lng: location?.lng || 0,
      confirmedByIA: !!capturedImage,
      imageUrl: capturedImage || undefined,
    });
    setIsSubmitting(false);
    navigate('/meus-relatos');
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12 w-full flex-1 flex flex-col">
      {isAnalyzing ? (
        <div className="flex-1 flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
           <div className="w-64 h-80 executive-card relative overflow-hidden mb-10 border-primary">
              <img src={capturedImage!} className="w-full h-full object-cover grayscale" />
              <div className="scan-line"></div>
              <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                 <span className="material-symbols-outlined !text-4xl text-primary animate-pulse">biotech</span>
              </div>
           </div>
           <h2 className="text-2xl font-bold text-slate-900 mb-2 uppercase tracking-tighter">Processamento de Imagem</h2>
           <p className="text-slate-500 font-medium">Validando conformidade técnica via Gemini AI...</p>
        </div>
      ) : analysisResult ? (
        <div className="max-w-xl mx-auto w-full animate-in zoom-in-95 duration-500 text-center">
          <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-8">
            <span className="material-symbols-outlined !text-xs">verified</span> IA VALIDADO
          </div>
          <h1 className="text-6xl font-black text-slate-900 mb-6 uppercase tracking-tighter">Nível: {analysisResult.level}</h1>
          <div className="executive-card p-10 mb-10 text-left border-l-4 border-l-primary bg-slate-50">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Recomendação Técnica</h4>
            <p className="text-lg font-medium text-slate-800 leading-relaxed italic">"{analysisResult.guidance}"</p>
          </div>
          <button onClick={() => finalize(analysisResult.level)} className="w-full bg-primary hover:bg-primary-dark text-white py-6 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 transition-all">
            PROTOCOLAR RELATO
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-12">
          {!selectedRisk ? (
            <div className="animate-in slide-in-from-bottom-8 duration-700">
              <div className="mb-12">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Identificação de <span className="text-primary">Risco</span></h1>
                <p className="text-slate-500 font-medium">Selecione a categoria técnica para análise.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {RISK_OPTIONS.map((o) => (
                  <button key={o.id} type="button" onClick={() => setSelectedRisk(o.id)} className="executive-card p-4 flex items-center gap-6 group text-left focus-ring">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={o.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-none mb-2">{o.title}</h3>
                      <p className="text-xs text-slate-400 font-medium">{o.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in duration-500 space-y-10">
               <div className="flex items-center gap-4">
                  <button type="button" onClick={() => setSelectedRisk(null)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors focus-ring">
                    <span className="material-symbols-outlined">arrow_back</span>
                  </button>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Coleta de Evidências</h2>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="executive-card flex flex-col items-center justify-center h-64 cursor-pointer group focus-within:border-primary">
                    {capturedImage ? (
                      <img src={capturedImage} className="w-full h-full object-cover rounded-[1rem]" alt="Captura de evidência" />
                    ) : (
                      <div className="text-center p-8">
                        <div className="bg-slate-100 p-6 rounded-full mb-4 inline-block text-slate-400 group-hover:text-primary transition-colors">
                          <span className="material-symbols-outlined !text-4xl">photo_camera</span>
                        </div>
                        <span className="block font-bold text-xs uppercase text-slate-500 tracking-widest">Anexar Prova Visual</span>
                      </div>
                    )}
                    <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={handleFileChange} />
                  </label>

                  <div className="executive-card p-8 flex flex-col justify-center gap-4">
                    <div className="flex items-center gap-3 text-primary">
                      <span className="material-symbols-outlined">settings_accessibility</span>
                      <span className="text-xs font-bold uppercase tracking-widest">Acessibilidade</span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">Pessoas com baixa visão podem ditar o relato através do botão abaixo.</p>
                    <button type="button" className="bg-slate-100 hover:bg-slate-200 text-slate-900 px-6 py-4 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all focus-ring">
                      <span className="material-symbols-outlined !text-xl">mic</span>
                      Relatar por Voz
                    </button>
                  </div>
               </div>

               <div className="executive-card p-2">
                  <textarea 
                    value={observation}
                    onChange={(e) => setObservation(e.target.value)}
                    className="w-full p-8 text-lg font-medium rounded-[0.9rem] border-none bg-slate-50 focus:ring-0 outline-none min-h-[180px] placeholder:text-slate-300" 
                    placeholder="Descrição técnica adicional (Opcional)..."
                  ></textarea>
               </div>

               <button type="submit" disabled={isSubmitting || !location} className="w-full bg-slate-900 hover:bg-slate-950 text-white py-6 rounded-xl font-bold text-lg shadow-2xl transition-all disabled:opacity-50">
                 {isSubmitting ? "ENVIANDO..." : "VALIDAR E PROTOCOLAR"}
               </button>
            </div>
          )}
        </form>
      )}
    </main>
  );
};

export default ReportRisk;
