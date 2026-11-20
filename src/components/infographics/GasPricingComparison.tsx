import React, { useState } from 'react';
import { DollarSign, ChevronDown, ChevronUp } from 'lucide-react';

export const GasPricingComparison: React.FC = () => {
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isCalculationOpen, setIsCalculationOpen] = useState(false);

  return (
    <div className="glass rounded-xl p-4">
      {/* Price Comparison */}
      <div className="glass-card rounded-lg mb-4 overflow-hidden">
        <button
          onClick={() => setIsComparisonOpen(!isComparisonOpen)}
          className="w-full p-3 flex items-center justify-between hover:bg-slate-100 transition-all"
        >
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-nova-green" />
            <h3 className="text-base font-semibold text-slate-800">Price Comparison: Nm³ vs Sm³</h3>
          </div>
          {isComparisonOpen ? (
            <ChevronUp className="w-5 h-5 text-nova-blue" />
          ) : (
            <ChevronDown className="w-5 h-5 text-nova-blue" />
          )}
        </button>

        <div
          className={`transition-all duration-300 ease-in-out ${
            isComparisonOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
          } overflow-hidden`}
        >
          <div className="px-3 pb-3">
            <div className="space-y-3">
              {/* Key Concept */}
              <div className="bg-amber-50 border border-slate-200 rounded-lg p-3 border-l-4 border-l-amber-400">
                <div className="text-amber-700 font-semibold mb-2 text-xs">⚠️ Important Concept:</div>
                <div className="text-slate-700 space-y-1.5 text-xs">
                  <p>
                    When comparing gas prices quoted in different reference conditions (Nm³ vs Sm³),
                    you must convert to the same basis for accurate comparison.
                  </p>
                  <p className="text-slate-500 text-xs mt-2">
                    The same physical amount of gas will have different volume measurements depending
                    on the reference temperature used.
                  </p>
                </div>
              </div>

              {/* Side by Side Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Option A */}
                <div className="bg-white rounded-lg p-3 border-2 border-nova-blue/40">
                  <div className="text-center mb-3">
                    <div className="text-nova-blue font-semibold text-sm mb-1.5">Option A</div>
                    <div className="text-3xl font-bold text-slate-800 mb-1.5">20 sen/Nm³</div>
                    <div className="text-slate-400 text-xs">at 0°C, 1 atm</div>
                  </div>
                  <div className="bg-nova-blueSoft rounded-lg p-2.5 mt-3">
                    <div className="text-slate-600 text-xs">
                      Price per normal cubic meter measured at standard reference conditions
                    </div>
                  </div>
                </div>

                {/* Option B */}
                <div className="bg-white rounded-lg p-3 border-2 border-nova-green/40">
                  <div className="text-center mb-3">
                    <div className="text-nova-greenDark font-semibold text-sm mb-1.5">Option B</div>
                    <div className="text-3xl font-bold text-slate-800 mb-1.5">20 sen/Sm³</div>
                    <div className="text-slate-400 text-xs">at 15°C, 1 atm</div>
                  </div>
                  <div className="bg-nova-greenSoft rounded-lg p-2.5 mt-3">
                    <div className="text-slate-600 text-xs">
                      Price per standard cubic meter measured at higher temperature
                    </div>
                  </div>
                </div>
              </div>

              {/* Question */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="text-slate-800 font-semibold text-sm mb-1.5">❓ Which is cheaper?</div>
                <div className="text-slate-600 text-xs">
                  At first glance, both appear to cost 20 sen. However, they represent different
                  physical amounts of gas due to the temperature difference.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calculation Example */}
      <div className="glass-card rounded-lg overflow-hidden">
        <button
          onClick={() => setIsCalculationOpen(!isCalculationOpen)}
          className="w-full p-3 flex items-center justify-between hover:bg-slate-100 transition-all"
        >
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-nova-green" />
            <h3 className="text-base font-semibold text-slate-800">
              Converting 20 sen/Sm³ to Nm³ Equivalent
            </h3>
          </div>
          {isCalculationOpen ? (
            <ChevronUp className="w-5 h-5 text-nova-blue" />
          ) : (
            <ChevronDown className="w-5 h-5 text-nova-blue" />
          )}
        </button>

        <div
          className={`transition-all duration-300 ease-in-out ${
            isCalculationOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
          } overflow-hidden`}
        >
          <div className="px-3 pb-3">
            <div className="space-y-3">
              {/* Given Information */}
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-slate-800 font-semibold mb-2 text-sm">Given:</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-600 text-xs">
                  <div>• Price: 20 sen/Sm³</div>
                  <div>• Need: Equivalent price in sen/Nm³</div>
                  <div>• T₁ (Nm³): 273.15 K (0°C)</div>
                  <div>• T₂ (Sm³): 288.15 K (15°C)</div>
                  <div>• Conversion factor: 1.0549</div>
                </div>
              </div>

              {/* Key Relationship */}
              <div className="bg-white border border-slate-200 rounded-lg p-3 border-l-4 border-l-nova-blue">
                <div className="text-nova-blue font-semibold mb-2 text-xs">🔑 Key Relationship:</div>
                <div className="bg-nova-blueSoft rounded-lg p-3">
                  <div className="text-center">
                    <div className="text-xl font-bold text-slate-800 mb-1.5">
                      1 Nm³ = 1.0549 Sm³
                    </div>
                    <div className="text-slate-500 text-xs">
                      (Same amount of gas, different volume due to temperature)
                    </div>
                  </div>
                </div>
              </div>

              {/* Solution Steps */}
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-slate-800 font-semibold mb-2 text-sm">Solution:</div>

                <div className="space-y-2">
                  <div className="bg-slate-50 rounded-lg p-2.5">
                    <div className="text-slate-500 text-xs mb-1">Step 1: Understand the relationship</div>
                    <div className="text-slate-800 text-sm">
                      If 1 Sm³ costs 20 sen, then 1.0549 Sm³ costs more
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-2.5">
                    <div className="text-slate-500 text-xs mb-1">Step 2: Calculate cost for 1 Nm³</div>
                    <div className="text-slate-800 text-sm font-mono mb-1.5">
                      Cost per Nm³ = 20 sen/Sm³ × 1.0549
                    </div>
                    <div className="text-slate-400 text-xs">
                      (Since 1 Nm³ = 1.0549 Sm³, we need to pay for 1.0549 Sm³)
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-2.5">
                    <div className="text-slate-500 text-xs mb-1">Step 3: Calculate</div>
                    <div className="text-slate-800 text-sm font-mono">
                      Cost per Nm³ = 20 × 1.0549 = 21.098 sen
                    </div>
                  </div>

                  <div className="bg-nova-greenSoft border-2 border-nova-green/50 rounded-lg p-3">
                    <div className="text-slate-500 text-xs mb-1.5">Final Answer:</div>
                    <div className="text-slate-800 text-xl font-bold mb-2">
                      20 sen/Sm³ = 21.10 sen/Nm³
                    </div>
                    <div className="text-slate-600 text-xs">
                      (Rounded to 2 decimal places)
                    </div>
                  </div>
                </div>
              </div>

              {/* Comparison Result */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="text-slate-800 font-semibold text-sm mb-3">📊 Comparison Result:</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                    <div className="text-nova-blue font-semibold mb-1.5 text-xs">Option A</div>
                    <div className="text-2xl font-bold text-slate-800">20.00 sen/Nm³</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                    <div className="text-nova-greenDark font-semibold mb-1.5 text-xs">Option B (converted)</div>
                    <div className="text-2xl font-bold text-slate-800">21.10 sen/Nm³</div>
                  </div>
                </div>
                <div className="mt-3 p-2.5 bg-nova-greenSoft rounded-lg border border-nova-green/30">
                  <div className="text-slate-800 font-semibold text-xs">
                    ✓ Option A (20 sen/Nm³) is cheaper by 1.10 sen per Nm³
                  </div>
                </div>
              </div>

              {/* Key Insight */}
              <div className="bg-white border border-slate-200 rounded-lg p-3 border-l-4 border-l-amber-400">
                <div className="text-amber-700 font-semibold mb-1.5 text-xs">💡 Key Insight:</div>
                <div className="text-slate-600 space-y-1.5 text-xs">
                  <p>
                    When gas is priced per Sm³ (at higher temperature), you're paying for a larger
                    volume that contains the same amount of gas molecules as a smaller Nm³ volume.
                  </p>
                  <p className="text-slate-400 text-xs mt-2">
                    Always convert prices to the same reference condition before comparing.
                    A lower price per Sm³ doesn't necessarily mean better value than a price per Nm³.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
