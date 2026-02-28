import React, { useState } from 'react';
import { useAppContext } from '../../AppContext';
import { generateAdCopy, checkComplianceFast } from '../../lib/gemini';
import { Loader2, Play, PenTool, ShieldCheck } from 'lucide-react';
import Markdown from 'react-markdown';

export const Step4AdCopy = () => {
  const { dialect, angles, adCopy, setAdCopy, setCurrentStep } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [complianceLoading, setComplianceLoading] = useState(false);
  const [complianceResult, setComplianceResult] = useState('');

  const handleGenerate = async () => {
    if (!angles) {
      setError("Veuillez d'abord générer les angles marketing à l'étape 2.");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await generateAdCopy(angles, dialect);
      setAdCopy(result);
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckCompliance = async () => {
    if (!adCopy) return;
    setComplianceLoading(true);
    try {
      const result = await checkComplianceFast(adCopy);
      setComplianceResult(result);
    } catch (err: any) {
      setComplianceResult("Erreur lors de la vérification de conformité.");
    } finally {
      setComplianceLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
            <PenTool size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">4. Ad Copy</h2>
        </div>
        <p className="text-slate-600 mb-6">
          Générez des copies publicitaires pour Meta Ads et TikTok Ads avec des variantes A/B en {dialect}.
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
            {loading ? 'Génération...' : 'Générer les Ad Copies'}
          </button>
        </div>
      </div>

      {adCopy && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-800">Ad Copies Générées</h3>
            <div className="flex items-center gap-4">
              <button
                onClick={handleCheckCompliance}
                disabled={complianceLoading}
                className="text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1 bg-purple-50 px-3 py-1.5 rounded-lg"
              >
                {complianceLoading ? <Loader2 className="animate-spin" size={16} /> : <ShieldCheck size={16} />}
                Vérification rapide (Compliance)
              </button>
              <button
                onClick={() => setCurrentStep(5)}
                className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
              >
                Passer à l'étape suivante &rarr;
              </button>
            </div>
          </div>
          
          {complianceResult && (
            <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <h4 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                Résultat de la vérification de conformité
              </h4>
              <p className="text-sm text-slate-600">{complianceResult}</p>
            </div>
          )}

          <div className="prose prose-slate max-w-none">
            <Markdown>{adCopy}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
};
