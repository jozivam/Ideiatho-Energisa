
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Report, ReportStatus, RiskLevel } from './types';

interface ReportContextType {
  reports: Report[];
  addReport: (reportData: Omit<Report, 'id' | 'status' | 'votes'>) => void;
  voteReport: (id: string) => void;
}

const ReportContext = createContext<ReportContextType | undefined>(undefined);

export const ReportProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('energisa_reports_v2');
    if (saved) {
      setReports(JSON.parse(saved));
    } else {
      // Começamos com a lista vazia para que o usuário veja apenas os seus relatos
      setReports([]);
      localStorage.setItem('energisa_reports_v2', JSON.stringify([]));
    }
  }, []);

  const addReport = (newReportData: Omit<Report, 'id' | 'status' | 'votes'>) => {
    const newReport: Report = {
      ...newReportData,
      id: Math.random().toString(36).substr(2, 9),
      status: ReportStatus.ANALYZING,
      votes: 0,
    };
    const updated = [newReport, ...reports];
    setReports(updated);
    localStorage.setItem('energisa_reports_v2', JSON.stringify(updated));
  };

  const voteReport = (id: string) => {
    const updated = reports.map(r => r.id === id ? { ...r, votes: r.votes + 1 } : r);
    setReports(updated);
    localStorage.setItem('energisa_reports_v2', JSON.stringify(updated));
  };

  return (
    <ReportContext.Provider value={{ reports, addReport, voteReport }}>
      {children}
    </ReportContext.Provider>
  );
};

export const useReports = () => {
  const context = useContext(ReportContext);
  if (!context) throw new Error('useReports must be used within a ReportProvider');
  return context;
};
