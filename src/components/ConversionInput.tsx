import React from 'react';
import { UnitType } from '../types';

interface ConversionInputProps {
  value: number;
  unit: UnitType;
  customTemp: number;
  onValueChange: (value: number) => void;
  onUnitChange: (unit: UnitType) => void;
  onCustomTempChange: (temp: number) => void;
}

export const ConversionInput: React.FC<ConversionInputProps> = ({
  value,
  unit,
  customTemp,
  onValueChange,
  onUnitChange,
  onCustomTempChange,
}) => {
  const units: { value: UnitType; label: string }[] = [
    { value: 'nm3', label: 'Nm³ (0°C, 1 atm)' },
    { value: 'sm3_15', label: 'Sm³ (15°C, 1 atm)' },
    { value: 'sm3_21', label: 'Sm³ (21°C, 1 atm)' },
    { value: 'sm3_27', label: 'Sm³ (27°C, 1 atm)' },
    { value: 'sm3_custom', label: 'Sm³ (Custom Temp)' },
    { value: 'kg', label: 'kg' },
    { value: 'metric_ton', label: 'Metric Ton (t)' },
    { value: 'liters_liquid', label: 'Liters (Liquid)' },
  ];

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (inputValue === '' || inputValue === '-') {
      onValueChange(0);
    } else {
      onValueChange(parseFloat(inputValue) || 0);
    }
  };

  return (
    <div className="glass glass-outline-blue rounded-xl p-3">
      <h2 className="text-slate-800 font-semibold mb-2 text-base">Input</h2>

      <div className="space-y-2">
        <div>
          <label className="text-slate-600 text-sm mb-1 block">
            Value
          </label>
          <input
            type="number"
            value={value === 0 ? '' : value}
            onChange={handleValueChange}
            className="glass-input rounded-lg p-2 w-full text-slate-800 text-base"
            min="0"
            step="0.01"
            placeholder="0"
          />
        </div>

        <div>
          <label className="text-slate-600 text-sm mb-1 block">
            Unit
          </label>
          <select
            value={unit}
            onChange={(e) => onUnitChange(e.target.value as UnitType)}
            className="glass-input rounded-lg p-2 w-full text-slate-800 cursor-pointer text-base"
          >
            {units.map((u) => (
              <option key={u.value} value={u.value} className="bg-white">
                {u.label}
              </option>
            ))}
          </select>
        </div>

        {unit === 'sm3_custom' && (
          <div>
            <label className="text-slate-600 text-sm mb-1 block">
              Custom Temperature (°C)
            </label>
            <input
              type="number"
              value={customTemp}
              onChange={(e) => onCustomTempChange(parseFloat(e.target.value) || 0)}
              className="glass-input rounded-lg p-2 w-full text-slate-800 text-base"
              step="0.1"
            />
          </div>
        )}
      </div>
    </div>
  );
};
