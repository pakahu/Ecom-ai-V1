import React from 'react';
import { useAppContext, Dialect } from '../AppContext';
import { Globe } from 'lucide-react';

export const Topbar = () => {
  const { dialect, setDialect } = useAppContext();

  const dialects: Dialect[] = ['Darija', 'Khaliji', 'Masri', 'Levantin', 'Arabe Standard'];

  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-semibold text-slate-800">Espace de Travail</h2>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
          <Globe size={16} className="text-slate-500" />
          <span className="text-sm font-medium text-slate-600">Dialecte Cible:</span>
          <select 
            value={dialect}
            onChange={(e) => setDialect(e.target.value as Dialect)}
            className="bg-transparent text-sm font-semibold text-emerald-600 outline-none cursor-pointer"
          >
            {dialects.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};
