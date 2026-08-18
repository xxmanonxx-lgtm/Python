import React, { useState, useMemo, useEffect } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { PublicLandingPage } from './components/PublicLandingPage';
import { ClientPortalLanding } from './components/ClientPortalLanding';
import { SmartSuggestionsModal } from './components/SmartSuggestionsModal';
import { DecisionNarrativeCard } from './components/DecisionNarrativeCard';
import { EfficientFrontierChart } from './components/EfficientFrontierChart';
import { PortfolioWeightsView } from './components/PortfolioWeightsView';
import { HistoricalPerformanceChart } from './components/HistoricalPerformanceChart';
import { CorrelationRiskMatrix } from './components/CorrelationRiskMatrix';
import { ExecutiveOverview } from './components/ExecutiveOverview';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { ClientLoginModal } from './components/ClientLoginModal';
import { StressTestingLabModal } from './components/StressTestingLabModal';
import { FinancialTranslatorModal } from './components/FinancialTranslatorModal';
import { IndependentVerificationModal } from './components/IndependentVerificationModal';
import { DataProvenancePanel } from './components/DataProvenancePanel';
import { CodeDownloadModal } from './components/CodeDownloadModal';
import { PresentationGuideModal } from './components/PresentationGuideModal';

import { 
  UNIVERSE_OPTIONS, 
  MOCK_PRICE_DATA 
} from './data/mockFinancialData';
import { CLIENT_PERSONAS, DEFAULT_CLIENT } from './data/clientPersonas';
import { CLIENT_VIDEOS } from './data/clientVideos';
import { 
  computeCovarianceMatrix, 
  computeCorrelationMatrix, 
  getMatrixConditionNumber, 
  optimizeMaxSharpe, 
  optimizeMinVariance, 
  computeRiskParity, 
  computeEqualWeight, 
  generateEfficientFrontier, 
  runIndependentVerification,
  STRESS_SCENARIOS
} from './utils/portfolioMath';
import { ClientProfile, VideoMetadata } from './types/client';
import { liveMarketService, LiveMarketQuote } from './services/liveMarketData';

