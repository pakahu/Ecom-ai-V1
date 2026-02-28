import React, { useEffect, useState } from 'react';
import { AppProvider, useAppContext } from './AppContext';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Step1Analysis } from './components/workflow/Step1Analysis';
import { Step2Angles } from './components/workflow/Step2Angles';
import { Step3Video } from './components/workflow/Step3Video';
import { Step4AdCopy } from './components/workflow/Step4AdCopy';
import { Step5LandingPage } from './components/workflow/Step5LandingPage';
import { Step6Summary } from './components/workflow/Step6Summary';
import { ImageEditor } from './components/studio/ImageEditor';
import { ImageGenerator } from './components/studio/ImageGenerator';
import { VideoGenerator } from './components/studio/VideoGenerator';
import { Key } from 'lucide-react';

const MainContent = () => {
  const { currentStep } = useAppContext();

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <Step1Analysis />;
      case 2: return <Step2Angles />;
      case 3: return <Step3Video />;
      case 4: return <Step4AdCopy />;
      case 5: return <Step5LandingPage />;
      case 6: return <Step6Summary />;
      case 7: return <ImageEditor />;
      case 8: return <ImageGenerator />;
      case 9: return <VideoGenerator />;
      default: return <Step1Analysis />;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50">
      <Topbar />
      <main className="flex-1 overflow-y-auto p-6">
        {renderStep()}
      </main>
    </div>
  );
};

export default function App() {
  const [hasKey, setHasKey] = useState(true);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio && window.aistudio.hasSelectedApiKey) {
        const has = await window.aistudio.hasSelectedApiKey();
        setHasKey(has);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasKey(true); // Assume success to avoid race condition
    }
  };

  if (!hasKey) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Key size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Clé API Requise</h1>
          <p className="text-slate-600 mb-8">
            Pour utiliser les fonctionnalités avancées de génération d'images et de vidéos (Veo), vous devez sélectionner une clé API Gemini.
          </p>
          <button
            onClick={handleSelectKey}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-xl transition-colors"
          >
            Sélectionner une clé API
          </button>
          <p className="mt-4 text-xs text-slate-500">
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-slate-700">
              En savoir plus sur la facturation
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <AppProvider>
      <div className="flex h-screen bg-slate-50 font-sans">
        <Sidebar />
        <MainContent />
      </div>
    </AppProvider>
  );
}
