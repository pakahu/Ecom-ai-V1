import React, { useState } from 'react';
import { generateImage } from '../../lib/gemini';
import { Loader2, ImageIcon, Crop } from 'lucide-react';

export const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resultImage, setResultImage] = useState<string>('');

  const aspectRatios = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];

  const handleGenerate = async () => {
    if (!prompt) {
      setError('Veuillez entrer un prompt.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await generateImage(prompt, aspectRatio);
      setResultImage(result);
    } catch (err: any) {
      setError(err.message || "Erreur lors de la génération de l'image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-pink-100 text-pink-600 rounded-lg">
            <ImageIcon size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Générateur d'Image</h2>
        </div>
        <p className="text-slate-600 mb-6">
          Créez des images publicitaires à partir d'un texte avec contrôle du format (Aspect Ratio).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Description de l'image (Prompt)</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Une montre de luxe posée sur un rocher avec des vagues en arrière-plan..."
                className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-pink-500 focus:border-pink-500 h-32 resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
                <Crop size={16} className="text-slate-500" />
                Format (Aspect Ratio)
              </label>
              <div className="flex flex-wrap gap-2">
                {aspectRatios.map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      aspectRatio === ratio
                        ? 'bg-pink-100 text-pink-700 border border-pink-200'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className="w-full flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <ImageIcon size={18} />}
              {loading ? 'Génération...' : "Générer l'image"}
            </button>

            {error && (
              <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
                {error}
              </div>
            )}
          </div>

          <div className="flex flex-col items-center justify-center w-full h-full min-h-[300px] border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
            {resultImage ? (
              <img src={resultImage} alt="Résultat" className="w-full h-full object-contain" />
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-400">
                <ImageIcon size={48} className="mb-2 opacity-50" />
                <p className="text-sm">L'image générée apparaîtra ici</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
