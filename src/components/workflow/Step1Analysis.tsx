import React, { useState } from 'react';
import { useAppContext } from '../../AppContext';
import { analyzeProduct } from '../../lib/gemini';
import { Upload, Link as LinkIcon, Loader2, Play } from 'lucide-react';
import Markdown from 'react-markdown';

export const Step1Analysis = () => {
  const { dialect, productData, setProductData, setCurrentStep } = useAppContext();
  const [url, setUrl] = useState(productData.url || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      setProductData({
        ...productData,
        imageBase64: base64String,
        mimeType: file.type,
        url: '', // Clear URL if image is uploaded
      });
      setUrl('');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!url && !productData.imageBase64) {
      setError('Veuillez fournir une URL ou une image du produit.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const analysis = await analyzeProduct(
        { url, imageBase64: productData.imageBase64, mimeType: productData.mimeType },
        dialect
      );
      
      setProductData({
        ...productData,
        url,
        analysis,
      });
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de l\'analyse.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4">1. Analyse du Produit</h2>
        <p className="text-slate-600 mb-6">
          Fournissez une URL ou uploadez une image de votre produit. L'IA l'analysera sur 8 critères clés pour le marché {dialect}.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* URL Input */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Lien du produit (AliExpress, Shopify, etc.)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LinkIcon className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (e.target.value) {
                    setProductData({ ...productData, imageBase64: undefined, mimeType: undefined });
                  }
                }}
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                placeholder="https://..."
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Ou uploadez une image</label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-2 text-slate-400" />
                  <p className="text-sm text-slate-500">
                    <span className="font-semibold">Cliquez pour uploader</span> ou glissez-déposez
                  </p>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
            </div>
            {productData.imageBase64 && (
              <div className="mt-2 text-sm text-emerald-600 font-medium flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                Image chargée avec succès
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} />}
            {loading ? 'Analyse en cours...' : 'Lancer l\'analyse'}
          </button>
        </div>
      </div>

      {/* Results */}
      {productData.analysis && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-800">Résultat de l'analyse</h3>
            <button
              onClick={() => setCurrentStep(2)}
              className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
            >
              Passer à l'étape suivante &rarr;
            </button>
          </div>
          <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-a:text-emerald-600">
            <Markdown>{productData.analysis}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
};
