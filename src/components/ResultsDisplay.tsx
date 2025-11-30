import React from 'react';
import { ConversionResult, UnitType } from '../types';

interface ResultsDisplayProps {
  result: ConversionResult | null;
  resultCustomTemp: string;
  onResultCustomTempChange: (temp: string) => void;
  isLiquidMode: boolean;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({
  result,
  resultCustomTemp,
  onResultCustomTempChange,
  isLiquidMode,
}) => {
  const [selectedUnit, setSelectedUnit] = React.useState<UnitType>('nm3');

  if (!result) {
    return (
      <div className="glass rounded-xl p-3">
        <h2 className="text-white font-semibold mb-2 text-sm">Results</h2>
        <div className="text-white/60 text-center py-8 text-sm">
          Enter a value to see conversion results
        </div>
      </div>
    );
  }

  const units: { value: UnitType; label: string; getValue: () => number; showTemp?: boolean }[] = [
    { value: 'nm3', label: 'Nm³ (0°C)', getValue: () => result.nm3 },
    { value: 'sm3_15', label: 'Sm³ @ 15°C', getValue: () => result.sm3_15 },
    { value: 'sm3_21', label: 'Sm³ @ 21°C', getValue: () => result.sm3_21 },
    { value: 'sm3_27', label: 'Sm³ @ 27°C', getValue: () => result.sm3_27 },
    { value: 'sm3_custom', label: 'Sm³ @', getValue: () => result.sm3_custom, showTemp: true },
    { value: 'kg', label: 'kg', getValue: () => result.kg },
    { value: 'metric_ton', label: 'Metric Ton (t)', getValue: () => result.metric_ton },
    { value: 'liters_liquid', label: 'Liters (Liquid)', getValue: () => result.liters_liquid },
  ];

  const selectedUnitData = units.find(u => u.value === selectedUnit);

  return (
    <div className="glass rounded-xl p-3">
      <h2 className="text-white font-semibold mb-2 text-sm">Results</h2>
      
      <div className="space-y-3">
        <div>
          <label className="text-white/80 text-xs mb-1 block">
            Display Unit
          </label>
          <select
            value={selectedUnit}
            onChange={(e) => setSelectedUnit(e.target.value as UnitType)}
            className="glass-input rounded-lg p-2 w-full text-white cursor-pointer text-sm"
          >
            {units.map((u) => (
              <option key={u.value} value={u.value} className="bg-purple-900">
                {u.label}{u.showTemp ? ' Custom' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="glass-card rounded-xl p-3">
          <div className="text-white/70 text-xs mb-1">
            {selectedUnitData?.label}
            {selectedUnitData?.showTemp && (
              <input
                type="number"
                value={resultCustomTemp}
                onChange={(e) => onResultCustomTempChange(e.target.value)}
                className="glass-input rounded px-2 py-0.5 w-16 text-white text-xs ml-1"
                step="0.1"
                placeholder="25"
              />
            )}
            {selectedUnitData?.showTemp && <span className="ml-1">°C</span>}
          </div>
          <div className="text-white text-2xl font-bold">
            {selectedUnitData?.getValue().toFixed(4)}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-white/70 text-xs mb-1">All Conversions:</div>
          {units.map((u) => (
            <div key={u.value} className="glass-card rounded-lg p-2 flex justify-between items-center">
              <span className="text-white/80 text-xs">
                {u.label}
                {u.showTemp && (
                  <>
                    <input
                      type="number"
                      value={resultCustomTemp}
                      onChange={(e) => onResultCustomTempChange(e.target.value)}
                      className="glass-input rounded px-1.5 py-0.5 w-14 text-white text-xs ml-1"
                      step="0.1"
                      placeholder="25"
                    />
                    <span className="ml-1">°C</span>
                  </>
                )}
              </span>
              <span className="text-white font-medium text-sm">{u.getValue().toFixed(4)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
