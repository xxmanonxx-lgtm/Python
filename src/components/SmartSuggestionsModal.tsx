import React, { useState } from 'react';
import { 
  X, 
  ArrowLeft, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  PlusCircle, 
  Check, 
  ShieldCheck, 
  Sliders, 
  AlertCircle,
  Zap
} from 'lucide-react';
import { InvestmentOpportunity, LiveMarketQuote } from '../types/finance';
import { INVESTMENT_OPPORTUNITIES } from '../data/investmentOpportunities';

export interface SmartSuggestionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyOpportunityToCustomWeights?: (ticker: string, targetWeightPercent: number) => void;
  onApplySuggestion?: (ticker: string, targetWeightPercent: number) => void;
  liveQuotes?: Record<string, LiveMarketQuote>;
  portfolioValue?: number;
}

export const SmartSuggestionsModal: React.FC<SmartSuggestionsModalProps> = ({
  isOpen,
  onClose,
  onApplyOpportunityToCustomWeights,
  onApplySuggestion,
  liveQuotes = {},
  portfolioValue = 1250000
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [appliedTickers, setAppliedTickers] = useState<Record<string, boolean>>({});

  const applyFn = onApplySuggestion || onApplyOpportunityToCustomWeights || (() => {});

  if (!isOpen) return null;

  const filtered = INVESTMENT_OPPORTUNITIES.filter(
    op => selectedCategory === 'all' || op.category === selectedCategory
  );

  const handleSimulate = (op: InvestmentOpportunity) => {
    applyFn(op.ticker, op.portfolioImpact.recommendedAddPercent);
    setAppliedTickers(prev => ({ ...prev, [op.ticker]: true }));
    setTimeout(() => {
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn" id="smart-suggestions-modal">
      <div className="bg-[#fffdfa] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-stone-200 text-stone-900 flex flex-col">
        
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md text-slate-900 p-5 flex items-center justify-between border-b border-stone-200 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-300 text-slate-900 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-slate-700" />
              <span>Go Back</span>
            </button>
            <div className="h-4 w-px bg-stone-200 mx-1 hidden sm:block" />
            <div className="w-9 h-9 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-2xs">
              <Zap className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">Smart Investment Suggestions</h2>
                <span className="bg-stone-100 text-slate-900 border border-stone-300 text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-md shadow-2xs">
                  REAL-TIME MARKET SYNC
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Enhance returns, cash yield, or inflation protection with curated institutional assets
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="p-6 pb-2 flex flex-wrap items-center justify-between gap-3 border-b border-stone-100">
          <div className="text-xs text-slate-600 font-medium">
            Showing investments vetted against current ${(portfolioValue / 1000000).toFixed(2)}M portfolio
          </div>
          <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200">
            {[
              { id: 'all', label: 'All Assets' },
              { id: 'growth', label: 'Tech & AI Growth' },
              { id: 'yield', label: 'High Cash Yield' },
              { id: 'real_assets', label: 'Real Assets' },
              { id: 'defensive', label: 'Capital Preservation' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`text-xs px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-slate-900 text-white font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Cards */}
        <div className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(op => {
              const liveQ = liveQuotes[op.ticker];
              const price = liveQ ? liveQ.price : op.currentPrice;
              const chg = liveQ ? liveQ.changePercent : op.dailyChangePercent;
              const isApplied = appliedTickers[op.ticker];

              return (
                <div 
                  key={op.ticker}
                  className="bg-white border border-stone-200 rounded-2xl p-5 hover:border-slate-400 transition-all flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 bg-slate-900 text-white text-xs font-mono font-bold rounded-md">
                          {op.ticker}
                        </span>
                        <span className="text-xs font-bold text-slate-900">{op.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-slate-900">${price.toFixed(2)}</span>
                        <span className={`text-[10px] font-mono ml-1.5 font-bold ${chg >= 0 ? 'text-emerald-800' : 'text-rose-800'}`}>
                          {chg >= 0 ? '+' : ''}{chg.toFixed(2)}%
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-700 font-semibold mt-1">{op.categoryLabel}</p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{op.whyConsider}</p>

                    {/* Impact Matrix */}
                    <div className="mt-3 bg-stone-50 border border-stone-200 rounded-xl p-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Recommended</p>
                        <p className="text-sm font-bold text-slate-900">{op.portfolioImpact.recommendedAddPercent}%</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Return Impact</p>
                        <p className="text-sm font-bold text-emerald-800">+{op.portfolioImpact.returnIncreasePercent}%</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Sharpe Delta</p>
                        <p className="text-sm font-bold text-slate-900">+{op.portfolioImpact.sharpeDelta}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <button
                      onClick={() => handleSimulate(op)}
                      className={`w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isApplied 
                          ? 'bg-slate-900 text-white shadow-2xs' 
                          : 'bg-slate-900 hover:bg-slate-800 text-white shadow-2xs'
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>Simulated in Portfolio Sandbox!</span>
                        </>
                      ) : (
                        <>
                          <PlusCircle className="w-4 h-4" />
                          <span>Add {op.portfolioImpact.recommendedAddPercent}% {op.ticker} to Allocation Sandbox</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
