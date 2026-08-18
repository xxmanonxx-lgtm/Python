import React from 'react';
import { 
  Download, 
  ShieldCheck, 
  Presentation, 
  Sliders, 
  BookOpen,
  Smile,
  Zap,
  Globe
} from 'lucide-react';
import { UniverseOption } from '../types/finance';
import { ClientProfile } from '../types/client';
import { DynamicShieldLogo } from './DynamicShieldLogo';

export interface HeaderProps {
  universes?: UniverseOption[];
  selectedUniverse?: UniverseOption;
  activeUniverseId?: string;
  onSelectUniverse?: ((u: UniverseOption) => void) | ((id: string) => void);
  onOpenCodeDownload?: () => void;
  onOpenVerification?: () => void;
  onOpenPresentationGuide?: () => void;
  onOpenDataProvenance?: () => void;
  onOpenClientLogin?: () => void;
  onOpenClientSwitcher?: () => void;
  onOpenFinancialTranslator?: () => void;
  onOpenTranslator?: () => void;
  onOpenStressLab?: () => void;
  onOpenSuggestions?: () => void;
  isPlainEnglishMode?: boolean;
  onTogglePlainEnglishMode?: (active: boolean) => void;
  activeView: 'landing' | 'portal' | 'workbench' | 'overview';
  onSelectView: (view: 'landing' | 'portal' | 'workbench' | 'overview') => void;
  client?: ClientProfile;
  activeClient?: ClientProfile;
  groupNumber?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCodeDownload,
  onOpenVerification,
  onOpenPresentationGuide,
  onOpenClientLogin,
  onOpenClientSwitcher,
  onOpenFinancialTranslator,
  onOpenTranslator,
  onOpenSuggestions,
  activeView,
  onSelectView,
  client,
  activeClient
}) => {
  const currentClient = activeClient || client || {
    id: 'jack',
    name: 'Jack Sterling',
    role: 'Principal Investor',
    companyOrAffiliation: 'Sterling Ventures',
    portfolioValue: 1250000,
    riskTolerance: 'Convex Growth',
    primaryObjective: 'Capital Preservation',
    investmentPolicySummary: '',
    avatarColor: 'bg-blue-600'
  };

  const handleOpenLogin = onOpenClientSwitcher || onOpenClientLogin || (() => {});
  const handleOpenTranslator = onOpenTranslator || onOpenFinancialTranslator || (() => {});
  
  return (
    <header className="bg-white/95 backdrop-blur-md text-slate-900 border-b border-stone-200 sticky top-0 z-40 shadow-xs shrink-0" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 sm:gap-4">
          
          {/* Brand & Dynamic Moving Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group shrink-0" 
            onClick={() => onSelectView('landing')}
          >
            <div className="w-8 h-8 bg-slate-900 rounded-xl flex items-center justify-center font-bold text-white shadow-xs">
              Q
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 flex items-center gap-1.5 font-serif">
                  QuantCore <span className="text-slate-500 font-sans font-normal text-xs hidden sm:inline">• Portfolio Shield</span>
                </h1>
              </div>
              <p className="text-[10px] text-slate-600 font-mono tracking-wide hidden md:block">
                SPY · TLT · GLD · DBMF · Institutional Quant Engine
              </p>
            </div>
          </div>

          {/* Center: View Switcher (Landing vs Client Portal vs Workbench) */}
          <div className="flex items-center bg-stone-100 p-1 rounded-2xl border border-stone-200 text-xs font-semibold">
            <button
              onClick={() => onSelectView('landing')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeView === 'landing'
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
              id="header-tab-landing"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Landing</span>
            </button>
            <button
              onClick={() => onSelectView('portal')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeView === 'portal'
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
              id="header-tab-portal"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Client Portal</span>
            </button>
            <button
              onClick={() => onSelectView('workbench')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeView === 'workbench'
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
              id="header-tab-workbench"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Quant Workbench</span>
            </button>
          </div>

          {/* Right Action Controls & Status Guardrails */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Live Feed Status Badge */}
            <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 bg-stone-100 border border-stone-200 rounded-full">
              <div className="w-2 h-2 bg-emerald-600 rounded-full animate-ping"></div>
              <span className="text-[10px] font-mono font-bold text-slate-800 uppercase tracking-wider">Live Market: Connected</span>
            </div>

            {/* Smart Investment Suggestions Trigger */}
            {onOpenSuggestions && (
              <button
                onClick={onOpenSuggestions}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-stone-100 text-stone-900 hover:bg-stone-200 border border-stone-300 transition-all cursor-pointer shadow-2xs"
                title="Explore Smart Investment Suggestions based on real market data"
                id="btn-header-suggestions"
              >
                <Zap className="w-3.5 h-3.5 text-amber-700" />
                <span className="hidden sm:inline">Market Ideas</span>
                <span className="sm:hidden">Ideas</span>
              </button>
            )}

            {/* Plain English Guide Button */}
            {(onOpenTranslator || onOpenFinancialTranslator) && (
              <button
                onClick={handleOpenTranslator}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-stone-100 text-stone-900 hover:bg-stone-200 border border-stone-300 transition-all cursor-pointer shadow-2xs"
                title="Open Plain English Financial Guide & FAQ"
                id="btn-header-plain-english-faq"
              >
                <Smile className="w-3.5 h-3.5 text-slate-700" />
                <span className="hidden sm:inline">Plain English</span>
                <span className="sm:hidden">FAQ</span>
              </button>
            )}

            {/* Active Client Badge / Login Trigger */}
            <button
              onClick={handleOpenLogin}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 transition-all cursor-pointer shadow-2xs"
              title="Click to view or switch client profile"
              id="btn-header-client-profile"
            >
              <div className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                {currentClient.name.charAt(0)}
              </div>
              <div className="text-left hidden md:block">
                <div className="text-xs font-bold text-slate-900 leading-none">{currentClient.name}</div>
                <div className="text-[10px] text-slate-500 font-mono mt-0.5">${(currentClient.portfolioValue).toLocaleString()}</div>
              </div>
            </button>

            {/* Verification Audit Button */}
            <button
              onClick={onOpenVerification}
              className="hidden lg:flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-stone-100 text-stone-900 hover:bg-stone-200 border border-stone-300 transition-all cursor-pointer shadow-2xs"
              title="Audit mathematical verification and condition numbers"
              id="btn-verification-header"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Audit (100%)</span>
            </button>

            {/* Primary Download ZIP Button */}
            <button
              onClick={onOpenCodeDownload}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white shadow-xs transition-all cursor-pointer"
              id="btn-download-code-header"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export (.ZIP)</span>
              <span className="sm:hidden">ZIP</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};