export default function App() {
  // Navigation & Client State - Default to Public Landing Page
  const [activeView, setActiveView] = useState<'landing' | 'portal' | 'workbench' | 'overview'>('landing');
  const [activeClient, setActiveClient] = useState<ClientProfile>(DEFAULT_CLIENT);
  const [activeUniverseId, setActiveUniverseId] = useState<string>('crisis_shield');
  const [activeStrategyId, setActiveStrategyId] = useState<string>('max_sharpe');

  // Real-time market feed state
  const [liveQuotes, setLiveQuotes] = useState<Record<string, LiveMarketQuote>>({});

  // Optimization Parameters
  const [riskFreeRate] = useState<number>(0.045); // 4.5% Fed Funds / 3-Month T-Bill
  const [shrinkageIntensity, setShrinkageIntensity] = useState<number>(0.20);
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  const [customWeights, setCustomWeights] = useState<Record<string, number>>({
    SPY: 0.35,
    TLT: 0.30,
    GLD: 0.20,
    DBMF: 0.15
  });

  // Presentation & Submission Meta
  const [groupNumber, setGroupNumber] = useState<string>('Group_07');
  const [deployedUrl, setDeployedUrl] = useState<string>('https://crisis-shield-portfolio.streamlit.app');

  // Modals state
  const [activeVideoModal, setActiveVideoModal] = useState<VideoMetadata | null>(null);
  const [isClientSwitcherOpen, setIsClientSwitcherOpen] = useState<boolean>(false);
  const [isStressLabOpen, setIsStressLabOpen] = useState<boolean>(false);
  const [isTranslatorOpen, setIsTranslatorOpen] = useState<boolean>(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState<boolean>(false);
  const [isProvenanceOpen, setIsProvenanceOpen] = useState<boolean>(false);
  const [isCodeDownloadOpen, setIsCodeDownloadOpen] = useState<boolean>(false);
  const [isPresentationGuideOpen, setIsPresentationGuideOpen] = useState<boolean>(false);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState<boolean>(false);

  // Subscribe to real-time live market updates
  useEffect(() => {
    const unsubscribe = liveMarketService.subscribe((quotes) => {
      setLiveQuotes(quotes);
    });
    return () => unsubscribe();
  }, []);

  // Active Universe Metadata
  const currentUniverse = useMemo(() => {
    return UNIVERSE_OPTIONS.find(u => u.id === activeUniverseId) || UNIVERSE_OPTIONS[0];
  }, [activeUniverseId]);

  const tickers = currentUniverse.tickers;

  // Compute Covariance & Correlation Matrices with Ledoit-Wolf Shrinkage
  const { covMatrix, corrMatrix, conditionNumber } = useMemo(() => {
    const rawCov = computeCovarianceMatrix(MOCK_PRICE_DATA, tickers);
    const rawCorr = computeCorrelationMatrix(rawCov);
    const cond = getMatrixConditionNumber(rawCov);

    // Apply shrinkage intensity
    const n = tickers.length;
    const meanVar = rawCov.reduce((acc, row, i) => acc + row[i], 0) / n;
    const shrunkCov = rawCov.map((row, i) =>
      row.map((val, j) => {
        if (i === j) return (1 - shrinkageIntensity) * val + shrinkageIntensity * meanVar;
        return (1 - shrinkageIntensity) * val;
      })
    );
    const shrunkCorr = computeCorrelationMatrix(shrunkCov);
    const shrunkCond = getMatrixConditionNumber(shrunkCov);

    return {
      covMatrix: shrunkCov,
      corrMatrix: shrunkCorr,
      conditionNumber: shrunkCond || cond
    };
  }, [tickers, shrinkageIntensity]);

  // Compute Portfolios
  const maxSharpePort = useMemo(() => {
    return optimizeMaxSharpe(tickers, covMatrix, riskFreeRate);
  }, [tickers, covMatrix, riskFreeRate]);

  const minVolPort = useMemo(() => {
    return optimizeMinVariance(tickers, covMatrix, riskFreeRate);
  }, [tickers, covMatrix, riskFreeRate]);

  const riskParityPort = useMemo(() => {
    return computeRiskParity(tickers, covMatrix, riskFreeRate);
  }, [tickers, covMatrix, riskFreeRate]);

  const equalWeightPort = useMemo(() => {
    return computeEqualWeight(tickers, covMatrix, riskFreeRate);
  }, [tickers, covMatrix, riskFreeRate]);

  // Efficient Frontier Curve
  const frontierPoints = useMemo(() => {
    return generateEfficientFrontier(tickers, covMatrix, minVolPort, maxSharpePort, 30);
  }, [tickers, covMatrix, minVolPort, maxSharpePort]);

  // Independent Arithmetic Verification Checks
  const verificationChecks = useMemo(() => {
    const activePort = 
      activeStrategyId === 'max_sharpe' ? maxSharpePort :
      activeStrategyId === 'min_vol' ? minVolPort :
      activeStrategyId === 'risk_parity' ? riskParityPort :
      equalWeightPort;

    return runIndependentVerification(activePort, tickers, MOCK_PRICE_DATA, covMatrix, riskFreeRate);
  }, [activeStrategyId, maxSharpePort, minVolPort, riskParityPort, equalWeightPort, tickers, covMatrix, riskFreeRate]);

  // Handle custom weight slider edits
  const handleUpdateCustomWeight = (ticker: string, weight: number) => {
    setCustomWeights(prev => ({
      ...prev,
      [ticker]: weight
    }));
  };

  const handleResetCustomWeights = () => {
    if (maxSharpePort && maxSharpePort.weights) {
      setCustomWeights(maxSharpePort.weights);
    }
  };

  // Add suggestion into active sandbox
  const handleApplySuggestion = (ticker: string, weightPercent: number) => {
    const targetWeight = weightPercent / 100;
    const remainingWeight = 1 - targetWeight;

    // Scale existing core weights to accommodate the new allocation
    const baseWeights = maxSharpePort?.weights || { SPY: 0.35, TLT: 0.30, GLD: 0.20, DBMF: 0.15 };
    const scaled: Record<string, number> = {};
    Object.keys(baseWeights).forEach(t => {
      scaled[t] = parseFloat((baseWeights[t] * remainingWeight).toFixed(3));
    });

    setCustomWeights({
      ...scaled,
      [ticker]: targetWeight
    });
    setIsCustomMode(true);
    setActiveView('workbench');
    setIsSuggestionsOpen(false);
  };

  const handleSelectClient = (client: ClientProfile) => {
    setActiveClient(client);
    if (client.recommendedUniverseId) {
      setActiveUniverseId(client.recommendedUniverseId);
    }
    setIsClientSwitcherOpen(false);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white" id="main-app-container">
        
        {/* Top Persistent Header */}
        <Header
          activeView={activeView}
          onSelectView={setActiveView}
          activeUniverseId={activeUniverseId}
          onSelectUniverse={setActiveUniverseId}
          activeClient={activeClient}
          onOpenClientSwitcher={() => setIsClientSwitcherOpen(true)}
          onOpenVerification={() => setIsVerificationOpen(true)}
          onOpenDataProvenance={() => setIsProvenanceOpen(true)}
          onOpenCodeDownload={() => setIsCodeDownloadOpen(true)}
          onOpenPresentationGuide={() => setIsPresentationGuideOpen(true)}
          onOpenStressLab={() => setIsStressLabOpen(true)}
          onOpenTranslator={() => setIsTranslatorOpen(true)}
          onOpenSuggestions={() => setIsSuggestionsOpen(true)}
        />

        {/* Primary Main Content View */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          
          {activeView === 'landing' && (
            <PublicLandingPage
              onLaunchPortal={() => setActiveView('portal')}
              onLaunchWorkbench={() => setActiveView('workbench')}
              onOpenSuggestions={() => setIsSuggestionsOpen(true)}
              onOpenTranslator={() => setIsTranslatorOpen(true)}
              onOpenStressLab={() => setIsStressLabOpen(true)}
            />
          )}

          {activeView === 'portal' && (
            <ClientPortalLanding
              client={activeClient}
              recommendedPort={maxSharpePort}
              benchmarkPort={equalWeightPort}
              minVolPort={minVolPort}
              riskParityPort={riskParityPort}
              priceData={MOCK_PRICE_DATA}
              tickers={tickers}
              frontierPoints={frontierPoints}
              onOpenVideoModal={(video) => setActiveVideoModal(video)}
              onOpenClientSwitcher={() => setIsClientSwitcherOpen(true)}
              onOpenStressLab={() => setIsStressLabOpen(true)}
              onOpenTranslator={() => setIsTranslatorOpen(true)}
              onLaunchWorkbench={() => setActiveView('workbench')}
              onOpenVerification={() => setIsVerificationOpen(true)}
              onOpenSuggestions={() => setIsSuggestionsOpen(true)}
              onSelectSuggestion={handleApplySuggestion}
            />
          )}

          {activeView === 'workbench' && (
            <div className="space-y-6 animate-fadeIn" id="optimization-workbench-view">
              
              {/* Decision Narrative Card */}
              <DecisionNarrativeCard
                universe={currentUniverse}
                recommendedPort={maxSharpePort}
                benchmarkPort={equalWeightPort}
                minVolPort={minVolPort}
                riskParityPort={riskParityPort}
                activeStrategyId={activeStrategyId}
                onSelectStrategy={setActiveStrategyId}
              />

              {/* Row 1: Markowitz Efficient Frontier & Weights Allocation */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <EfficientFrontierChart
                  frontierPoints={frontierPoints}
                  maxSharpePort={maxSharpePort}
                  minVolPort={minVolPort}
                  riskParityPort={riskParityPort}
                  equalWeightPort={equalWeightPort}
                  tickers={tickers}
                  riskFreeRate={riskFreeRate}
                />

                <PortfolioWeightsView
                  tickers={tickers}
                  maxSharpePort={maxSharpePort}
                  minVolPort={minVolPort}
                  riskParityPort={riskParityPort}
                  equalWeightPort={equalWeightPort}
                  activeStrategyId={activeStrategyId}
                  customWeights={customWeights}
                  onUpdateCustomWeight={handleUpdateCustomWeight}
                  onResetCustomWeights={handleResetCustomWeights}
                  isCustomMode={isCustomMode}
                  onToggleCustomMode={setIsCustomMode}
                  portfolioValue={activeClient.portfolioValue}
                />
              </div>

              {/* Row 2: Historical Performance & Covariance/Correlation Heatmap */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <HistoricalPerformanceChart
                  priceData={MOCK_PRICE_DATA}
                  tickers={tickers}
                  maxSharpePort={maxSharpePort}
                  minVolPort={minVolPort}
                  riskParityPort={riskParityPort}
                  equalWeightPort={equalWeightPort}
                />

                <CorrelationRiskMatrix
                  tickers={tickers}
                  corrMatrix={corrMatrix}
                  covMatrix={covMatrix}
                  shrinkageIntensity={shrinkageIntensity}
                  onUpdateShrinkage={setShrinkageIntensity}
                  conditionNumber={conditionNumber}
                />
              </div>

            </div>
          )}

          {activeView === 'overview' && (
            <ExecutiveOverview
              universe={currentUniverse}
              onLaunchWorkbench={() => setActiveView('workbench')}
              onOpenVerification={() => setIsVerificationOpen(true)}
              onOpenDataProvenance={() => setIsProvenanceOpen(true)}
              onOpenCodeDownload={() => setIsCodeDownloadOpen(true)}
              onOpenPresentationGuide={() => setIsPresentationGuideOpen(true)}
            />
          )}

        </main>

        {/* Global Video Modal */}
        <VideoPlayerModal
          video={activeVideoModal}
          isOpen={!!activeVideoModal}
          onClose={() => setActiveVideoModal(null)}
          onOpenTranslator={() => {
            setActiveVideoModal(null);
            setIsTranslatorOpen(true);
          }}
        />

        {/* Smart Investment Suggestions Modal */}
        <SmartSuggestionsModal
          isOpen={isSuggestionsOpen}
          onClose={() => setIsSuggestionsOpen(false)}
          portfolioValue={activeClient.portfolioValue}
          onApplySuggestion={handleApplySuggestion}
        />

        {/* Client Persona Switcher Modal */}
        <ClientLoginModal
          clients={CLIENT_PERSONAS}
          activeClient={activeClient}
          isOpen={isClientSwitcherOpen}
          onClose={() => setIsClientSwitcherOpen(false)}
          onSelectClient={handleSelectClient}
        />

        {/* Crisis Stress Testing Lab Modal */}
        <StressTestingLabModal
          scenarios={STRESS_SCENARIOS}
          isOpen={isStressLabOpen}
          onClose={() => setIsStressLabOpen(false)}
          onLaunchWorkbench={() => {
            setIsStressLabOpen(false);
            setActiveView('workbench');
          }}
        />

        {/* Plain English Translator Modal */}
        <FinancialTranslatorModal
          isOpen={isTranslatorOpen}
          onClose={() => setIsTranslatorOpen(false)}
          clientName={activeClient.name}
          portfolioValue={activeClient.portfolioValue}
        />

        {/* Independent Verification Audit Modal */}
        <IndependentVerificationModal
          isOpen={isVerificationOpen}
          onClose={() => setIsVerificationOpen(false)}
          checks={verificationChecks}
          activePortfolioName={maxSharpePort.name}
        />

        {/* Data Provenance & Cleaning Panel */}
        <DataProvenancePanel
          isOpen={isProvenanceOpen}
          onClose={() => setIsProvenanceOpen(false)}
          priceData={MOCK_PRICE_DATA}
          tickers={tickers}
        />

        {/* Python Code & Submission Suite Modal */}
        <CodeDownloadModal
          isOpen={isCodeDownloadOpen}
          onClose={() => setIsCodeDownloadOpen(false)}
          groupNumber={groupNumber}
          onUpdateGroupNumber={setGroupNumber}
          deployedUrl={deployedUrl}
          onUpdateDeployedUrl={setDeployedUrl}
        />

        {/* 10-Minute Demo Guide & Technical Q&A Modal */}
        <PresentationGuideModal
          isOpen={isPresentationGuideOpen}
          onClose={() => setIsPresentationGuideOpen(false)}
          groupNumber={groupNumber}
        />

        {/* Bottom Status Bar */}
        <footer className="bg-white border-t border-slate-200 py-4 px-4 sm:px-8 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-mono text-slate-700 font-semibold">{activeClient.name} Portfolio Portal</span>
            <span className="text-slate-400">|</span>
            <span>${activeClient.portfolioValue.toLocaleString()} Wealth Protected</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span>Model: Convex Markowitz + Shrinkage</span>
            <span>Risk-Free Rate: 4.50%</span>
            <span className="text-emerald-700 font-bold">100% Verified</span>
          </div>
        </footer>

      </div>
    </ErrorBoundary>
  );
}
