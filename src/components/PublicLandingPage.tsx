import React, { useState } from 'react';
import { 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight, 
  Sparkles, 
  DollarSign, 
  Activity, 
  CheckCircle2, 
  PlusCircle, 
  Layers, 
  Lock, 
  PieChart, 
  BarChart3, 
  Zap, 
  Flame,
  Globe,
  Sliders,
  ChevronRight
} from 'lucide-react';
import { LiveMarketQuote, InvestmentOpportunity } from '../types/finance';
import { INVESTMENT_OPPORTUNITIES } from '../data/investmentOpportunities';
import { CLIENT_PERSONAS } from '../data/clientPersonas';
import { DynamicShieldLogo } from './DynamicShieldLogo';
import { INITIAL_LIVE_QUOTES } from '../services/liveMarketData';

export interface PublicLandingPageProps {
  liveQuotes?: Record<string, LiveMarketQuote>;
  onLaunchPortal?: (clientId?: string) => void;
  onNavigateToPortal?: (clientId?: string) => void;
  onLaunchWorkbench?: () => void;
  onNavigateToWorkbench?: () => void;
  onOpenSuggestions?: () => void;
  onOpenTranslator?: () => void;
  onOpenStressLab?: () => void;
  onSelectInvestmentSuggestion?: (item: InvestmentOpportunity) => void;
}

