import React, { useState } from 'react';
import { generateVideo } from '../../lib/gemini';
import { Upload, Loader2, Film } from 'lucide-react';

export const VideoGenerator = () => {
  const [imageBase64, setImageBase64] = useState<string>('');
  const [mimeType, setMimeType] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resultVideo, setResultVideo] = useState<string>('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      setImageBase64(base64String);
      setMimeType(file.type);
      setResultVideo('');
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!imageBase64) {
      setError('Veuillez uploader une image.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await generateVideo(prompt, imageBase64, mimeType);
      setResultVideo(result);
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la génération de la vidéo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
            <Film size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Animateur Vidéo (Veo)</h2>
        </div>
        <p className="text-slate-600 mb-6">
          Transformez une image statique en vidéo animée avec Veo. Parfait pour les publicités TikTok et Reels.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors overflow-hidden">
              {imageBase64 ? (
                <img src={`data:${mimeType};base64,${imageBase64}`} alt="Original" className="w-full h-full object-contain" />
              ) : (
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-2 text-slate-400" />
                  <p className="text-sm text-slate-500">Uploader une image de départ</p>
                </div>
              )}
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Instructions d'animation (Optionnel)</label>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Fais tourner le produit lentement..."
                className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !imageBase64}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Film size={18} />}
              {loading ? 'Génération en cours (peut prendre qq minutes)...' : 'Générer la vidéo'}
            </button>

            {error && (
              <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
                {error}
              </div>
            )}
          </div>

          <div className="flex flex-col items-center justify-center w-full h-full min-h-[300px] border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
            {resultVideo ? (
              <video src={resultVideo} controls autoPlay loop className="w-full h-full object-contain" />
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-400">
                <Film size={48} className="mb-2 opacity-50" />
                <p className="text-sm">La vidéo générée apparaîtra ici</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
