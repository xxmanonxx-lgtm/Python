import React from 'react';
import { 
  Presentation, 
  Clock, 
  X, 
  Sparkles,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

interface PresentationGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupNumber: string;
}

export const PresentationGuideModal: React.FC<PresentationGuideModalProps> = ({
  isOpen,
  onClose,
  groupNumber
}) => {
  if (!isOpen) return null;

  const demoSlides = [
    {
      min: '0:00 - 2:00',
      speaker: 'Lead Advisor (Jack Sterling Scenario)',
      title: 'The Target Investor & Real Decision Context',
      script: 'Establish who this portal is for (HNW Principal Jack Sterling, $1.25M tech liquidity) and frame the precise strategic allocation dilemma: "How to allocate across global asset classes to guarantee 7.5% target return while protecting capital against 2022-style stagflation and correlation shocks."',
      keyTip: 'Open with the client need and interactive video briefing, not with dry equations.'
    },
    {
      min: '2:00 - 4:30',
      speaker: 'Quantitative Lead',
      title: 'Data Provenance & Cleaning Pipeline',
      script: 'Showcase the live Yahoo Finance & FRED pipeline. Highlight non-synchronous calendar holiday alignment (ffill), adjusted close series, and why sample covariance is prone to noise without Ledoit-Wolf shrinkage.',
      keyTip: 'Show the Data Provenance tab and download button to demonstrate empirical rigor.'
    },
    {
      min: '4:30 - 7:30',
      speaker: 'Portfolio Strategist',
      title: 'Live Decision Walkthrough & Markowitz vs 1/N Benchmark',
      script: 'Walk through the live optimization: Compare Max Sharpe against 1/N equal weight. Point to the Efficient Frontier, Capital Allocation Line, and risk contribution bars (ERC). Show how adding 15% DBMF managed futures trend and gold cuts peak drawdown from -24.8% to -8.2%.',
      keyTip: 'Adjust custom weights live in the Weight Sandbox to prove interactive reactivity.'
    },
    {
      min: '7:30 - 10:00',
      speaker: 'Risk & Verification Lead',
      title: 'Independent Verification & Defensible Recommendation',
      script: 'Open the Verification Panel to show independent arithmetic check (w^T Σ w vs realized daily series std dev), condition number κ(Σ), and 2008 / 2022 stress testing. Conclude with the final executive recommendation and honest model limitations.',
      keyTip: 'Conclude with high conviction on the final portfolio recommendation.'
    }
  ];

  const qaPrep = [
    {
      q: '"Why not just use unconstrained Markowitz optimization?"',
      a: 'Unconstrained Markowitz is an "error maximizer" (Michaud 1989). When expected returns have estimation errors, the solver places extreme bets on assets with highest estimation error. We strictly solved this with a 35% concentration constraint and Ledoit-Wolf shrinkage.'
    },
    {
      q: '"How does your pipeline handle missing data during market holidays?"',
      a: 'Different asset classes follow different exchange calendars. We align date indices, apply forward fill (ffill) across holiday gaps, and discard any residual edge Naans to prevent lookahead bias.'
    },
    {
      q: '"How did your team independently verify your outputs?"',
      a: 'We built a dedicated independent verification module that recalculates portfolio volatility from scratch using empirical daily series standard deviation and compares it to matrix multiplication, confirming exact agreement to 10^-4 precision.'
    },
    {
      q: '"What makes your portfolio conclusion vulnerable?"',
      a: 'A structural macro regime shift where historical covariance non-stationarity spikes all asset correlations to +1.0, or extreme black-swan tail events beyond Gaussian parametric distribution.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn" id="presentation-guide-modal-backdrop">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-200 text-slate-900 flex flex-col" id="presentation-guide-modal-content">
        
        {/* Header */}
        <div className="sticky top-0 bg-slate-50 text-slate-900 p-5 flex items-center justify-between border-b border-slate-200 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Go Back</span>
            </button>
            <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />
            <div className="w-9 h-9 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
              <Presentation className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold font-serif">10-Minute Demo Guide &amp; Technical Q&amp;A Defense</h2>
                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-md">
                  DEMO SCRIPT
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Step-by-step role distribution, slide script, and anticipated faculty questions for {groupNumber}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          
          {/* Submission Guidelines Note */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 leading-relaxed font-sans">
              <span className="font-bold text-sm block text-slate-900 mb-0.5 font-serif">Presentation Framework:</span>
              <ul className="list-disc pl-4 mt-1 space-y-1 text-slate-600">
                <li><strong>Format:</strong> 10-minute live demonstration of one realistic decision (Client Jack Sterling) + 5-minute technical Q&amp;A.</li>
                <li><strong>Focus:</strong> Interactive video engagement, empirical frontier optimization, and stress testing.</li>
              </ul>
            </div>
          </div>

          {/* 10-Minute Demo Timeline & Team Roles */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600">RUN OF SHOW</span>
              <span className="text-xs font-bold text-slate-900 font-serif">10-Minute Live Presentation &amp; Member Roles</span>
            </div>

            <div className="space-y-3">
              {demoSlides.map((slide, idx) => (
                <div key={idx} className="border border-slate-200 rounded-2xl p-4 bg-slate-50 hover:border-slate-300 transition-all shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="bg-blue-100 text-blue-800 text-[11px] font-bold px-2.5 py-0.5 rounded-lg font-mono">
                        {slide.min}
                      </span>
                      <span className="text-xs font-bold text-slate-900 font-serif">{slide.title}</span>
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      {slide.speaker}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-sans">
                    {slide.script}
                  </p>

                  <div className="mt-2.5 bg-white border border-slate-200 rounded-xl px-3 py-2 text-[11px] text-blue-700 font-medium flex items-center gap-1.5 font-sans">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span><strong>Presenter Tip:</strong> {slide.keyTip}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Minute Technical Q&A Defense */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">DEFENSE PROTOCOL</span>
              <span className="text-xs font-bold text-slate-900 font-serif">5-Minute Technical Q&amp;A Faculty Rebuttals</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {qaPrep.map((qa, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-2xs">
                  <h4 className="text-xs font-bold text-slate-900 mb-2 flex items-start gap-1.5 font-sans">
                    <ChevronRight className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{qa.q}</span>
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed pl-5 font-sans">
                    {qa.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-600 font-mono">
            Demo Guide Ready for Client Pitch &amp; Defense
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
