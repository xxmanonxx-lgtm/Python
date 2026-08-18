import { ClientProfile } from '../types/client';

export const CLIENT_PERSONAS: ClientProfile[] = [
  {
    id: 'jack',
    name: 'Jack Sterling',
    role: 'Principal Investor & Tech Founder',
    companyOrAffiliation: 'Sterling Ventures / Ex-CloudScale CEO',
    portfolioValue: 1250000,
    riskTolerance: 'Convex Growth & Downside Hedged',
    primaryObjective: 'Asymmetric Growth & Crisis-Alpha Capital Preservation',
    investmentPolicySummary: 'Allocate $1,250,000 liquid capital across SPY, TLT, GLD, and DBMF to achieve a 7.5%+ annualized net growth rate while maintaining a hard cap on maximum peak-to-trough drawdowns (< 10%).',
    avatarColor: 'bg-blue-600',
    customAssetNotes: {
      SPY: 'Captures broad enterprise productivity and long-term US economic growth while capping single-stock drawdown risk.',
      TLT: 'Acts as a convex flight-to-safety liquid buffer during acute liquidity freezes and market crashes.',
      GLD: 'Non-correlated real store of value that preserves real purchasing power against monetary debasement.',
      DBMF: 'Systematically tracks trends across equities, FX, and rates — generating positive return shocks when stocks plunge (+21.5% in 2022).'
    }
  },
  {
    id: 'elena',
    name: 'Dr. Elena Rostova',
    role: 'Managing Partner',
    companyOrAffiliation: 'Nordic BioTech Ventures',
    portfolioValue: 2500000,
    riskTolerance: 'Conservative Capital Preservation',
    primaryObjective: 'Endowment-Style Low Volatility & Real Purchasing Power',
    investmentPolicySummary: 'Preserve family foundation capital with strict volatility budgets (ann vol < 8%) and robust real asset stores against inflation debasement.',
    avatarColor: 'bg-emerald-600',
    customAssetNotes: {
      SPY: 'Targeted equity exposure capped at 25% to minimize drawdowns.',
      TLT: 'Sovereign safe-haven duration anchor.',
      GLD: 'Generational real purchasing power shield.',
      DBMF: 'Non-correlated trend following to smooth portfolio return variance.'
    }
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Family Office Trustee',
    companyOrAffiliation: 'Vance Capital Multi-Asset Trust',
    portfolioValue: 5000000,
    riskTolerance: 'Dynamic Global Macro Alpha',
    primaryObjective: 'Convex Sharpe Maximization with Dynamic Rebalancing',
    investmentPolicySummary: 'Deploy $5,000,000 into multi-asset quantitative structures targeting a Sharpe Ratio > 1.0 with positive skewness during market drawdowns.',
    avatarColor: 'bg-purple-600',
    customAssetNotes: {
      SPY: 'Core domestic equity market baseline.',
      TLT: 'Treasury curve positioning and collateral management.',
      GLD: 'Macro geopolitical hedging vector.',
      DBMF: 'Liquid alternative crisis-alpha engine.'
    }
  }
];

export const DEFAULT_CLIENT: ClientProfile = CLIENT_PERSONAS[0];
