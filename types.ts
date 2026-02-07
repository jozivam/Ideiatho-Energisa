
export enum ReportStatus {
  ANALYZING = 'Estamos analisando',
  IN_PROGRESS = 'Técnico indo até lá',
  SOLVED = 'Tudo resolvido!'
}

export type RiskLevel = 'BAIXO' | 'MÉDIO' | 'ALTO' | 'CRÍTICO';

export interface Report {
  id: string;
  type: string;
  date: string;
  address: string;
  status: ReportStatus;
  level: RiskLevel;
  lat: number;
  lng: number;
  votes: number;
  confirmedByIA: boolean;
  imageUrl?: string;
  transcription?: string;
}

export interface RiskOption {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  description: string; // Para leitura de tela (Alt text detalhado)
}
