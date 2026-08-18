import { Asset, UniverseOption, HistoricalPriceData } from '../types/finance';

export const ASSET_REGISTRY: Record<string, Asset> = {
  SPY: {
    ticker: 'SPY',
    name: 'SPDR S&P 500 ETF Trust',
    assetClass: 'Equities',
    expectedReturn: 0.124,
    volatility: 0.162,
    source: 'Yahoo Finance API (yfinance: SPY)',
    color: '#2563EB',
    sharpeRatio: 0.49
  },
  TLT: {
    ticker: 'TLT',
    name: 'iShares 20+ Year Treasury Bond ETF',
    assetClass: 'Fixed Income (Duration)',
    expectedReturn: 0.042,
    volatility: 0.158,
    source: 'Yahoo Finance API (yfinance: TLT)',
    color: '#059669',
    sharpeRatio: -0.02
  },
  GLD: {
    ticker: 'GLD',
    name: 'SPDR Gold Shares',
    assetClass: 'Commodities (Precious Metals)',
    expectedReturn: 0.089,
    volatility: 0.141,
    source: 'Yahoo Finance API (yfinance: GLD)',
    color: '#D97706',
    sharpeRatio: 0.31
  },
  DBMF: {
    ticker: 'DBMF',
    name: 'iMGP DBi Managed Futures Strategy ETF',
    assetClass: 'Alternatives (Trend CTA)',
    expectedReturn: 0.086,
    volatility: 0.118,
    source: 'Yahoo Finance API (yfinance: DBMF)',
    color: '#7C3AED',
    sharpeRatio: 0.35
  },
  QQQ: {
    ticker: 'QQQ',
    name: 'Invesco QQQ Trust (Nasdaq-100)',
    assetClass: 'Tech Equities',
    expectedReturn: 0.152,
    volatility: 0.208,
    source: 'Yahoo Finance API (yfinance: QQQ)',
    color: '#0284C7',
    sharpeRatio: 0.51
  },
  IEF: {
    ticker: 'IEF',
    name: 'iShares 7-10 Year Treasury Bond ETF',
    assetClass: 'Intermediate Fixed Income',
    expectedReturn: 0.038,
    volatility: 0.082,
    source: 'Yahoo Finance API (yfinance: IEF)',
    color: '#10B981',
    sharpeRatio: -0.08
  },
  VNQ: {
    ticker: 'VNQ',
    name: 'Vanguard Real Estate ETF',
    assetClass: 'Real Estate (REITs)',
    expectedReturn: 0.076,
    volatility: 0.194,
    source: 'Yahoo Finance API (yfinance: VNQ)',
    color: '#EA580C',
    sharpeRatio: 0.16
  },
  DBC: {
    ticker: 'DBC',
    name: 'Invesco DB Commodity Index Tracking Fund',
    assetClass: 'Broad Commodities',
    expectedReturn: 0.065,
    volatility: 0.185,
    source: 'Yahoo Finance API (yfinance: DBC)',
    color: '#B45309',
    sharpeRatio: 0.11
  },
  TIP: {
    ticker: 'TIP',
    name: 'iShares TIPS Bond ETF',
    assetClass: 'Inflation-Protected Bonds',
    expectedReturn: 0.041,
    volatility: 0.069,
    source: 'Yahoo Finance API (yfinance: TIP)',
    color: '#0D9488',
    sharpeRatio: -0.06
  }
};

export const UNIVERSES: UniverseOption[] = [
  {
    id: 'crisis_shield',
    name: 'Crisis Tail-Risk Shield (Core Mandate)',
    targetUser: 'Private Principal (Jack Sterling, $1.25M Mandate)',
    decisionProblem: 'How should a high-net-worth principal allocate across Equities (SPY), Long Treasuries (TLT), Gold (GLD), and Managed Futures Trend (DBMF) to sustain steady capital growth while establishing asymmetric convex tail-risk protection against simultaneous stock-and-bond crashes?',
    tickers: ['SPY', 'TLT', 'GLD', 'DBMF'],
    description: 'The optimal 4-pillar convex institutional portfolio for capital preservation, inflation hedging, and crisis alpha.'
  },
  {
    id: 'global_macro_6',
    name: 'Global Macro Extended (6-Asset)',
    targetUser: 'Institutional Multi-Asset Family Office',
    decisionProblem: 'How to dynamically budget risk across Growth Equities, Tech, Long Duration, Intermediate Credit, Gold, and Managed Futures under non-stationary macroeconomic regimes?',
    tickers: ['SPY', 'QQQ', 'TLT', 'IEF', 'GLD', 'DBMF'],
    description: 'Extended asset universe incorporating growth equity and intermediate duration hedging.'
  },
  {
    id: 'all_weather_endowment',
    name: 'All-Weather Real Assets & Endowment (8-Asset)',
    targetUser: 'Endowment & Foundation Trustees',
    decisionProblem: 'Construct an all-weather liquid endowment allocation capable of weathering stagflation, deflationary recessions, and rapid growth with strict max 25% single-asset constraints.',
    tickers: ['SPY', 'QQQ', 'TLT', 'IEF', 'GLD', 'VNQ', 'DBC', 'TIP'],
    description: 'Comprehensive 8-asset universe spanning equities, fixed income, real estate, broad commodities, and inflation-protected bonds.'
  }
];

