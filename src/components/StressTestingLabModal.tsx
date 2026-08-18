import React from 'react';
import { X, ArrowLeft, Clock, ShieldCheck } from 'lucide-react';
import { StressScenario } from '../types/finance';

export interface StressTestingLabModalProps {
  scenarios: StressScenario[];
  isOpen: boolean;
  onClose: () => void;
  onLaunchWorkbench?: () => void;
}

export const StressTestingLabModal: React.FC<StressTestingLabModalProps> = ({
  scenarios,
  isOpen,
  onClose,
  onLaunchWorkbench = () => {}
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn" id="stress-testing-lab-modal">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-5xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Go Back</span>
            </button>
            <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold px-2.5 py-0.5 rounded-md uppercase font-mono">
                CRISIS STRESS-TESTING LAB
              </span>
              <span className="text-xs text-slate-500 hidden sm:inline">Empirical Tail-Risk Simulations</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-900 font-serif">
              Forensic Market Crash Simulations
            </h2>
            <p className="text-sm text-slate-600 font-sans">
              Comparing how the Crisis Tail-Risk Shield (Max Sharpe) performed versus traditional 100% Equity (SPY) and 60/40 Equal Weight portfolios during major macroeconomic liquidity shocks.
            </p>
          </div>

          {/* Scenario Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {scenarios.map(sc => (
              <div key={sc.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4 shadow-2xs">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 font-mono">
                      {sc.period}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {sc.recoveryMonths} mo recovery
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 font-serif">{sc.name}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{sc.description}</p>
                  </div>

                  {/* Drawdown Metrics Comparison */}
                  <div className="space-y-2 pt-2 border-t border-slate-200 font-mono text-xs">
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Equal Weight (60/40):</span>
                      <span className="font-bold text-rose-600">{sc.maxDrawdownEqualWeight}%</span>
                    </div>
                    <div className="flex justify-between items-center bg-blue-100/60 p-2 rounded-xl border border-blue-200">
                      <span className="font-bold text-blue-900 font-sans">Crisis Shield (Max Sharpe):</span>
                      <span className="font-extrabold text-blue-700">{sc.maxDrawdownMaxSharpe}%</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Minimum Volatility:</span>
                      <span className="font-bold text-emerald-700">{sc.maxDrawdownMinVol}%</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white border border-slate-200/80 rounded-xl text-xs text-slate-700 leading-snug">
                  <strong className="text-slate-900">Key Takeaway:</strong> {sc.keyTakeaway}
                </div>
              </div>
            ))}
          </div>

          {/* Institutional Findings Banner */}
          <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-blue-950 font-serif">
                  Empirical Conclusion: Asymmetric Tail-Risk Convexity
                </h4>
                <p className="text-xs text-blue-800 mt-0.5 leading-relaxed">
                  During 2022's historic -18.2% equity crash and -31.2% long Treasury rout, the Crisis Shield limited drawdown to only <strong>-2.8%</strong> due to DBMF's managed futures trend generation (+21.5%).
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onLaunchWorkbench();
              }}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all whitespace-nowrap cursor-pointer"
            >
              Test Weights in Workbench
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            Close Lab
          </button>
        </div>

      </div>
    </div>
  );
};
