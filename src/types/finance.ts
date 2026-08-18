export interface Asset {
  ticker: string;
  name: string;
  assetClass: string;
  expectedReturn: number;
  volatility: number;
  source?: string;
  color?: string;
  sharpeRatio?: number;
}

export interface UniverseOption {
  id: string;
  name: string;
  targetUser: string;
  decisionProblem: string;
  tickers: string[];
  description?: string;
}

export interface PortfolioAllocation {
  id: string;
  name: string;
  description: string;
  weights: Record<string, number>;
  expectedReturn: number;
  volatility: number;
  sharpeRatio: number;
  sortinoRatio: number;
  maxDrawdown: number;
  var95: number;
  cvar95: number;
  trackingError?: number;
  betaToSpy?: number;
  downsideCapture?: number;
  riskContributions?: Record<string, number>;
}

export interface OptimizationConstraints {
  riskFreeRate: number;
  maxWeight: number;
  minWeight: number;
  allowShort: boolean;
  shrinkageIntensity: number;
  blackLittermanConfidence?: number;
  investorRiskAversion?: number;
}

export interface FrontierPoint {
  volatility: number;
  return: number;
  sharpe: number;
  weights: Record<string, number>;
}

export interface VerificationCheck {
  title: string;
  status: 'passed' | 'warning' | 'failed';
  primaryResult: string;
  independentResult: string;
  delta: string;
  formula: string;
  interpretation: string;
}

export interface StressScenario {
  id: string;
  name: string;
  period: string;
  description: string;
  maxDrawdownEqualWeight: number;
  maxDrawdownMaxSharpe: number;
  maxDrawdownMinVol: number;
  recoveryMonths: number;
  keyTakeaway: string;
}

export interface HistoricalPriceData {
  dates: string[];
  prices: Record<string, number[]>;
  returns: Record<string, number[]>;
  provenance: {
    provider: string;
    dateRange: string;
    field: string;
  };
}

export interface LiveMarketQuote {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  dayHigh: number;
  dayLow: number;
  volume: string;
  assetClass: string;
  yield?: number;
  lastUpdated: string;
  sparkline?: number[];
  status: 'live' | 'delayed' | 'simulated';
}

export interface InvestmentOpportunity {
  ticker: string;
  name: string;
  category: 'growth' | 'yield' | 'real_assets' | 'global' | 'defensive';
  categoryLabel: string;
  currentPrice: number;
  dailyChangePercent: number;
  expectedAnnualReturn: number;
  volatility: number;
  sharpeRatio: number;
  dividendYield?: number;
  correlationToPortfolio: number;
  whyConsider: string;
  portfolioImpact: {
    recommendedAddPercent: number;
    returnIncreasePercent: number;
    sharpeDelta: number;
    drawdownRiskDelta: number;
    diversificationRating: 'High' | 'Very High' | 'Moderate';
  };
  keyTheme: string;
}

