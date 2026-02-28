import React from 'react';
import { useAppContext } from '../AppContext';
import { 
  BarChart3, 
  Lightbulb, 
  Video, 
  PenTool, 
  LayoutTemplate, 
  CheckSquare,
  Image as ImageIcon,
  Wand2,
  Film
} from 'lucide-react';

const steps = [
  { id: 1, name: '1. Analyse Produit', icon: BarChart3 },
  { id: 2, name: '2. Angles Marketing', icon: Lightbulb },
  { id: 3, name: '3. Créatif Vidéo', icon: Video },
  { id: 4, name: '4. Ad Copy', icon: PenTool },
  { id: 5, name: '5. Landing Page', icon: LayoutTemplate },
  { id: 6, name: '6. Récapitulatif', icon: CheckSquare },
];

const studioTools = [
  { id: 7, name: 'Éditeur Image (Nano)', icon: Wand2 },
  { id: 8, name: 'Générateur Image', icon: ImageIcon },
  { id: 9, name: 'Animateur Vidéo (Veo)', icon: Film },
];

export const Sidebar = () => {
  const { currentStep, setCurrentStep } = useAppContext();

  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <span className="text-emerald-400">Ecom</span>AI
        </h1>
        <p className="text-xs text-slate-500 mt-1">Marketing IA Arabophone</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="px-4 pb-4">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Workflow</h2>
          <ul className="space-y-1">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              return (
                <li key={step.id}>
                  <button
                    onClick={() => setCurrentStep(step.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive 
                        ? 'bg-emerald-500/10 text-emerald-400 font-medium' 
                        : 'hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon size={18} className={isActive ? 'text-emerald-400' : 'text-slate-400'} />
                    {step.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="px-4 py-4 border-t border-slate-800">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Creative Studio</h2>
          <ul className="space-y-1">
            {studioTools.map((tool) => {
              const Icon = tool.icon;
              const isActive = currentStep === tool.id;
              return (
                <li key={tool.id}>
                  <button
                    onClick={() => setCurrentStep(tool.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive 
                        ? 'bg-violet-500/10 text-violet-400 font-medium' 
                        : 'hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon size={18} className={isActive ? 'text-violet-400' : 'text-slate-400'} />
                    {tool.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};
