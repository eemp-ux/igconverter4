import React, { useState, useEffect } from 'react';
import { Beaker } from 'lucide-react';
import { ConversionInput } from '../components/ConversionInput';
import { ResultsDisplay } from '../components/ResultsDisplay';
import { QuickReference } from '../components/QuickReference';
import { FloatingCalculator } from '../components/FloatingCalculator';
import { calculateGasConversion } from '../utils/conversions';
import { GasType, UnitType, ConversionResult } from '../types';
import { gasProperties } from '../data/gasProperties';

export const ConverterPage: React.FC = () => {
  const [gasType, setGasType] = useState<GasType>('N2');
  const [inputValue, setInputValue] = useState<number>(0);
  const [inputUnit, setInputUnit] = useState<UnitType>('nm3');
  const [inputCustomTemp, setInputCustomTemp] = useState<number>(20);
  const [resultCustomTemp, setResultCustomTemp] = useState<string>('25');
  const [result, setResult] = useState<ConversionResult | null>(null);

  useEffect(() => {
    if (inputValue > 0) {
      const tempValue = resultCustomTemp === '' ? 25 : parseFloat(resultCustomTemp);
      const conversionResult = calculateGasConversion(
        gasType,
        inputValue,
        inputUnit,
        inputCustomTemp,
        tempValue
      );
      setResult(conversionResult);
    } else {
      setResult(null);
    }
  }, [gasType, inputValue, inputUnit, inputCustomTemp, resultCustomTemp]);

  const handleResultCustomTempChange = (value: string) => {
    setResultCustomTemp(value);
  };

  return (
    <div className="p-3 md:p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Beaker className="w-9 h-9 text-nova-blue" />
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800">
              Industrial Gas Converter
            </h1>
          </div>
          <p className="text-slate-500 text-lg">
            Professional unit conversion tool for industrial gases
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
          <div className="space-y-3">
            <div className="glass glass-outline-blue rounded-xl p-3">
              <h2 className="text-slate-800 font-semibold mb-2 text-base">Gas Selection</h2>

              <div>
                <label className="text-slate-600 text-sm mb-1 block">
                  Gas Type
                </label>
                <select
                  value={gasType}
                  onChange={(e) => setGasType(e.target.value as GasType)}
                  className="glass-input rounded-lg p-2 w-full text-slate-800 cursor-pointer text-base"
                >
                  {Object.entries(gasProperties).map(([key, gas]) => (
                    <option key={key} value={key} className="bg-white">
                      {gas.name} ({key})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <ConversionInput
              value={inputValue}
              unit={inputUnit}
              customTemp={inputCustomTemp}
              onValueChange={setInputValue}
              onUnitChange={setInputUnit}
              onCustomTempChange={setInputCustomTemp}
            />
          </div>

          <ResultsDisplay
            result={result}
            resultCustomTemp={resultCustomTemp}
            onResultCustomTempChange={handleResultCustomTempChange}
            isLiquidMode={false}
          />
        </div>

        <QuickReference />
      </div>

      <FloatingCalculator />
    </div>
  );
};
