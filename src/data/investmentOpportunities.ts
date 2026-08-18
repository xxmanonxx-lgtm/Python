import { InvestmentOpportunity } from '../types/finance';

export const INVESTMENT_OPPORTUNITIES: InvestmentOpportunity[] = [
  {
    ticker: 'QQQ',
    name: 'Invesco QQQ Trust (Nasdaq-100)',
    category: 'growth',
    categoryLabel: 'Tech Growth & AI Innovation',
    currentPrice: 489.20,
    dailyChangePercent: 0.85,
    expectedAnnualReturn: 0.148,
    volatility: 0.192,
    sharpeRatio: 0.77,
    dividendYield: 0.58,
    correlationToPortfolio: 0.72,
    keyTheme: 'Mega-Cap Technology, Cloud & AI Expansion',
    whyConsider: 'Adding high-octane enterprise tech growth raises portfolio compounding while existing TLT & DBMF buffers absorb drawdowns.',
    portfolioImpact: {
      recommendedAddPercent: 10,
      returnIncreasePercent: 1.45,
      sharpeDelta: +0.08,
      drawdownRiskDelta: +1.2,
      diversificationRating: 'Moderate'
    }
  },
  {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    category: 'growth',
    categoryLabel: 'AI Compute & Semiconductor Leader',
    currentPrice: 128.40,
    dailyChangePercent: 1.42,
    expectedAnnualReturn: 0.220,
    volatility: 0.380,
    sharpeRatio: 0.58,
    dividendYield: 0.03,
    correlationToPortfolio: 0.58,
    keyTheme: 'Accelerated Computing & Generative AI Infrastructure',
    whyConsider: 'Direct exposure to global data center compute spending; high upside potential when sized prudently at 3-5%.',
    portfolioImpact: {
      recommendedAddPercent: 5,
      returnIncreasePercent: 1.10,
      sharpeDelta: +0.05,
      drawdownRiskDelta: +1.8,
      diversificationRating: 'Moderate'
    }
  },
  {
    ticker: 'JEPI',
    name: 'JPMorgan Equity Premium Income ETF',
    category: 'yield',
    categoryLabel: 'High Monthly Cash Flow',
    currentPrice: 57.65,
    dailyChangePercent: 0.12,
    expectedAnnualReturn: 0.098,
    volatility: 0.114,
    sharpeRatio: 0.86,
    dividendYield: 7.45,
    correlationToPortfolio: 0.65,
    keyTheme: 'Covered Call Income & Lower Volatility Equities',
    whyConsider: 'Generates consistent monthly liquid cash distributions from S&P 500 options without locking up capital.',
    portfolioImpact: {
      recommendedAddPercent: 15,
      returnIncreasePercent: 0.65,
      sharpeDelta: +0.12,
      drawdownRiskDelta: -0.8,
      diversificationRating: 'High'
    }
  },
  {
    ticker: 'COWZ',
    name: 'Pacer US Cash Cows 100 ETF',
    category: 'growth',
    categoryLabel: 'High Free-Cash-Flow Yield',
    currentPrice: 56.80,
    dailyChangePercent: 0.38,
    expectedAnnualReturn: 0.122,
    volatility: 0.155,
    sharpeRatio: 0.79,
    dividendYield: 2.10,
    correlationToPortfolio: 0.68,
    keyTheme: 'Fundamental Value & Quality Free Cash Flow',
    whyConsider: 'Screens for the highest free-cash-flow yielding companies in the Russell 1000, historically outperforming standard value indexes.',
    portfolioImpact: {
      recommendedAddPercent: 10,
      returnIncreasePercent: 0.90,
      sharpeDelta: +0.07,
      drawdownRiskDelta: +0.4,
      diversificationRating: 'High'
    }
  },
  {
    ticker: 'VNQ',
    name: 'Vanguard Real Estate ETF',
    category: 'real_assets',
    categoryLabel: 'Commercial Real Estate & REITs',
    currentPrice: 89.15,
    dailyChangePercent: -0.25,
    expectedAnnualReturn: 0.088,
    volatility: 0.174,
    sharpeRatio: 0.51,
    dividendYield: 3.92,
    correlationToPortfolio: 0.44,
    keyTheme: 'Physical Assets, Logistics & Rent Inflation Pass-through',
    whyConsider: 'Provides contractual rent yields and physical asset backing, serving as a distinct third leg of diversification alongside GLD.',
    portfolioImpact: {
      recommendedAddPercent: 8,
      returnIncreasePercent: 0.40,
      sharpeDelta: +0.04,
      drawdownRiskDelta: +0.6,
      diversificationRating: 'Very High'
    }
  },
  {
    ticker: 'DBC',
    name: 'Invesco DB Commodity Index Tracking Fund',
    category: 'real_assets',
    categoryLabel: 'Broad Commodities & Energy Basket',
    currentPrice: 22.40,
    dailyChangePercent: 0.64,
    expectedAnnualReturn: 0.082,
    volatility: 0.168,
    sharpeRatio: 0.49,
    dividendYield: 4.20,
    correlationToPortfolio: 0.22,
    keyTheme: 'Raw Materials, Oil, Agriculture & Supply Shock Protection',
    whyConsider: 'Excellent hedge against supply-side inflation surges where both stocks and traditional bonds struggle.',
    portfolioImpact: {
      recommendedAddPercent: 5,
      returnIncreasePercent: 0.35,
      sharpeDelta: +0.06,
      drawdownRiskDelta: -0.4,
      diversificationRating: 'Very High'
    }
  },
  {
    ticker: 'VT',
    name: 'Vanguard Total World Stock ETF',
    category: 'global',
    categoryLabel: 'Global All-Cap Diversification',
    currentPrice: 114.30,
    dailyChangePercent: 0.45,
    expectedAnnualReturn: 0.105,
    volatility: 0.158,
    sharpeRatio: 0.66,
    dividendYield: 2.05,
    correlationToPortfolio: 0.78,
    keyTheme: 'Global GDP Growth across 47 Developed & Emerging Markets',
    whyConsider: 'Eliminates single-country regulatory or sovereign risk by holding 9,800+ global stocks worldwide.',
    portfolioImpact: {
      recommendedAddPercent: 12,
      returnIncreasePercent: 0.55,
      sharpeDelta: +0.03,
      drawdownRiskDelta: +0.2,
      diversificationRating: 'High'
    }
  },
  {
    ticker: 'SHY',
    name: 'iShares 1-3 Year Treasury Bond ETF',
    category: 'defensive',
    categoryLabel: 'Ultra-Short Risk-Free Yield',
    currentPrice: 82.50,
    dailyChangePercent: 0.02,
    expectedAnnualReturn: 0.046,
    volatility: 0.022,
    sharpeRatio: 1.40,
    dividendYield: 4.55,
    correlationToPortfolio: 0.08,
    keyTheme: 'Near-Zero Volatility Cash Equivalent & High Dry Powder',
    whyConsider: 'Yields 4.5%+ with near zero principal drawdown risk; ideal for opportunistic rebalancing during panic selloffs.',
    portfolioImpact: {
      recommendedAddPercent: 10,
      returnIncreasePercent: -0.30,
      sharpeDelta: +0.14,
      drawdownRiskDelta: -2.4,
      diversificationRating: 'Very High'
    }
  }
];