export const PublicLandingPage: React.FC<PublicLandingPageProps> = ({
  liveQuotes = INITIAL_LIVE_QUOTES,
  onLaunchPortal,
  onNavigateToPortal,
  onLaunchWorkbench,
  onNavigateToWorkbench,
  onOpenSuggestions,
  onOpenTranslator,
  onOpenStressLab,
  onSelectInvestmentSuggestion
}) => {
  const handlePortal = onLaunchPortal || onNavigateToPortal || (() => {});
  const handleWorkbench = onLaunchWorkbench || onNavigateToWorkbench || (() => {});
  const [portfolioSize, setPortfolioSize] = useState<number>(1250000);
  const [selectedTab, setSelectedTab] = useState<'all' | 'growth' | 'yield' | 'real_assets'>('all');

  // Interactive calculations based on slider
  const expectedReturnRate = 0.087;
  const annualGain = Math.round(portfolioSize * expectedReturnRate);
  const crisisSavedAmount = Math.round(portfolioSize * (0.35 - 0.082)); // difference vs 35% standard crash

  const filteredOpportunities = INVESTMENT_OPPORTUNITIES.filter(
    op => selectedTab === 'all' || op.category === selectedTab
  );

  return (
    <div className="space-y-8 animate-fadeIn text-slate-800 pb-12" id="public-landing-page">
      
      {/* 1. HERO BANNER: Elegant Light Canvas with Dark High-Contrast Accents */}
      <div className="relative overflow-hidden bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-stone-200">
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-8 space-y-4">
            
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-slate-900 text-white text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                LIVE QUANTITATIVE ENGINE
              </span>
              <span className="bg-stone-100 text-slate-900 text-xs font-mono px-3 py-1 rounded-full border border-stone-300 shadow-2xs font-semibold">
                Real-Time Market Synchronized
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight font-serif">
              Protect &amp; Compound Wealth With <span className="text-slate-950 underline decoration-amber-600/40 decoration-4">Institutional Precision</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Modern Markowitz convex optimization engineered for private wealth and institutional mandates. Cut tail-risk in half during liquidity shocks while capturing market upside in real time.
            </p>

            {/* Quick CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => handlePortal()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-xs transition-all cursor-pointer"
                id="landing-btn-enter-portal"
              >
                <span>Enter Client Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleWorkbench}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-300 text-slate-900 text-sm font-bold transition-all cursor-pointer shadow-2xs"
                id="landing-btn-enter-workbench"
              >
                <Sliders className="w-4 h-4 text-slate-700" />
                <span>Open Quant Workbench</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-200 max-w-xl">
              <div>
                <p className="text-[11px] font-mono text-slate-500 uppercase font-semibold">Max Drawdown</p>
                <p className="text-xl sm:text-2xl font-bold font-mono text-emerald-800">-8.2%</p>
                <p className="text-[10px] text-slate-500">vs. -35% stock market</p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-slate-500 uppercase font-semibold">Sharpe Ratio</p>
                <p className="text-xl sm:text-2xl font-bold font-mono text-slate-900">0.86</p>
                <p className="text-[10px] text-slate-500">2x traditional 60/40</p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-slate-500 uppercase font-semibold">Expected Return</p>
                <p className="text-xl sm:text-2xl font-bold font-mono text-amber-800">8.7% p.a.</p>
                <p className="text-[10px] text-slate-500">Net of volatility drag</p>
              </div>
            </div>

          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-stone-50 rounded-2xl border border-stone-200 shadow-xs text-center">
            <DynamicShieldLogo size="hero" theme="light" />
            <p className="text-xs font-mono text-slate-900 font-bold mt-2">
              CRISIS TAIL-RISK SHIELD
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5 font-mono">
              SPY • TLT • GLD • DBMF
            </p>
          </div>

        </div>
      </div>

      {/* 2. REAL-TIME LIVE MARKET DATA TICKER */}
      <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping"></span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              LIVE MARKET ASSET PRICES &amp; LIQUIDITY
            </span>
            <span className="bg-stone-100 text-slate-900 border border-stone-300 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">
              REAL-TIME SYNC
            </span>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            Updated: {liveQuotes['SPY']?.lastUpdated || 'Live market feed'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {Object.values(liveQuotes).map((q) => {
            const isPos = q.changePercent >= 0;
            return (
              <div 
                key={q.ticker} 
                className="bg-stone-50 border border-stone-200 rounded-2xl p-2.5 hover:border-slate-400 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-900">{q.ticker}</span>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                    isPos ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                  }`}>
                    {isPos ? '+' : ''}{q.changePercent.toFixed(2)}%
                  </span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-sm font-mono font-bold text-slate-900">${q.price.toFixed(2)}</span>
                </div>
                <div className="text-[10px] text-slate-500 truncate mt-0.5">
                  {q.assetClass}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. INTERACTIVE PORTFOLIO IMPACT ESTIMATOR */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-700" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                INSTANT WEALTH IMPACT ESTIMATOR
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif">
              See How Much Wealth You Protect &amp; Compound
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Drag the slider to match your portfolio size. See projected annual income and the dollar buffer saved during market drops.
            </p>

            {/* Slider Control */}
            <div className="pt-3 space-y-2">
              <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                <span>Select Your Portfolio Capital:</span>
                <span className="text-lg font-mono text-slate-950">${portfolioSize.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="250000"
                max="5000000"
                step="50000"
                value={portfolioSize}
                onChange={(e) => setPortfolioSize(Number(e.target.value))}
                className="w-full h-2.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>$250,000</span>
                <span>$1,250,000 (Baseline)</span>
                <span>$5,000,000+</span>
              </div>
            </div>
          </div>

          {/* Impact Cards with Rich Dark High-Contrast Tones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:w-96">
            <div className="bg-stone-50 border border-stone-300 rounded-2xl p-5 shadow-xs">
              <p className="text-xs font-mono uppercase font-bold text-slate-700">Projected Annual Gain</p>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-slate-950 mt-1">
                +${annualGain.toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-600 mt-1">
                At 8.70% annualized return with low volatility drag
              </p>
            </div>

            <div className="bg-stone-50 border border-stone-300 rounded-2xl p-5 shadow-xs">
              <p className="text-xs font-mono uppercase font-bold text-slate-700">Capital Saved in Crash</p>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-emerald-900 mt-1">
                +${crisisSavedAmount.toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-600 mt-1">
                Preserved during severe bear market drawdowns
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 4. SMART INVESTMENT SUGGESTIONS BASED ON REAL MARKET DATA */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-700" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                MARKET OPPORTUNITIES &amp; EXPANSION SUGGESTIONS
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mt-1 font-serif">
              Recommended Investments to Elevate Your Portfolio
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Curated assets with calculated marginal return impact, yield boosters, and inflation protection based on real-time market metrics.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-2xl border border-stone-200">
            {(['all', 'growth', 'yield', 'real_assets'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                  selectedTab === tab 
                    ? 'bg-slate-900 text-white font-bold shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'all' ? 'All (8)' :
                 tab === 'growth' ? 'AI & Growth' :
                 tab === 'yield' ? 'High Yield' : 'Real Assets'}
              </button>
            ))}
          </div>
        </div>

        {/* Opportunities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredOpportunities.map((item) => (
            <div 
              key={item.ticker}
              className="bg-stone-50 border border-stone-200 rounded-2xl p-5 hover:shadow-md hover:border-slate-400 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-slate-900 text-white text-xs font-mono font-bold rounded-md">
                    {item.ticker}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-900">
                    ${item.currentPrice.toFixed(2)}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 mt-2 line-clamp-1">{item.name}</h3>
                <p className="text-[11px] text-slate-600 font-semibold">{item.categoryLabel}</p>

                <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">
                  {item.whyConsider}
                </p>

                {/* Quantitative Impact Box */}
                <div className="mt-3 bg-white border border-stone-200 rounded-xl p-2.5 space-y-1 text-[11px] font-mono">
                  <div className="flex justify-between text-slate-600">
                    <span>Expected Return:</span>
                    <span className="font-bold text-emerald-800">{(item.expectedAnnualReturn * 100).toFixed(1)}% p.a.</span>
                  </div>
                  {item.dividendYield ? (
                    <div className="flex justify-between text-slate-600">
                      <span>Dividend Yield:</span>
                      <span className="font-bold text-amber-800">{item.dividendYield.toFixed(2)}%</span>
                    </div>
                  ) : (
                    <div className="flex justify-between text-slate-600">
                      <span>Volatility (Risk):</span>
                      <span className="font-bold text-slate-900">{(item.volatility * 100).toFixed(1)}%</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Sharpe Delta:</span>
                    <span className="font-bold text-emerald-800">{item.portfolioImpact.sharpeDelta > 0 ? '+' : ''}{item.portfolioImpact.sharpeDelta}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-4 pt-3 border-t border-stone-200">
                <button
                  onClick={() => {
                    if (onSelectInvestmentSuggestion) {
                      onSelectInvestmentSuggestion(item);
                    } else {
                      handleWorkbench();
                    }
                  }}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Simulate in Portfolio</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* 5. CLIENT INVESTOR PERSONAS (1-CLICK DIRECT ACCESS) */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-slate-900" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                INVESTOR PORTAL DIRECT ACCESS
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mt-1 font-serif">
              Select Your Investor Profile
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CLIENT_PERSONAS.map((client) => (
            <div
              key={client.id}
              onClick={() => handlePortal(client.id)}
              className="bg-stone-50 border border-stone-200 hover:border-slate-400 hover:shadow-md p-5 rounded-2xl transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 bg-slate-900 text-white rounded-md">
                    ${(client.portfolioValue / 1000000).toFixed(2)}M Portfolio
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-3">{client.name}</h3>
                <p className="text-xs text-slate-600 font-semibold">{client.role} • {client.companyOrAffiliation}</p>

                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {client.investmentPolicySummary || client.primaryObjective}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500">Risk Profile:</span>
                <span className="font-bold text-slate-900">{client.riskTolerance}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
