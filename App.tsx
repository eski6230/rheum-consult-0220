
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ClinicalForm from './components/ClinicalForm';
import DiagnosisPanel from './components/DiagnosisPanel';
import ConsultNote from './components/ConsultNote';
import { ClinicalFeatures, ConsultResponse } from './types';
import { generateRheumAssessment } from './services/geminiService';
import { ArrowLeft, Loader2, AlertTriangle, Key } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ConsultResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem('darkMode');
      if (savedMode) return savedMode === 'true';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  const handleFormSubmit = async (data: ClinicalFeatures) => {
    setLoading(true);
    setError(null);
    try {
      const response = await generateRheumAssessment(data);
      setResult(response);
    } catch (err: any) {
      setError(err.message || "An error occurred during analysis.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 pb-20">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg flex items-start gap-3">
            <AlertTriangle size={20} className="shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-bold">분석 중 오류 발생</p>
              <p className="font-mono text-xs mt-1 bg-white/50 dark:bg-black/20 p-2 rounded">{error}</p>
              <p className="mt-2 text-[11px] opacity-80">Vercel 환경 변수(API_KEY) 설정이 올바른지 확인하고, 설정을 바꿨다면 'Redeploy'를 진행해주세요.</p>
            </div>
          </div>
        )}

        {!result ? (
          <div className="max-w-3xl mx-auto">
             <div className="mb-8 text-center">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">RheumConsult AI</h2>
              <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
                Clinical Decision Support Tool for IM Residents & Rheum Fellows
              </p>
              
              <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg text-sm text-amber-800 dark:text-amber-200 flex items-start gap-2 justify-center max-w-2xl mx-auto text-left md:text-center">
                 <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                 <span><strong>Disclaimer:</strong> 본 도구는 교육용입니다. 모든 임상적 결정은 전문의의 확인을 거쳐야 합니다.</span>
              </div>
            </div>
            <ClinicalForm onSubmit={handleFormSubmit} isLoading={loading} />
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in duration-500">
            <button
              onClick={handleReset}
              className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-4"
            >
              <ArrowLeft size={16} className="mr-1" /> 입력 화면으로 돌아가기
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-6">
                <DiagnosisPanel differentials={result.differentials} />
              </div>
              <div className="lg:col-span-7">
                <div className="sticky top-20">
                   <ConsultNote note={result.consultNote} plan={result.suggestedPlan} />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {loading && (
        <div className="fixed inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <Loader2 className="animate-spin text-blue-600 dark:text-blue-400 mb-4" size={48} />
          <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">AI Specialist Analyzing...</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 italic">임상 데이터를 기반으로 전문 답변을 생성하고 있습니다.</p>
        </div>
      )}
    </div>
  );
};

export default App;
