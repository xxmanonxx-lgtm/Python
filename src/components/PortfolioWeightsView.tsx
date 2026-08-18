import React from 'react';
import { PortfolioAllocation } from '../types/finance';
import { ASSET_REGISTRY } from '../data/mockFinancialData';
import { Sliders, RotateCcw, AlertTriangle } from 'lucide-react';

export interface PortfolioWeightsViewProps {
  tickers: string[];
  maxSharpePort: PortfolioAllocation;
  minVolPort: PortfolioAllocation;
  riskParityPort: PortfolioAllocation;
  equalWeightPort: PortfolioAllocation;
  activeStrategyId: string;
  customWeights: Record<string, number>;
  onUpdateCustomWeight: (ticker: string, weight: number) => void;
  onResetCustomWeights: () => void;
  isCustomMode: boolean;
  onToggleCustomMode: (active: boolean) => void;
  portfolioValue?: number;
}

export const PortfolioWeightsView: React.FC<PortfolioWeightsViewProps> = ({
  tickers,
  maxSharpePort,
  minVolPort,
  riskParityPort,
  equalWeightPort,
  activeStrategyId,
  customWeights,
  onUpdateCustomWeight,
  onResetCustomWeights,
  isCustomMode,
  onToggleCustomMode,
  portfolioValue = 1250000
}) => {
  const activePort = 
    isCustomMode ? null :
    activeStrategyId === 'max_sharpe' ? maxSharpePort :
    activeStrategyId === 'min_vol' ? minVolPort :
    activeStrategyId === 'risk_parity' ? riskParityPort :
    equalWeightPort;

  // Compute total custom weight sum
  const weightsList: number[] = Object.values(customWeights || {});
  const customSum: number = weightsList.reduce((a, b) => a + (isNaN(b) ? 0 : b), 0);
  const isBudgetValid = Math.abs(customSum - 1.0) < 0.005;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex-1 flex flex-col justify-between" id="portfolio-weights-container">
      
      {/* Header & Custom Mode Switch */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600">CAPITAL &amp; RISK BUDGETING</span>
            <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">
              Allocations
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-1 font-serif">
            Asset Weights &amp; Risk Contributions
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare model allocations vs risk budgeting or test custom portfolio weights
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleCustomMode(!isCustomMode)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              isCustomMode
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
            id="btn-toggle-custom-allocator"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{isCustomMode ? 'Custom Sandbox (Active)' : 'Weight Sandbox'}</span>
          </button>

          {isCustomMode && (
            <button
              onClick={onResetCustomWeights}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
              title="Reset weights to Max Sharpe allocation"
              id="btn-reset-weights"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Budget Warning if Custom is not 100% */}
      {isCustomMode && !isBudgetValid && (
        <div className="mt-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs px-3 py-2 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Total allocated capital: <strong>{(customSum * 100).toFixed(1)}%</strong> (Must sum to 100%)</span>
          </div>
          <span className="text-[11px] font-mono text-amber-700 font-bold">{(100 - customSum * 100).toFixed(1)}% remaining</span>
        </div>
      )}

      {/* Allocation Table & Visual Bars */}
      <div className="overflow-x-auto mt-4 flex-1">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 font-mono font-semibold uppercase tracking-wider text-[10px] bg-slate-50">
              <th className="py-2.5 px-3">Asset</th>
              <th className="py-2.5 px-3 text-right">Max Sharpe</th>
              <th className="py-2.5 px-3 text-right">Min Vol</th>
              <th className="py-2.5 px-3 text-right">Risk Parity</th>
              <th className="py-2.5 px-3 text-right font-bold text-blue-700">${(portfolioValue / 1000000).toFixed(2)}M Capital</th>
              <th className="py-2.5 px-3 min-w-[120px]">
                {isCustomMode ? 'Custom Slider' : 'Allocation Visual'}
              </th>
              <th className="py-2.5 px-3 text-right">Risk Contrib.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {tickers.map((ticker) => {
              const asset = ASSET_REGISTRY[ticker] || {
                ticker,
                name: ticker,
                assetClass: 'Equities',
                color: '#3b82f6'
              };

              const msW = ((maxSharpePort?.weights?.[ticker] || 0) * 100);
              const mvW = ((minVolPort?.weights?.[ticker] || 0) * 100);
              const rpW = ((riskParityPort?.weights?.[ticker] || 0) * 100);
              const eqW = ((equalWeightPort?.weights?.[ticker] || 0) * 100);
              
              const currentW = isCustomMode 
                ? ((customWeights[ticker] || 0) * 100)
                : ((activePort?.weights?.[ticker] || 0) * 100);

              const dollarAlloc = (currentW / 100) * portfolioValue;
              const currentRC = maxSharpePort?.riskContributions?.[ticker] || eqW;

              return (
                <tr key={ticker} className="hover:bg-slate-50 transition-colors">
                  
                  {/* Ticker & Name */}
                  <td className="py-2.5 px-3 font-medium">
                    <div className="flex items-center gap-2">
                      <span 
                        className="w-2.5 h-2.5 rounded-full shrink-0" 
                        style={{ backgroundColor: asset.color }}
                      />
                      <div>
                        <span className="font-bold font-mono text-slate-900">{ticker}</span>
                        <span className="text-[10px] text-slate-500 block truncate max-w-[100px]">{asset.name}</span>
                      </div>
                    </div>
                  </td>

                  {/* Max Sharpe */}
                  <td className="py-2.5 px-3 text-right font-mono font-semibold text-blue-700">
                    {msW.toFixed(1)}%
                  </td>

                  {/* Min Vol */}
                  <td className="py-2.5 px-3 text-right font-mono text-emerald-700">
                    {mvW.toFixed(1)}%
                  </td>

                  {/* Risk Parity */}
                  <td className="py-2.5 px-3 text-right font-mono text-amber-700">
                    {rpW.toFixed(1)}%
                  </td>

                  {/* Dollar Allocation */}
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">
                    ${Math.round(dollarAlloc).toLocaleString()}
                  </td>

                  {/* Interactive Slider or Visual Bar */}
                  <td className="py-2.5 px-3">
                    {isCustomMode ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min="0"
                          max="0.60"
                          step="0.01"
                          value={customWeights[ticker] || 0}
                          onChange={(e) => onUpdateCustomWeight(ticker, parseFloat(e.target.value))}
                          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                        <span className="font-mono text-xs font-bold text-blue-600 w-10 text-right">
                          {currentW.toFixed(1)}%
                        </span>
                      </div>
                    ) : (
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden flex border border-slate-200">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.min(currentW, 100)}%`,
                            backgroundColor: asset.color
                          }}
                        />
                      </div>
                    )}
                  </td>

                  {/* Risk Contribution % */}
                  <td className="py-2.5 px-3 text-right font-mono font-medium text-slate-600">
                    {currentRC.toFixed(1)}%
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};
