import React, { useState } from 'react';
import { Calculator as CalculatorIcon, X } from 'lucide-react';

type Operator = '+' | '-' | '×' | '÷';

const calculate = (a: number, b: number, op: Operator): number => {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '×': return a * b;
    case '÷': return a / b;
    default: return b;
  }
};

export const FloatingCalculator: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [display, setDisplay] = useState('0');
  const [storedValue, setStoredValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputDigit = (digit: string) => {
    if (display === 'Error' || waitingForNewValue) {
      setDisplay(digit);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (display === 'Error' || waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clearAll = () => {
    setDisplay('0');
    setStoredValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const toggleSign = () => {
    if (display === 'Error') return;
    setDisplay(String(parseFloat(display) * -1));
  };

  const inputPercent = () => {
    if (display === 'Error') return;
    setDisplay(String(parseFloat(display) / 100));
  };

  const handleBackspace = () => {
    if (display === 'Error' || display.length <= 1) {
      setDisplay('0');
      return;
    }
    setDisplay(display.slice(0, -1) || '0');
  };

  const applyOperator = (nextOperator: Operator) => {
    if (display === 'Error') return;
    const inputValue = parseFloat(display);

    if (storedValue === null) {
      setStoredValue(inputValue);
    } else if (operator && !waitingForNewValue) {
      const result = calculate(storedValue, inputValue, operator);
      setStoredValue(result);
      setDisplay(Number.isFinite(result) ? String(result) : 'Error');
    }

    setWaitingForNewValue(true);
    setOperator(nextOperator);
  };

  const handleEquals = () => {
    if (display === 'Error' || operator === null || storedValue === null) return;
    const inputValue = parseFloat(display);
    const result = calculate(storedValue, inputValue, operator);
    setDisplay(Number.isFinite(result) ? String(result) : 'Error');
    setStoredValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  const digitButton = (label: string) => (
    <button
      key={label}
      onClick={() => inputDigit(label)}
      className="bg-white border border-slate-200 text-slate-800 rounded-lg py-3 text-lg font-medium hover:bg-slate-50 transition-colors"
    >
      {label}
    </button>
  );

  const operatorButton = (label: Operator) => (
    <button
      onClick={() => applyOperator(label)}
      className={`rounded-lg py-3 text-lg font-medium transition-colors ${
        operator === label && waitingForNewValue
          ? 'bg-nova-blue/80 text-white'
          : 'bg-nova-blue text-white hover:bg-nova-blue/90'
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-72 glass glass-outline-blue rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-slate-800 font-semibold text-sm">Calculator</h3>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close calculator"
              className="p-1 rounded-md hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3 text-right overflow-hidden">
            <div className="text-slate-800 text-2xl font-mono truncate">{display}</div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={clearAll}
              className="bg-slate-100 text-slate-700 rounded-lg py-3 text-sm font-semibold hover:bg-slate-200 transition-colors"
            >
              C
            </button>
            <button
              onClick={toggleSign}
              className="bg-slate-100 text-slate-700 rounded-lg py-3 text-sm font-semibold hover:bg-slate-200 transition-colors"
            >
              ±
            </button>
            <button
              onClick={inputPercent}
              className="bg-slate-100 text-slate-700 rounded-lg py-3 text-sm font-semibold hover:bg-slate-200 transition-colors"
            >
              %
            </button>
            {operatorButton('÷')}

            {digitButton('7')}
            {digitButton('8')}
            {digitButton('9')}
            {operatorButton('×')}

            {digitButton('4')}
            {digitButton('5')}
            {digitButton('6')}
            {operatorButton('-')}

            {digitButton('1')}
            {digitButton('2')}
            {digitButton('3')}
            {operatorButton('+')}

            <button
              onClick={() => inputDigit('0')}
              className="col-span-2 bg-white border border-slate-200 text-slate-800 rounded-lg py-3 text-lg font-medium hover:bg-slate-50 transition-colors"
            >
              0
            </button>
            <button
              onClick={inputDecimal}
              className="bg-white border border-slate-200 text-slate-800 rounded-lg py-3 text-lg font-medium hover:bg-slate-50 transition-colors"
            >
              .
            </button>
            <button
              onClick={handleEquals}
              className="bg-nova-green text-white rounded-lg py-3 text-lg font-semibold hover:bg-nova-green/90 transition-colors"
            >
              =
            </button>
          </div>

          <button
            onClick={handleBackspace}
            className="w-full mt-2 bg-slate-100 text-slate-600 rounded-lg py-2 text-xs font-medium hover:bg-slate-200 transition-colors"
          >
            ⌫ Backspace
          </button>
        </div>
      )}

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close calculator' : 'Open calculator'}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-nova-blue hover:bg-nova-blue/90 shadow-lg flex items-center justify-center transition-all"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <CalculatorIcon className="w-6 h-6 text-white" />
        )}
      </button>
    </>
  );
};