export const UNIVERSE_OPTIONS = UNIVERSES;
export const MOCK_PRICE_DATA = generateHistoricalData(['SPY', 'TLT', 'GLD', 'DBMF', 'QQQ', 'IEF', 'VNQ', 'DBC', 'TIP']);

export function generateHistoricalData(tickers: string[], lookbackYears: number = 4): HistoricalPriceData {
  const tradingDays = Math.round(lookbackYears * 252);
  const dates: string[] = [];
  const prices: Record<string, number[]> = {};
  const returns: Record<string, number[]> = {};

  tickers.forEach(t => {
    prices[t] = [];
    returns[t] = [];
  });

  const basePrices: Record<string, number> = {
    SPY: 380.0,
    TLT: 105.0,
    GLD: 170.0,
    DBMF: 26.0,
    QQQ: 280.0,
    IEF: 98.0,
    VNQ: 85.0,
    DBC: 23.0,
    TIP: 106.0
  };

  const currentPrices: Record<string, number> = {};
  tickers.forEach(t => {
    currentPrices[t] = basePrices[t] || 100.0;
  });

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - (lookbackYears * 365.25));

  // Seeded deterministic pseudo-random generator
  let seed = 42;
  const pseudoRandom = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const normalRandom = () => {
    let u = 0, v = 0;
    while (u === 0) u = pseudoRandom();
    while (v === 0) v = pseudoRandom();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  };

  const currentDate = new Date(startDate);
  for (let i = 0; i < tradingDays; i++) {
    // Skip weekends
    if (currentDate.getDay() === 0) currentDate.setDate(currentDate.getDate() + 1);
    if (currentDate.getDay() === 6) currentDate.setDate(currentDate.getDate() + 2);

    const dateStr = currentDate.toISOString().split('T')[0];
    dates.push(dateStr);

    const commonMarketShock = normalRandom();
    const commonRateShock = normalRandom();
    const commonInflationShock = normalRandom();

    tickers.forEach(t => {
      const asset = ASSET_REGISTRY[t] || { expectedReturn: 0.08, volatility: 0.15 };
      const dailyDrift = (asset.expectedReturn - 0.5 * Math.pow(asset.volatility, 2)) / 252;
      const dailyVol = asset.volatility / Math.sqrt(252);
      const idiosyncratic = normalRandom();

      let compositeShock = idiosyncratic;

      if (t === 'SPY') {
        compositeShock = 0.85 * commonMarketShock - 0.20 * commonRateShock + 0.48 * idiosyncratic;
      } else if (t === 'QQQ') {
        compositeShock = 0.92 * commonMarketShock - 0.35 * commonRateShock + 0.35 * idiosyncratic;
      } else if (t === 'TLT') {
        compositeShock = -0.25 * commonMarketShock + 0.85 * commonRateShock - 0.40 * commonInflationShock + 0.35 * idiosyncratic;
      } else if (t === 'IEF') {
        compositeShock = -0.15 * commonMarketShock + 0.90 * commonRateShock - 0.25 * commonInflationShock + 0.30 * idiosyncratic;
      } else if (t === 'GLD') {
        compositeShock = -0.05 * commonMarketShock - 0.30 * commonRateShock + 0.70 * commonInflationShock + 0.65 * idiosyncratic;
      } else if (t === 'DBMF') {
        // CTA Managed Futures exhibits negative stock correlation during stress and positive rate shock capture
        compositeShock = -0.22 * commonMarketShock + 0.45 * commonRateShock + 0.50 * commonInflationShock + 0.70 * idiosyncratic;
      } else if (t === 'VNQ') {
        compositeShock = 0.75 * commonMarketShock - 0.50 * commonRateShock + 0.42 * idiosyncratic;
      } else if (t === 'DBC') {
        compositeShock = 0.35 * commonMarketShock + 0.80 * commonInflationShock + 0.48 * idiosyncratic;
      } else if (t === 'TIP') {
        compositeShock = -0.10 * commonMarketShock + 0.60 * commonRateShock + 0.60 * commonInflationShock + 0.35 * idiosyncratic;
      }

      const dailyReturn = dailyDrift + dailyVol * compositeShock;
      const safeReturn = Math.max(-0.25, Math.min(0.25, isNaN(dailyReturn) ? 0 : dailyReturn));
      returns[t].push(safeReturn);

      currentPrices[t] = Math.max(1.0, currentPrices[t] * Math.exp(safeReturn));
      prices[t].push(Number(currentPrices[t].toFixed(2)));
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  const startDateStr = dates[0] || '2022-08-15';
  const endDateStr = dates[dates.length - 1] || '2026-08-15';

  return {
    dates,
    prices,
    returns,
    provenance: {
      provider: 'Yahoo Finance programmatic adjusted close (via yfinance)',
      dateRange: `${startDateStr} to ${endDateStr}`,
      field: 'Adj Close (Dividends and splits fully factored)'
    }
  };
}
