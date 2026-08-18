import React, { useState } from 'react';
import { 
  X, 
  ArrowLeft, 
  Sparkles, 
  Shield, 
  TrendingUp, 
  DollarSign, 
  CheckCircle2, 
  Smile,
  HelpCircle
} from 'lucide-react';

export interface FinancialTranslatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  clientName?: string;
  portfolioValue?: number;
}

export const FinancialTranslatorModal: React.FC<FinancialTranslatorModalProps> = ({
  isOpen,
  onClose,
  clientName = 'Jack Sterling',
  portfolioValue = 1250000
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'basics' | 'portfolio' | 'safety' | 'practical'>('basics');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const faqs = [
    {
      category: 'basics' as const,
      question: 'What is "Sharpe Ratio" in plain English?',
      metaphor: 'Miles Per Gallon (MPG) for your money',
      answer: 'The Sharpe Ratio measures how much profit you get for the risk and bumps you have to endure. A higher score (above 0.8) means you are getting maximum return with minimum stress.',
      keyTakeaway: 'Your recommended portfolio score is 0.86 — significantly higher than a standard portfolio (0.42).'
    },
    {
      category: 'basics' as const,
      question: 'What is "Volatility" and why should I care?',
      metaphor: 'The bumpiness of the highway ride',
      answer: 'Volatility is simply how wildly an investment’s price bounces up and down day to day. Low volatility means a calm, smooth journey where you can sleep peacefully at night.',
      keyTakeaway: 'We keep volatility around ~8.9%, compared to ~18.2% for pure stocks, cutting your emotional stress in half.'
    },
    {
      category: 'basics' as const,
      question: 'What is "Maximum Drawdown"?',
      metaphor: 'The deepest pothole on the road',
      answer: 'Drawdown is the biggest drop from peak to valley before your money recovers. If your account drops from $1,250,000 to $1,150,000 during a bad month, that is an 8% drawdown.',
      keyTakeaway: 'Your portfolio’s worst historical dip is capped at -8.2% vs. -24.8% for traditional balanced funds and -50% for all-stock funds.'
    },
    {
      category: 'portfolio' as const,
      question: 'Why don’t I just put all $1,250,000 in the S&P 500 or Apple/Nvidia?',
      metaphor: 'Carrying all your eggs in one fragile basket',
      answer: 'While tech stocks can climb fast during boom years, they also experience severe -30% to -50% drops (like in 2000, 2008, and 2022). Recovering from a 50% loss requires a 100% gain just to get back to even.',
      keyTakeaway: 'We keep 35% in US stocks for steady growth, while shielding the remaining 65% with shock-absorbing assets.'
    },
    {
      category: 'portfolio' as const,
      question: 'What is Managed Futures (DBMF) and how does it make money?',
      metaphor: 'An automatic emergency brake that also generates profit',
      answer: 'Managed Futures is a computer-driven strategy that follows macro market trends. When stock markets or bond markets plummet, it automatically bets on downward trends or commodities, making money during market panics (+21.5% in 2022).',
      keyTakeaway: 'It acts as an independent crisis parachute that doesn’t rely on stocks going up.'
    },
    {
      category: 'portfolio' as const,
      question: 'Why do I own Gold (GLD) if it doesn’t pay dividends?',
      metaphor: 'An indestructible insurance policy against inflation',
      answer: 'Gold has preserved buying power for over 3,000 years. When governments print money or living costs skyrocket, gold tends to rise sharply, protecting your purchasing power.',
      keyTakeaway: '20% in gold ensures your $1,250,000 retains its real-world purchasing power for homes, travel, and lifestyle.'
    },
    {
      category: 'safety' as const,
      question: 'What happens to my $1,250,000 if a 2008 or 2020 crash happens tomorrow?',
      metaphor: 'Multi-layer airbags deploying instantly',
      answer: 'Because your investments are split across Stocks, Bonds, Gold, and Managed Futures, when stocks crash, your bonds, gold, and trend-following assets cushion the blow. Your estimated drawdown is capped at ~8%, preserving over $1,147,000 of your capital.',
      keyTakeaway: 'You avoid the panic-selling trap that wipes out unprepared investors.'
    },
    {
      category: 'practical' as const,
      question: 'Can I withdraw my money if I need cash quickly?',
      metaphor: '100% liquid, daily bank-level accessibility',
      answer: 'Yes, 100% of your funds are invested in the world’s most liquid Exchange Traded Funds (ETFs) traded on the New York Stock Exchange. You can sell any amount on any business day and have cash in your bank in 1–2 days with zero lockup fees.',
      keyTakeaway: 'Zero lockup periods, zero hidden exit penalties, complete transparency.'
    },
    {
      category: 'practical' as const,
      question: 'How much money am I expected to make each year?',
      metaphor: 'Healthy, compounding annual harvest',
      answer: 'The recommended portfolio is modeled to deliver ~8.7% expected annualized return. On a $1,250,000 portfolio, that is approximately ~$108,750 per year in projected growth and cash distributions.',
      keyTakeaway: 'Comfortably achieves your 7.5% mandate while protecting your principal.'
    }
  ];

  const filteredFaqs = faqs.filter(f => {
    const matchesCat = activeCategory === 'all' || f.category === activeCategory;
    const matchesSearch = searchTerm === '' || 
      f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.metaphor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn" id="financial-translator-modal-backdrop">
      <div className="bg-[#fffdfa] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-stone-200 text-slate-900 flex flex-col" id="financial-translator-modal-content">
        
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
              <Smile className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold font-serif">Plain English Financial Guide</h2>
                <span className="bg-stone-100 text-slate-900 border border-stone-300 text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-md shadow-2xs">
                  No Jargon
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Simple, honest explanations of how your ${portfolioValue.toLocaleString()} is managed and protected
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

        <div className="p-6 space-y-6 overflow-y-auto">
          
          {/* Quick 3-Pillar Summary Banner for Non-Financial Clients */}
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                The 3 Fundamentals of Your Strategy (In 30 Seconds)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="bg-white rounded-xl p-3.5 border border-stone-200 shadow-2xs">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-1 font-serif">
                  <TrendingUp className="w-4 h-4 text-slate-700" />
                  <span>1. Steady Growth</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Your money is invested in the 500 strongest companies to target <strong>~8.7% annual growth</strong> (~$108k/year).
                </p>
              </div>

              <div className="bg-white rounded-xl p-3.5 border border-stone-200 shadow-2xs">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-1 font-serif">
                  <Shield className="w-4 h-4 text-slate-700" />
                  <span>2. Crisis Parachute</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Gold &amp; Managed Futures protect you from crashes, capping worst-case drops to <strong>-8.2%</strong> (vs -25% to -50% elsewhere).
                </p>
              </div>

              <div className="bg-white rounded-xl p-3.5 border border-stone-200 shadow-2xs">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-1 font-serif">
                  <DollarSign className="w-4 h-4 text-slate-700" />
                  <span>3. Total Liquidity</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  <strong>Zero lockups.</strong> All ${portfolioValue.toLocaleString()} can be converted to cash within 1 business day whenever you want.
                </p>
              </div>

            </div>
          </div>

          {/* Category Tabs & Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 bg-stone-100 p-1 rounded-2xl border border-stone-200 text-xs">
              <button
                onClick={() => setActiveCategory('basics')}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeCategory === 'basics'
                    ? 'bg-slate-900 text-white shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Key Terms &amp; Concepts
              </button>
              <button
                onClick={() => setActiveCategory('portfolio')}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeCategory === 'portfolio'
                    ? 'bg-slate-900 text-white shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Why These 4 Assets?
              </button>
              <button
                onClick={() => setActiveCategory('safety')}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeCategory === 'safety'
                    ? 'bg-slate-900 text-white shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Safety &amp; Crashes
              </button>
              <button
                onClick={() => setActiveCategory('practical')}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeCategory === 'practical'
                    ? 'bg-slate-900 text-white shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Access &amp; Cash Flow
              </button>
            </div>

            <input
              type="text"
              placeholder="Search plain explanations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 font-sans shadow-2xs"
            />
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => (
              <div 
                key={idx}
                className="border border-stone-200 rounded-2xl p-5 bg-white hover:border-slate-400 transition-all shadow-2xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-stone-100 text-slate-900 text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded-md border border-stone-200">
                        Metaphor
                      </span>
                      <span className="text-xs font-semibold text-slate-700 italic">
                        "{faq.metaphor}"
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 font-serif">
                      {faq.question}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed font-sans pl-1">
                  {faq.answer}
                </p>

                <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 flex items-start gap-2 text-[11px] text-slate-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span><strong>What this means for {clientName}:</strong> {faq.keyTakeaway}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-6 py-4 border-t border-stone-200 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-mono">
            Clear, transparent answers for private clients
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-2xs transition-colors cursor-pointer"
          >
            Got it, Back to Portfolio
          </button>
        </div>

      </div>
    </div>
  );
};
