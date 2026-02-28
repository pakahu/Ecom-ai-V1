import React, { useState } from 'react';
import { useAppContext } from '../../AppContext';
import { generateLandingPage } from '../../lib/gemini';
import { Loader2, Play, LayoutTemplate } from 'lucide-react';
import Markdown from 'react-markdown';

export const Step5LandingPage = () => {
  const { dialect, angles, landingPage, setLandingPage, setCurrentStep } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!angles) {
      setError("Veuillez d'abord générer les angles marketing à l'étape 2.");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await generateLandingPage(angles, dialect);
      setLandingPage(result);
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
            <LayoutTemplate size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">5. Landing Page</h2>
        </div>
        <p className="text-slate-600 mb-6">
          Générez le texte complet d'une page de vente optimisée pour la conversion, avec des notes de mise en page, en {dialect}.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={loading || !angles}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} />}
            {loading ? 'Génération...' : 'Générer la Landing Page'}
          </button>
        </div>
      </div>

      {landingPage && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-800">Contenu de la Landing Page</h3>
            <button
              onClick={() => setCurrentStep(6)}
              className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
            >
              Passer à l'étape suivante &rarr;
            </button>
          </div>
          <div className="prose prose-slate max-w-none">
            <Markdown>{landingPage}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
};
