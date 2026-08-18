import { ClientVideo } from '../types/client';

export const CLIENT_VIDEOS: ClientVideo[] = [
  {
    id: 'jack-briefing',
    title: 'Executive Portfolio Briefing: The 4-Pillar Crisis Shield',
    subtitle: 'Quantitative asset allocation and tail-risk defense for Jack Sterling ($1.25M Mandate)',
    duration: '3:45',
    thumbnailTheme: 'blue',
    speaker: 'Lead Quantitative Strategist',
    speakerTitle: 'Managing Director, Quantitative Strategies',
    synopsis: 'A comprehensive walkthrough of Jack Sterling’s tailored $1.25M portfolio allocation across SPY (35%), TLT (15%), GLD (20%), and DBMF (30%). Learn how adding crisis-alpha trend-following eliminates the devastating simultaneous stock-and-bond drawdown experienced in 2022.',
    category: 'Executive Briefing',
    forClientId: 'jack',
    keyTakeaways: [
      '35% SPY cap secures US equity participation while mitigating single-stock risk.',
      '30% DBMF allocation generates positive crisis-alpha when conventional 60/40 portfolios collapse.',
      '20% GLD safeguards real purchasing power during sovereign currency debasement.',
      '15% TLT serves as an instant deflationary flight-to-safety duration shock absorber.'
    ],
    chapters: [
      { timestamp: '0:00', title: 'Investor Mandate & Problem Statement', description: 'Jack’s $1.25M portfolio goals and vulnerability of standard 60/40' },
      { timestamp: '0:45', title: 'The 4 Convex Pillars (SPY, TLT, GLD, DBMF)', description: 'Asset class rationales and correlation breakdown' },
      { timestamp: '1:40', title: 'Why DBMF Saved Portfolios in 2022 (+21.5%)', description: 'Macro trend following mechanics and non-correlation' },
      { timestamp: '2:35', title: 'Markowitz Tangency & Sharpe 1.08 Proof', description: 'Mathematical optimization vs naive equal weighting' },
      { timestamp: '3:15', title: 'Execution & Next Steps', description: 'Rebalancing schedule, risk budgeting, and client approvals' }
    ]
  },
  {
    id: 'elena-briefing',
    title: 'Foundation Capital Preservation & Inflation Shield',
    subtitle: 'Low-volatility endowment structure tailored for Dr. Elena Rostova ($2.5M Mandate)',
    duration: '4:10',
    thumbnailTheme: 'emerald',
    speaker: 'Senior Portfolio Manager',
    speakerTitle: 'Chief Investment Officer, Wealth Advisory',
    synopsis: 'Focused analysis on real purchasing power preservation, minimizing volatility under 7.5%, and establishing gold & duration anchors to protect foundation corpus.',
    category: 'Endowment Strategy',
    forClientId: 'elena',
    keyTakeaways: [
      'Global minimum volatility portfolio limits drawdown to < 6.5%.',
      'Real asset allocation guarantees sustained purchasing power against medical inflation.',
      'Ledoit-Wolf shrinkage matrix eliminates estimation noise in portfolio covariance.'
    ],
    chapters: [
      { timestamp: '0:00', title: 'Foundation Mandate Overview', description: 'Capital preservation and perpetual distribution goals' },
      { timestamp: '1:10', title: 'Global Minimum Variance Optimization', description: 'Derivation of the minimum risk vertex' },
      { timestamp: '2:30', title: 'Real Purchasing Power Analysis', description: 'Gold and inflation-protected asset behavior' },
      { timestamp: '3:30', title: 'Governance & Liquidity', description: 'Daily liquidity and redemption safety' }
    ]
  },
  {
    id: 'marcus-briefing',
    title: 'Multi-Asset Global Macro Alpha & Dynamic Parity',
    subtitle: 'Risk parity and convex factor allocation for Marcus Vance ($5.0M Trust)',
    duration: '4:30',
    thumbnailTheme: 'purple',
    speaker: 'Head of Quantitative Research',
    speakerTitle: 'Partner, Multi-Asset Systematic Research',
    synopsis: 'Institutional risk-parity (ERC) and factor weighting designed to balance risk contributions equally across macro regimes.',
    category: 'Institutional Macro',
    forClientId: 'marcus',
    keyTakeaways: [
      'Equal Risk Contribution (ERC) ensures no single asset dominates total portfolio variance.',
      'Condition number κ(Σ) audited below 150 for numerical stability.',
      'Black-Litterman shrinkage bounds confidence intervals during macro regime shifts.'
    ],
    chapters: [
      { timestamp: '0:00', title: 'Trust Mandate & Risk Budgeting', description: 'Risk contribution vs nominal dollar weight' },
      { timestamp: '1:15', title: 'Risk Parity Optimization Math', description: 'Equal marginal contribution to risk derivation' },
      { timestamp: '2:45', title: 'Macro Factor Sensitivity', description: 'Growth, rates, inflation, and liquidity vectors' },
      { timestamp: '3:45', title: 'Institutional Governance', description: 'Audit verification and execution safeguards' }
    ]
  },
  {
    id: 'quant-masterclass',
    title: 'Quantitative Masterclass: Mathematical Defense & Verification',
    subtitle: 'Academic breakdown of convex optimization, Ledoit-Wolf shrinkage, and stress tests',
    duration: '5:15',
    thumbnailTheme: 'navy',
    speaker: 'Lead Quantitative Researcher',
    speakerTitle: 'PhD Financial Econometrics',
    synopsis: 'A deep-dive technical lecture explaining the mathematical proofs, matrix formulations, dual verification checks, and pytest test suite.',
    category: 'Technical Masterclass',
    forClientId: 'jack',
    keyTakeaways: [
      'Dual verification formula: w^T Σ w vs empirical daily series variance matches to 10^-4 precision.',
      'Ledoit-Wolf shrinkage preserves positive semi-definiteness with zero inversion singularity.',
      'Extreme value theory (EVT) and 95% CVaR tail risk metrics.'
    ],
    chapters: [
      { timestamp: '0:00', title: 'Markowitz Optimization Formulation', description: 'Lagrangian derivation under bound constraints' },
      { timestamp: '1:30', title: 'Ledoit-Wolf Covariance Shrinkage', description: 'Linear shrinkage towards constant correlation target' },
      { timestamp: '3:00', title: 'Independent Verification Audit', description: 'Decoupled arithmetic formulas and precision checks' },
      { timestamp: '4:15', title: 'Python Code Suite Walkthrough', description: 'Streamlit UI, scipy solvers, and test suites' }
    ]
  }
];
