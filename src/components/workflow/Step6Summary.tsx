import React, { useState } from 'react';
import { useAppContext } from '../../AppContext';
import { CheckSquare, Copy, Check } from 'lucide-react';
import Markdown from 'react-markdown';

export const Step6Summary = () => {
  const { productData, angles, videoScript, adCopy, landingPage } = useAppContext();
  const [copied, setCopied] = useState(false);

  const handleCopyAll = () => {
    const allContent = `
# 1. Analyse Produit
${productData.analysis || 'Non généré'}

# 2. Angles Marketing
${angles || 'Non généré'}

# 3. Créatif Vidéo
${videoScript || 'Non généré'}

# 4. Ad Copy
${adCopy || 'Non généré'}

# 5. Landing Page
${landingPage || 'Non généré'}
`;

    navigator.clipboard.writeText(allContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <CheckSquare size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">6. Récapitulatif</h2>
          </div>
          <p className="text-slate-600">
            Voici l'ensemble du contenu généré pour votre campagne marketing.
          </p>
        </div>
        <button
          onClick={handleCopyAll}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? 'Copié !' : 'Tout copier'}
        </button>
      </div>

      <div className="space-y-6">
        {productData.analysis && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">1. Analyse Produit</h3>
            <div className="prose prose-slate max-w-none prose-sm">
              <Markdown>{productData.analysis}</Markdown>
            </div>
          </div>
        )}

        {angles && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">2. Angles Marketing</h3>
            <div className="prose prose-slate max-w-none prose-sm">
              <Markdown>{angles}</Markdown>
            </div>
          </div>
        )}

        {videoScript && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">3. Créatif Vidéo</h3>
            <div className="prose prose-slate max-w-none prose-sm">
              <Markdown>{videoScript}</Markdown>
            </div>
          </div>
        )}

        {adCopy && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">4. Ad Copy</h3>
            <div className="prose prose-slate max-w-none prose-sm">
              <Markdown>{adCopy}</Markdown>
            </div>
          </div>
        )}

        {landingPage && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">5. Landing Page</h3>
            <div className="prose prose-slate max-w-none prose-sm">
              <Markdown>{landingPage}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
