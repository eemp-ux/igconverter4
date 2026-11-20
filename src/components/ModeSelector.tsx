import React from 'react';
import { Wind, Droplet } from 'lucide-react';
import { ConversionMode } from '../types';

interface ModeSelectorProps {
  mode: ConversionMode;
  onModeChange: (mode: ConversionMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ mode, onModeChange }) => {
  return (
    <div className="glass rounded-2xl p-6">
      <h2 className="text-slate-800 font-semibold mb-4">Conversion Mode</h2>
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onModeChange('gas')}
          className={`
            rounded-xl p-4 flex flex-col items-center justify-center gap-2
            transition-all duration-200 border-2
            ${mode === 'gas'
              ? 'bg-nova-blue border-nova-blue shadow-lg'
              : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
            }
          `}
        >
          <Wind className={`w-8 h-8 ${mode === 'gas' ? 'text-white' : 'text-slate-500'}`} />
          <span className={`font-medium ${mode === 'gas' ? 'text-white' : 'text-slate-600'}`}>Gas</span>
        </button>

        <button
          onClick={() => onModeChange('liquid')}
          className={`
            rounded-xl p-4 flex flex-col items-center justify-center gap-2
            transition-all duration-200 border-2
            ${mode === 'liquid'
              ? 'bg-nova-green border-nova-green shadow-lg'
              : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
            }
          `}
        >
          <Droplet className={`w-8 h-8 ${mode === 'liquid' ? 'text-white' : 'text-slate-500'}`} />
          <span className={`font-medium ${mode === 'liquid' ? 'text-white' : 'text-slate-600'}`}>Liquid</span>
        </button>
      </div>
    </div>
  );
};
