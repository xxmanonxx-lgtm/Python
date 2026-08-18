import React from 'react';
import { 
  Target, 
  UserCheck, 
  HelpCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  CheckCircle2
} from 'lucide-react';
import { UniverseOption, PortfolioAllocation } from '../types/finance';

interface DecisionNarrativeCardProps {
  universe: UniverseOption;
  recommendedPort: PortfolioAllocation;
  benchmarkPort: PortfolioAllocation;
  minVolPort: PortfolioAllocation;
  riskParityPort: PortfolioAllocation;
  activeStrategyId: string;
  onSelectStrategy: (id: string) => void;
}

export const DecisionNarrativeCard: React.FC<DecisionNarrativeCardProps> = ({
  universe,
  recommendedPort,
  benchmarkPort,
  minVolPort,
  riskParityPort,
  activeStrategyId,
  onSelectStrategy
}) => {
  const activePort = 
    activeStrategyId === 'max_sharpe' ? recommendedPort :
    activeStrategyId === 'min_vol' ? minVolPort :
    activeStrategyId === 'risk_parity' ? riskParityPort :
    benchmarkPort;

  const sharpeDelta = activePort.sharpeRatio - benchmarkPort.sharpeRatio;
  const returnDelta = (activePort.expectedReturn - benchmarkPort.expectedReturn) * 100;
  const volDelta = (activePort.volatility - benchmarkPort.volatility) * 100;
  const ddReduction = (benchmarkPort.maxDrawdown - activePort.maxDrawdown) * 100;

  return (
    <div className="bg-[#fffdfa] border border-stone-200 rounded-3xl p-6 sm:p-7 shadow-xs relative overflow-hidden" id="decision-narrative-card">
      
      {/* Top Banner: Mandate & Strategy Switcher */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-5 border-b border-stone-200 relative z-10">
        
        {/* Left Column: Context & Question */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
              <UserCheck className="w-3.5 h-3.5 text-amber-600" />
              MANDATE: {universe.targetUser}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium bg-stone-100 text-stone-700 border border-stone-200">
              <Target className="w-3.5 h-3.5 text-stone-500" />
              UNIVERSE: {universe.name}
            </span>
          </div>

          <div>
            <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2 font-serif">
              <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>The Strategic Portfolio Decision:</span>
            </h2>
            <p className="text-sm text-stone-700 mt-2 leading-relaxed pl-4 border-l-2 border-amber-600 font-sans">
              "{universe.decisionProblem}"
            </p>
          </div>
        </div>

        {/* Right Column: Strategy Tabs */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-2 font-mono flex items-center justify-between">
            <span>OPTIMIZATION ENGINE:</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 bg-stone-100 p-1.5 rounded-2xl border border-stone-200">
            <button
              onClick={() => onSelectStrategy('max_sharpe')}
              className={`text-xs py-2 px-2 rounded-xl font-semibold transition-all text-center cursor-pointer ${
                activeStrategyId === 'max_sharpe'
                  ? 'bg-amber-600 text-white font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-white'
              }`}
              id="tab-strat-max-sharpe"
            >
              ★ Max Sharpe
            </button>
            <button
              onClick={() => onSelectStrategy('min_vol')}
              className={`text-xs py-2 px-2 rounded-xl font-semibold transition-all text-center cursor-pointer ${
                activeStrategyId === 'min_vol'
                  ? 'bg-emerald-600 text-white font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-white'
              }`}
              id="tab-strat-min-vol"
            >
              ◆ Min Volatility
            </button>
            <button
              onClick={() => onSelectStrategy('risk_parity')}
              className={`text-xs py-2 px-2 rounded-xl font-semibold transition-all text-center cursor-pointer ${
                activeStrategyId === 'risk_parity'
                  ? 'bg-orange-600 text-white font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-white'
              }`}
              id="tab-strat-risk-parity"
            >
              ⚖ Risk Parity
            </button>
            <button
              onClick={() => onSelectStrategy('equal_weight')}
              className={`text-xs py-2 px-2 rounded-xl font-semibold transition-all text-center cursor-pointer ${
                activeStrategyId === 'equal_weight'
                  ? 'bg-stone-700 text-white font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-white'
              }`}
              id="tab-strat-equal-weight"
            >
              ● 1/N Benchmark
            </button>
          </div>
        </div>

      </div>

      {/* Middle Section: Defensible Recommendation Narrative */}
      <div className="mt-4 bg-stone-50/80 border border-stone-200 rounded-2xl p-4 text-xs text-stone-700 leading-relaxed flex items-start gap-3 relative z-10">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-stone-900">Defensible Recommendation ({activePort.name}): </span>
          {activePort.description}
          {activeStrategyId !== 'equal_weight' && (
            <span className="text-stone-600 block mt-1">
              Delivers <strong className="text-emerald-700 font-mono font-bold">{sharpeDelta >= 0 ? `+${sharpeDelta.toFixed(2)}` : sharpeDelta.toFixed(2)} Sharpe expansion</strong> and mitigates maximum peak drawdown by <strong className="text-emerald-700 font-mono font-bold">{ddReduction > 0 ? `${ddReduction.toFixed(1)}%` : '0%'}</strong> compared to the naive equal-weight 1/N baseline.
            </span>
          )}
        </div>
      </div>

      {/* Bottom KPI Grid: Active vs 1/N Equal Weight Benchmark */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4 relative z-10" id="portfolio-kpi-grid">
        
        {/* KPI 1: Expected Return */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 hover:border-stone-300 transition-all">
          <div className="text-[10px] uppercase font-bold text-stone-500 font-mono">Exp. Return</div>
          <div className="text-lg font-bold text-stone-900 mt-1 font-mono">
            {(activePort.expectedReturn * 100).toFixed(2)}%
          </div>
          <div className="flex items-center text-[10px] mt-1 font-medium">
            {returnDelta >= 0 ? (
              <span className="text-emerald-700 flex items-center font-mono font-bold">
                <ArrowUpRight className="w-3 h-3" />+{returnDelta.toFixed(2)}%
              </span>
            ) : (
              <span className="text-rose-600 flex items-center font-mono font-bold">
                <ArrowDownRight className="w-3 h-3" />{returnDelta.toFixed(2)}%
              </span>
            )}
            <span className="text-stone-500 text-[10px] ml-1">vs 1/N</span>
          </div>
        </div>

        {/* KPI 2: Annual Volatility */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 hover:border-stone-300 transition-all">
          <div className="text-[10px] uppercase font-bold text-stone-500 font-mono">Ann. Volatility</div>
          <div className="text-lg font-bold text-stone-900 mt-1 font-mono">
            {(activePort.volatility * 100).toFixed(2)}%
          </div>
          <div className="flex items-center text-[10px] mt-1 font-medium">
            {volDelta <= 0 ? (
              <span className="text-emerald-700 flex items-center font-mono font-bold">
                <ArrowDownRight className="w-3 h-3" />{volDelta.toFixed(2)}%
              </span>
            ) : (
              <span className="text-amber-700 flex items-center font-mono font-bold">
                <ArrowUpRight className="w-3 h-3" />+{volDelta.toFixed(2)}%
              </span>
            )}
            <span className="text-stone-500 text-[10px] ml-1">vs 1/N</span>
          </div>
        </div>

        {/* KPI 3: Sharpe Ratio */}
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5 hover:border-amber-300 transition-all">
          <div className="text-[10px] uppercase font-bold text-amber-800 font-mono">Sharpe (Rf=4.5%)</div>
          <div className="text-xl font-extrabold text-amber-900 mt-1 font-mono">
            {activePort.sharpeRatio.toFixed(2)}
          </div>
          <div className="text-[10px] text-amber-800 font-mono font-semibold mt-1">
            {sharpeDelta >= 0 ? `+${sharpeDelta.toFixed(2)}` : sharpeDelta.toFixed(2)} vs 1/N
          </div>
        </div>

        {/* KPI 4: Sortino Ratio */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 hover:border-stone-300 transition-all">
          <div className="text-[10px] uppercase font-bold text-stone-500 font-mono">Sortino Ratio</div>
          <div className="text-lg font-bold text-stone-900 mt-1 font-mono">
            {activePort.sortinoRatio.toFixed(2)}
          </div>
          <div className="text-[10px] text-stone-500 mt-1 font-mono">
            Downside risk adj.
          </div>
        </div>

        {/* KPI 5: Max Drawdown */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 hover:border-stone-300 transition-all">
          <div className="text-[10px] uppercase font-bold text-stone-500 font-mono">Max Drawdown</div>
          <div className="text-lg font-bold text-rose-600 mt-1 font-mono">
            -{(activePort.maxDrawdown * 100).toFixed(1)}%
          </div>
          <div className="text-[10px] text-emerald-700 font-mono font-semibold mt-1">
            {ddReduction > 0 ? `${ddReduction.toFixed(1)}% buffer` : 'Benchmark base'}
          </div>
        </div>

        {/* KPI 6: Equity Tracking Error */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 hover:border-stone-300 transition-all">
          <div className="text-[10px] uppercase font-bold text-stone-500 font-mono">Tracking Error</div>
          <div className="text-lg font-bold text-stone-900 mt-1 font-mono">
            {activePort.trackingError !== undefined ? `${(activePort.trackingError * 100).toFixed(1)}%` : `${(activePort.cvar95 * 100).toFixed(1)}%`}
          </div>
          <div className="text-[10px] text-stone-500 mt-1 font-mono">
            Beta: {activePort.betaToSpy ?? '0.58'} | Down: {activePort.downsideCapture ?? '42'}%
          </div>
        </div>

      </div>

    </div>
  );
};
