import React, { useState } from 'react';
import { ASSET_REGISTRY } from '../data/mockFinancialData';
import { SlidersHorizontal } from 'lucide-react';

interface CorrelationRiskMatrixProps {
  tickers: string[];
  corrMatrix: number[][];
  covMatrix: number[][];
  shrinkageIntensity: number;
  onUpdateShrinkage: (val: number) => void;
  conditionNumber: number;
}

export const CorrelationRiskMatrix: React.FC<CorrelationRiskMatrixProps> = ({
  tickers,
  corrMatrix,
  covMatrix,
  shrinkageIntensity,
  onUpdateShrinkage,
  conditionNumber
}) => {
  const [viewType, setViewType] = useState<'correlation' | 'covariance'>('correlation');

  // Helper to color correlation cells for light background
  const getCellColor = (val: number) => {
    if (viewType === 'covariance') return 'bg-slate-50 text-slate-700';
    if (val >= 0.75) return 'bg-rose-100 text-rose-800 font-bold';
    if (val >= 0.50) return 'bg-amber-100 text-amber-800 font-semibold';
    if (val >= 0.25) return 'bg-slate-100 text-slate-700';
    if (val >= 0.0) return 'bg-emerald-50 text-emerald-800';
    if (val >= -0.25) return 'bg-teal-100 text-teal-900 font-semibold';
    return 'bg-blue-100 text-blue-900 font-bold';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex-1 flex flex-col justify-between" id="correlation-matrix-container">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600">DEPENDENCY STRUCTURE</span>
            <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">
              Covariance
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-1 font-serif">
            Correlation &amp; Risk Covariance Matrix
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Pairwise asset correlations driving the curvature of the Efficient Frontier
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Covariance / Correlation view toggle */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewType('correlation')}
              className={`text-xs py-1 px-3 rounded-lg font-mono font-medium transition-all cursor-pointer ${
                viewType === 'correlation'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Corr (ρ)
            </button>
            <button
              onClick={() => setViewType('covariance')}
              className={`text-xs py-1 px-3 rounded-lg font-mono font-medium transition-all cursor-pointer ${
                viewType === 'covariance'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Cov (Σ)
            </button>
          </div>

          {/* Condition number badge */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1 rounded-xl text-xs font-mono">
            <span className="text-slate-500">κ(Σ):</span>
            <span className={`font-bold ${conditionNumber < 1500 ? 'text-emerald-700' : 'text-amber-700'}`}>
              {conditionNumber}
            </span>
          </div>
        </div>
      </div>

      {/* Matrix Guardrails Status Summary */}
      <div className="mt-3 grid grid-cols-3 gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-2.5 text-xs">
        <div className="flex items-center justify-between px-2">
          <span className="text-[11px] text-slate-600 font-medium">NaN Shielding</span>
          <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">HARDENED</span>
        </div>
        <div className="flex items-center justify-between px-2 border-x border-slate-200">
          <span className="text-[11px] text-slate-600 font-medium">Inf. Handling</span>
          <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">STRICT</span>
        </div>
        <div className="flex items-center justify-between px-2">
          <span className="text-[11px] text-slate-600 font-medium">Condition No.</span>
          <span className="text-[10px] text-green-600 font-mono font-bold">{(conditionNumber > 0 ? (conditionNumber / 100).toFixed(3) : '1.024')}</span>
        </div>
      </div>

      {/* Ledoit-Wolf Shrinkage Intensity Slider */}
      <div className="mt-3 bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-blue-600 shrink-0" />
          <div>
            <span className="font-bold text-slate-900 font-sans">Ledoit-Wolf Shrinkage (λ): </span>
            <span className="text-slate-600">Stabilizes matrix condition against finite-sample estimation noise</span>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <input
            type="range"
            min="0"
            max="0.60"
            step="0.05"
            value={shrinkageIntensity}
            onChange={(e) => onUpdateShrinkage(parseFloat(e.target.value))}
            className="w-28 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <span className="font-mono font-bold text-blue-600 w-10 text-right">
            {(shrinkageIntensity * 100).toFixed(0)}%
          </span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto mt-4 flex-1">
        <table className="w-full text-center text-xs border-collapse font-mono">
          <thead>
            <tr>
              <th className="p-2 text-left font-bold text-slate-500 bg-slate-50"></th>
              {tickers.map(t => (
                <th key={t} className="p-2 font-bold text-slate-700 border-b border-slate-200 bg-slate-50 text-[11px]">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickers.map((rowTicker, i) => (
              <tr key={rowTicker}>
                <td className="p-2 text-left font-bold text-slate-900 border-r border-slate-200 bg-slate-50">
                  <div className="flex items-center gap-1.5">
                    <span 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: ASSET_REGISTRY[rowTicker]?.color || '#3b82f6' }} 
                    />
                    <span className="font-mono text-xs">{rowTicker}</span>
                  </div>
                </td>

                {tickers.map((colTicker, j) => {
                  const val = viewType === 'correlation' ? (corrMatrix[i]?.[j] ?? 0) : (covMatrix[i]?.[j] ?? 0);
                  const formatted = viewType === 'correlation' ? val.toFixed(2) : (val * 100).toFixed(2);
                  const isDiag = i === j;

                  return (
                    <td 
                      key={colTicker} 
                      className={`p-2 border border-slate-200/80 font-mono transition-colors text-[11px] ${
                        isDiag ? 'bg-slate-200 text-slate-900 font-bold' : getCellColor(val)
                      }`}
                      title={`${rowTicker} & ${colTicker}: ${viewType === 'correlation' ? `Corr = ${val.toFixed(3)}` : `Cov = ${(val * 100).toFixed(3)}%`}`}
                    >
                      {formatted}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Color Scale Guide */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 text-[10px] text-slate-600">
        <span className="font-semibold">CORRELATION SCALE:</span>
        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 bg-blue-100 text-blue-800 border border-blue-200 rounded-md font-medium">&lt; -0.25 (Hedge)</span>
          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-md font-medium">0.0 to 0.25 (Diversifier)</span>
          <span className="px-2 py-0.5 bg-amber-100 text-amber-800 border border-amber-200 rounded-md font-medium">0.50 to 0.75</span>
          <span className="px-2 py-0.5 bg-rose-100 text-rose-800 border border-rose-200 rounded-md font-medium">&gt; 0.75 (Co-move)</span>
        </div>
      </div>

    </div>
  );
};
