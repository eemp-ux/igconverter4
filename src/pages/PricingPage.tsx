import React, { useState, useEffect } from 'react';
import { DollarSign } from 'lucide-react';
import { GasType } from '../types';
import { gasProperties } from '../data/gasProperties';
import { FloatingCalculator } from '../components/FloatingCalculator';

type PricingUnit = 'MYR/Nm3' | 'MYR/Sm3' | 'MYR/kg';

export const PricingPage: React.FC = () => {
  const [gasType, setGasType] = useState<GasType>('N2');
  const [inputPrice, setInputPrice] = useState<string>('1');
  const [inputUnit, setInputUnit] = useState<PricingUnit>('MYR/Nm3');
  const [inputSm3Temperature, setInputSm3Temperature] = useState<string>('15');
  const [resultSm3Temperature, setResultSm3Temperature] = useState<string>('21');
  const [resultPrices, setResultPrices] = useState({
    'MYR/Nm3': 0,
    'MYR/Sm3': 0,
    'MYR/kg': 0,
  });

  useEffect(() => {
    const priceValue = parseFloat(inputPrice);
    if (!isNaN(priceValue) && priceValue > 0) {
      calculatePricing(priceValue);
    } else {
      setResultPrices({
        'MYR/Nm3': 0,
        'MYR/Sm3': 0,
        'MYR/kg': 0,
      });
    }
  }, [gasType, inputPrice, inputUnit, inputSm3Temperature, resultSm3Temperature]);

  const calculatePricing = (price: number) => {
    const gas = gasProperties[gasType];
    const R = 8.314;
    const P_ATM = 101325;
    const T_Nm3 = 273.15;
    const inputTemp = parseFloat(inputSm3Temperature);
    const T_Input_Sm3 = (isNaN(inputTemp) ? 15 : inputTemp) + 273.15;
    const resultTemp = parseFloat(resultSm3Temperature);
    const resultTempSafe = isNaN(resultTemp) ? 21 : resultTemp;
    const T_Result_Sm3 = resultTempSafe + 273.15;

    let pricePerNm3 = 0;
    let pricePerSm3 = 0;
    let pricePerKg = 0;

    if (inputUnit === 'MYR/Nm3') {
      pricePerNm3 = price;
      pricePerSm3 = price * (T_Nm3 / T_Result_Sm3);

      const molesPerNm3 = (P_ATM * 1) / (R * T_Nm3);
      const kgPerNm3 = (molesPerNm3 * gas.molecularWeight) / 1000;
      pricePerKg = price / kgPerNm3;
    } else if (inputUnit === 'MYR/Sm3') {
      pricePerSm3 = price * (T_Input_Sm3 / T_Result_Sm3);
      pricePerNm3 = price * (T_Input_Sm3 / T_Nm3);

      const molesPerInputSm3 = (P_ATM * 1) / (R * T_Input_Sm3);
      const kgPerInputSm3 = (molesPerInputSm3 * gas.molecularWeight) / 1000;
      pricePerKg = price / kgPerInputSm3;
    } else if (inputUnit === 'MYR/kg') {
      pricePerKg = price;

      const molesPerKg = (1000) / gas.molecularWeight;
      const nm3PerKg = (molesPerKg * R * T_Nm3) / P_ATM;
      pricePerNm3 = price / nm3PerKg;

      const resultSm3PerKg = (molesPerKg * R * T_Result_Sm3) / P_ATM;
      pricePerSm3 = price / resultSm3PerKg;
    }

    setResultPrices({
      'MYR/Nm3': pricePerNm3,
      'MYR/Sm3': pricePerSm3,
      'MYR/kg': pricePerKg,
    });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Allow empty string, numbers, and decimal point
    if (value === '' || value === '.' || /^\d*\.?\d*$/.test(value)) {
      setInputPrice(value);
    }
  };

  const handleResultSm3TempChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Allow empty string or valid numbers (including negative)
    if (value === '' || value === '-' || /^-?\d*\.?\d*$/.test(value)) {
      setResultSm3Temperature(value);
    }
  };

  const handleInputSm3TempChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Allow empty string or valid numbers (including negative)
    if (value === '' || value === '-' || /^-?\d*\.?\d*$/.test(value)) {
      setInputSm3Temperature(value);
    }
  };

  return (
    <div className="p-3 md:p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <DollarSign className="w-8 h-8 text-nova-blue" />
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
              Gas Pricing Converter
            </h1>
          </div>
          <p className="text-slate-500 text-base">
            Convert unit prices between different gas measurement standards
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {/* Input Section */}
          <div className="space-y-3">
            <div className="glass rounded-xl p-3">
              <h2 className="text-slate-800 font-semibold mb-2 text-sm">Gas Selection</h2>

              <div>
                <label className="text-slate-600 text-xs mb-1 block">
                  Gas Type
                </label>
                <select
                  value={gasType}
                  onChange={(e) => setGasType(e.target.value as GasType)}
                  className="glass-input rounded-lg p-2 w-full text-slate-800 cursor-pointer text-sm"
                >
                  {Object.entries(gasProperties).map(([key, gas]) => (
                    <option key={key} value={key} className="bg-white">
                      {gas.name} ({key})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="glass rounded-xl p-3">
              <h2 className="text-slate-800 font-semibold mb-2 text-sm">Input Price</h2>

              <div className="space-y-2">
                <div>
                  <label className="text-slate-600 text-xs mb-1 block">
                    Pricing Unit
                  </label>
                  <select
                    value={inputUnit}
                    onChange={(e) => setInputUnit(e.target.value as PricingUnit)}
                    className="glass-input rounded-lg p-2 w-full text-slate-800 cursor-pointer text-sm"
                  >
                    <option value="MYR/Nm3" className="bg-white">MYR/Nm³</option>
                    <option value="MYR/Sm3" className="bg-white">MYR/Sm³</option>
                    <option value="MYR/kg" className="bg-white">MYR/kg</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 text-xs mb-1 block">
                    Price (MYR)
                  </label>
                  <input
                    type="text"
                    value={inputPrice}
                    onChange={handlePriceChange}
                    className="glass-input rounded-lg p-2 w-full text-slate-800 text-sm"
                    placeholder="0"
                  />
                </div>

                {inputUnit === 'MYR/Sm3' && (
                  <div>
                    <label className="text-slate-600 text-xs mb-1 block">
                      Input Sm³ Temperature (°C)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={inputSm3Temperature}
                      onChange={handleInputSm3TempChange}
                      className="glass-input rounded-lg p-2 w-full text-slate-800 text-sm"
                      placeholder="15"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-3">
            <div className="glass rounded-xl p-3">
              <h2 className="text-slate-800 font-semibold mb-2 text-sm">Converted Prices</h2>

              <div className="space-y-2">
                <div className="glass-card rounded-lg p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-slate-500 text-xs">MYR/Nm³</span>
                    {inputUnit === 'MYR/Nm3' && (
                      <span className="text-xs text-nova-green font-semibold">INPUT</span>
                    )}
                  </div>
                  <div className="text-nova-blue text-2xl font-bold">
                    {resultPrices['MYR/Nm3'].toFixed(4)}
                  </div>
                  <div className="text-slate-400 text-xs mt-0.5">
                    at 0°C, 1 atm
                  </div>
                </div>

                <div className="glass-card rounded-lg p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-slate-500 text-xs">MYR/Sm³</span>
                    {inputUnit === 'MYR/Sm3' && (
                      <span className="text-xs text-nova-green font-semibold">INPUT</span>
                    )}
                  </div>
                  <div className="text-nova-blue text-2xl font-bold mb-2">
                    {resultPrices['MYR/Sm3'].toFixed(4)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-xs">at</span>
                    <input
                      type="text"
                      value={resultSm3Temperature}
                      onChange={handleResultSm3TempChange}
                      className="glass-input rounded px-2 py-0.5 w-16 text-slate-800 text-xs text-center"
                      placeholder="21"
                    />
                    <span className="text-slate-400 text-xs">°C, 1 atm</span>
                  </div>
                </div>

                <div className="glass-card rounded-lg p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-slate-500 text-xs">MYR/kg</span>
                    {inputUnit === 'MYR/kg' && (
                      <span className="text-xs text-nova-green font-semibold">INPUT</span>
                    )}
                  </div>
                  <div className="text-nova-blue text-2xl font-bold">
                    {resultPrices['MYR/kg'].toFixed(4)}
                  </div>
                  <div className="text-slate-400 text-xs mt-0.5">
                    mass-based pricing
                  </div>
                </div>
              </div>

              <div className="mt-3 bg-nova-blueSoft rounded-lg p-3 border-l-4 border-nova-blue">
                <div className="text-nova-blue font-semibold text-xs mb-1">💡 Note:</div>
                <div className="text-slate-600 text-xs">
                  Prices are converted using ideal gas law and molecular weight.
                  Both input and result Sm³ temperatures can be adjusted independently.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FloatingCalculator />
    </div>
  );
};
