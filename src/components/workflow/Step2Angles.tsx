import React, { useState } from 'react';
import { useAppContext } from '../../AppContext';
import { generateAngles } from '../../lib/gemini';
import { Loader2, Play, Lightbulb } from 'lucide-react';
import Markdown from 'react-markdown';

export const Step2Angles = () => {
  const { dialect, productData, angles, setAngles, setCurrentStep } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!productData.analysis) {
      setError("Veuillez d'abord analyser un produit à l'étape 1.");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await generateAngles(productData.analysis, dialect);
      setAngles(result);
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
          <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
            <Lightbulb size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">2. Angles Marketing</h2>
        </div>
        <p className="text-slate-600 mb-6">
          L'IA va générer 4 à 5 angles publicitaires percutants basés sur l'analyse de votre produit, avec des accroches en {dialect}.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={loading || !productData.analysis}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} />}
            {loading ? 'Génération...' : 'Générer les angles'}
          </button>
        </div>
      </div>

      {angles && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-800">Angles Proposés</h3>
            <button
              onClick={() => setCurrentStep(3)}
              className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
            >
              Passer à l'étape suivante &rarr;
            </button>
          </div>
          <div className="prose prose-slate max-w-none">
            <Markdown>{angles}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
};
