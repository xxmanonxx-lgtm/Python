import React from 'react';
import { DynamicShieldLogo } from './DynamicShieldLogo';
import { 
  ShieldCheck, 
  ArrowRight, 
  Cpu, 
  Database, 
  Target, 
  Scale, 
  LineChart 
} from 'lucide-react';
import { UniverseOption } from '../types/finance';

interface ExecutiveOverviewProps {
  universe: UniverseOption;
  onLaunchWorkbench: () => void;
  onOpenVerification: () => void;
  onOpenDataProvenance: () => void;
  onOpenCodeDownload: () => void;
  onOpenPresentationGuide: () => void;
}

export const ExecutiveOverview: React.FC<ExecutiveOverviewProps> = ({
  universe,
  onLaunchWorkbench,
  onOpenVerification,
  onOpenDataProvenance
}) => {
  return (
    <div className="space-y-8 animate-fadeIn" id="executive-overview-page">
      
      {/* HERO SECTION: Dynamic Moving Logo & Decision Statement */}
      <div className="relative overflow-hidden bg-white/95 border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-xs backdrop-blur-sm">
        
        {/* Subtle accent glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-stone-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Title, Mandate, and Core Question */}
          <div className="lg:col-span-8 space-y-5">
            
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-stone-100 border border-stone-300 text-slate-900 text-xs font-mono font-bold px-3 py-1 rounded-xl uppercase tracking-wider flex items-center gap-1.5 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-700" />
                QUANTITATIVE ASSET MANAGEMENT
              </span>
              <span className="bg-stone-50 border border-stone-200 text-slate-700 text-xs font-mono font-medium px-2.5 py-1 rounded-xl shadow-2xs">
                Verified against yFinance 2022–2026
              </span>
              <span className="bg-slate-900 text-white text-xs font-mono px-2.5 py-1 rounded-xl font-bold">
                Group 07
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight font-serif">
                {universe.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-2 font-normal leading-relaxed max-w-2xl font-sans">
                A quantitative portfolio optimization system engineered to protect a <strong className="text-slate-900 font-semibold">$1,000,000 liquid capital growth portfolio</strong> against catastrophic market drawdowns through convex diversification and crisis-alpha alternatives.
              </p>
            </div>

            {/* Core Decision Mandate Box */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4.5 space-y-2 shadow-2xs">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Target className="w-4 h-4 text-slate-700" />
                <span>Core Investor Decision Problem:</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic font-sans">
                "{universe.decisionProblem}"
              </p>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onLaunchWorkbench}
                className="flex items-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold shadow-xs transition-all cursor-pointer"
                id="btn-launch-workbench-hero"
              >
                <span>Open Optimization Workbench</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenDataProvenance}
                className="flex items-center gap-2 px-4 py-3 bg-stone-100 hover:bg-stone-200 text-slate-900 rounded-xl text-xs font-semibold transition-all border border-stone-300 cursor-pointer shadow-2xs"
                id="btn-open-provenance-hero"
              >
                <Database className="w-4 h-4 text-slate-700" />
                <span>yFinance Data Provenance</span>
              </button>

              <button
                onClick={onOpenVerification}
                className="flex items-center gap-2 px-4 py-3 bg-stone-100 hover:bg-stone-200 text-slate-900 rounded-xl text-xs font-semibold transition-all border border-stone-300 cursor-pointer shadow-2xs"
                id="btn-open-verification-hero"
              >
                <ShieldCheck className="w-4 h-4 text-slate-700" />
                <span>Independent Verification Audit</span>
              </button>
            </div>

          </div>

          {/* Right Column: Dynamic Gyroscope Moving Logo Card */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <div className="w-full bg-white border border-stone-200 rounded-3xl p-6 flex flex-col items-center text-center shadow-xs relative overflow-hidden">
              
              <div className="text-[11px] font-mono uppercase tracking-widest text-slate-700 mb-2 font-bold">
                Dynamic Frontier Engine
              </div>
              
              {/* Dynamic Animated Logo Canvas */}
              <div className="my-2 p-2">
                <DynamicShieldLogo size="hero" />
              </div>

              <div className="mt-2 space-y-1">
                <div className="text-xs font-bold text-slate-900 font-mono">
                  Convex 4-Asset Multi-Asset Orbit
                </div>
                <div className="text-[11px] text-slate-500 max-w-[240px] leading-snug">
                  Real-time covariance calculation with Ledoit-Wolf shrinkage matrix
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 w-full flex items-center justify-around text-[11px] font-mono text-slate-500">
                <span>Rf: 4.5%</span>
                <span className="text-slate-300">|</span>
                <span>Horizon: 4Y</span>
                <span className="text-slate-300">|</span>
                <span className="text-emerald-800 font-bold">100% Solvable</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 4 CORE PILLARS OF THE CRISIS SHIELD UNIVERSE */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight font-serif">The 4-Pillar Convex Portfolio Architecture</h2>
            <p className="text-xs text-slate-500">Why each security was selected to defeat simultaneous stock and bond drawdowns</p>
          </div>
          <span className="text-xs font-mono text-slate-900 bg-stone-100 border border-stone-300 px-3 py-1 rounded-xl shadow-2xs font-bold">
            Capital: $1,000,000 USD
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-2xs relative overflow-hidden hover:border-slate-400 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-800"></span>
                <span className="font-mono font-bold text-slate-900 text-base">SPY</span>
              </div>
              <span className="text-[11px] font-mono bg-stone-100 text-slate-900 border border-stone-300 px-2 py-0.5 rounded-md font-bold">
                Equities
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900">S&amp;P 500 ETF Trust</div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Provides the primary equity risk premium and long-term capital compounding engine.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Ann. Return: <strong className="text-emerald-800">12.4%</strong></span>
              <span>Vol: <strong className="text-slate-800">16.2%</strong></span>
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-2xs relative overflow-hidden hover:border-slate-400 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-700"></span>
                <span className="font-mono font-bold text-slate-900 text-base">TLT</span>
              </div>
              <span className="text-[11px] font-mono bg-stone-100 text-slate-900 border border-stone-300 px-2 py-0.5 rounded-md font-bold">
                Duration
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900">20+ Year Treasury Bond</div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Flight-to-safety duration hedge during classic deflationary equity liquidity shocks.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Ann. Return: <strong className="text-slate-800">4.2%</strong></span>
              <span>Vol: <strong className="text-slate-800">15.8%</strong></span>
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-2xs relative overflow-hidden hover:border-slate-400 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-600"></span>
                <span className="font-mono font-bold text-slate-900 text-base">GLD</span>
              </div>
              <span className="text-[11px] font-mono bg-stone-100 text-slate-900 border border-stone-300 px-2 py-0.5 rounded-md font-bold">
                Real Asset
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900">SPDR Gold Shares</div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Monetary debasement, stagflation, and geopolitical tail-risk protection.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Ann. Return: <strong className="text-emerald-800">8.9%</strong></span>
              <span>Vol: <strong className="text-slate-800">14.1%</strong></span>
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-2xs relative overflow-hidden hover:border-slate-400 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-900"></span>
                <span className="font-mono font-bold text-slate-900 text-base">DBMF</span>
              </div>
              <span className="text-[11px] font-mono bg-stone-100 text-slate-900 border border-stone-300 px-2 py-0.5 rounded-md font-bold">
                Crisis Alpha
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900">Managed Futures Trend</div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Dynamic trend-following replicating top CTAs; profits when stocks and bonds fall simultaneously.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Ann. Return: <strong className="text-emerald-800">8.6%</strong></span>
              <span>Vol: <strong className="text-slate-800">11.8%</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* QUANTITATIVE METHODOLOGY SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-900 uppercase">
            <Scale className="w-4 h-4 text-slate-700" />
            <span>1. Markowitz Convex Optimization</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-sans">
            Analytical derivation of the Efficient Frontier, Tangency Max Sharpe point, and Global Minimum Variance portfolio under bounded long-only constraints (<code className="font-mono text-slate-800 font-bold">0% ≤ w_i ≤ 35%</code>).
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-900 uppercase">
            <Cpu className="w-4 h-4 text-slate-700" />
            <span>2. Ledoit-Wolf Shrinkage</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-sans">
            Mitigates sample covariance error maximization by shrinking noisy empirical covariance towards a structured constant correlation target (<code className="font-mono text-slate-800 font-bold">κ(Σ) &lt; 150</code>).
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-900 uppercase">
            <LineChart className="w-4 h-4 text-slate-700" />
            <span>3. Tail-Risk &amp; Drawdown Audit</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-sans">
            Comprehensive stress testing across 2022 Stagflation, 2020 COVID Liquidity Shock, and 2008 GFC, validating 95% CVaR and downside capture ratios against the 1/N benchmark.
          </p>
        </div>
      </div>

      {/* QUICK WORKBENCH LAUNCH BAR */}
      <div className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-300 flex items-center justify-center text-slate-900 font-mono font-bold shadow-2xs">
            $1M
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 font-serif">Ready to inspect asset weights and stress tests?</div>
            <div className="text-xs text-slate-500 font-sans">Launch the interactive Markowitz frontier, custom weight sandbox, and correlation matrix</div>
          </div>
        </div>

        <button
          onClick={onLaunchWorkbench}
          className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2"
        >
          <span>Open Interactive Workbench</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
