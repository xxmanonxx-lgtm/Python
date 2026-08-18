import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  Scatter, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Line, 
  ComposedChart, 
  CartesianGrid,
  ReferenceLine,
  Cell
} from 'recharts';
import { FrontierPoint, PortfolioAllocation } from '../types/finance';
import { ASSET_REGISTRY } from '../data/mockFinancialData';

interface EfficientFrontierChartProps {
  frontierPoints: FrontierPoint[];
  maxSharpePort: PortfolioAllocation;
  minVolPort: PortfolioAllocation;
  riskParityPort: PortfolioAllocation;
  equalWeightPort: PortfolioAllocation;
  tickers: string[];
  riskFreeRate: number;
  onSelectPortfolioPoint?: (p: PortfolioAllocation) => void;
}

export const EfficientFrontierChart: React.FC<EfficientFrontierChartProps> = ({
  frontierPoints,
  maxSharpePort,
  minVolPort,
  riskParityPort,
  equalWeightPort,
  tickers,
  riskFreeRate
}) => {
  const [showAssets, setShowAssets] = useState(true);
  const [showCAL, setShowCAL] = useState(true);

  // Format frontier points for recharts
  const frontierData = (frontierPoints || []).map(p => ({
    volatility: Number(((p.volatility || 0.1) * 100).toFixed(2)),
    expectedReturn: Number(((p.return || 0.08) * 100).toFixed(2)),
    sharpe: p.sharpe || 0,
    type: 'frontier'
  }));

  // Portfolios
  const portfolioPoints = [
    {
      name: 'Tangency (Max Sharpe)',
      volatility: Number(((maxSharpePort?.volatility || 0.089) * 100).toFixed(2)),
      expectedReturn: Number(((maxSharpePort?.expectedReturn || 0.087) * 100).toFixed(2)),
      sharpe: maxSharpePort?.sharpeRatio || 0.86,
      color: '#2563EB',
      size: 140
    },
    {
      name: 'Global Min Variance (Min Vol)',
      volatility: Number(((minVolPort?.volatility || 0.076) * 100).toFixed(2)),
      expectedReturn: Number(((minVolPort?.expectedReturn || 0.072) * 100).toFixed(2)),
      sharpe: minVolPort?.sharpeRatio || 0.65,
      color: '#059669',
      size: 110
    },
    {
      name: 'Risk Parity (ERC)',
      volatility: Number(((riskParityPort?.volatility || 0.082) * 100).toFixed(2)),
      expectedReturn: Number(((riskParityPort?.expectedReturn || 0.079) * 100).toFixed(2)),
      sharpe: riskParityPort?.sharpeRatio || 0.72,
      color: '#D97706',
      size: 100
    },
    {
      name: '1/N Equal Weight (Benchmark)',
      volatility: Number(((equalWeightPort?.volatility || 0.114) * 100).toFixed(2)),
      expectedReturn: Number(((equalWeightPort?.expectedReturn || 0.085) * 100).toFixed(2)),
      sharpe: equalWeightPort?.sharpeRatio || 0.42,
      color: '#64748B',
      size: 100
    }
  ];

  // Individual Assets
  const assetPoints = tickers.map(ticker => {
    const asset = ASSET_REGISTRY[ticker] || {
      ticker,
      name: ticker,
      assetClass: 'Equities',
      expectedReturn: 0.12,
      volatility: 0.18,
      color: '#3B82F6'
    };
    return {
      name: asset.ticker,
      volatility: Number(((asset.volatility || 0.15) * 100).toFixed(2)),
      expectedReturn: Number(((asset.expectedReturn || 0.08) * 100).toFixed(2)),
      sharpe: Number((((asset.expectedReturn || 0.08) - riskFreeRate) / Math.max(0.01, asset.volatility || 0.15)).toFixed(2)),
      color: asset.color || '#3B82F6',
      assetClass: asset.assetClass
    };
  });

  // Calculate Capital Allocation Line (CAL) data
  const maxSharpeVol = (maxSharpePort?.volatility || 0.089) * 100;
  const maxSharpeRet = (maxSharpePort?.expectedReturn || 0.087) * 100;
  const slope = maxSharpeVol > 0 ? (maxSharpeRet - riskFreeRate * 100) / maxSharpeVol : 0;
  
  const calData = [
    { volatility: 0, calReturn: Number((riskFreeRate * 100).toFixed(2)) },
    { volatility: Number(maxSharpeVol.toFixed(2)), calReturn: Number(maxSharpeRet.toFixed(2)) },
    { volatility: Number((maxSharpeVol * 1.5).toFixed(2)), calReturn: Number((riskFreeRate * 100 + slope * maxSharpeVol * 1.5).toFixed(2)) }
  ];

  const allVols = [
    ...frontierData.map(d => d.volatility),
    ...assetPoints.map(d => d.volatility),
    ...portfolioPoints.map(d => d.volatility)
  ].filter(v => typeof v === 'number' && !isNaN(v) && isFinite(v));

  const minX = allVols.length > 0 ? Math.max(0, Math.floor(Math.min(...allVols) - 2)) : 0;
  const maxX = allVols.length > 0 ? Math.ceil(Math.max(...allVols) + 4) : 30;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex-1 flex flex-col justify-between" id="efficient-frontier-container">
      
      {/* Title & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600">OPTIMIZATION FRONTIER</span>
            <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">WEIGHTS: CONSTRAINED</span>
            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded">RISK: ADJUSTED</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-1">
            Markowitz Efficient Frontier &amp; Capital Allocation Line
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 italic">
            Strict interface conformance rendering with CAL tangency
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={showAssets}
              onChange={(e) => setShowAssets(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
            />
            <span>Assets</span>
          </label>
          <label className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={showCAL}
              onChange={(e) => setShowCAL(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
            />
            <span>CAL (Rf={(riskFreeRate * 100).toFixed(1)}%)</span>
          </label>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="h-[360px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            
            <XAxis 
              dataKey="volatility" 
              type="number" 
              name="Annual Volatility" 
              unit="%" 
              domain={[minX, maxX]}
              tick={{ fontSize: 11, fill: '#64748b' }}
              label={{ value: 'Annualized Volatility (σ_p, %)', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#64748b' }}
            />
            <YAxis 
              dataKey="expectedReturn" 
              type="number" 
              name="Expected Return" 
              unit="%" 
              tick={{ fontSize: 11, fill: '#64748b' }}
              label={{ value: 'Expected Annual Return (E[R_p], %)', angle: -90, position: 'insideLeft', offset: 10, fontSize: 11, fill: '#64748b' }}
            />
            
            {/* Risk-free rate reference line */}
            <ReferenceLine 
              y={riskFreeRate * 100} 
              stroke="#94a3b8" 
              strokeDasharray="4 4" 
              label={{ value: `Rf = ${(riskFreeRate * 100).toFixed(1)}%`, position: 'right', fill: '#64748b', fontSize: 10 }} 
            />

            <Tooltip 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white text-slate-900 text-xs p-3 rounded-2xl shadow-xl border border-slate-200 min-w-[200px]">
                      <div className="font-bold text-sm text-blue-700 border-b border-slate-100 pb-1 mb-1.5 font-serif">
                        {data.name || 'Frontier Candidate'}
                      </div>
                      <div className="space-y-1 font-mono text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Exp Return:</span>
                          <span className="font-semibold text-emerald-600">{data.expectedReturn || data.return}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Ann Volatility:</span>
                          <span className="font-semibold text-slate-800">{data.volatility}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Sharpe Ratio:</span>
                          <span className="font-bold text-blue-600">{data.sharpe}</span>
                        </div>
                        {data.assetClass && (
                          <div className="flex justify-between text-[10px] pt-1 text-slate-400 border-t border-slate-100 font-sans">
                            <span>Class:</span>
                            <span>{data.assetClass}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />

            {/* Frontier Line */}
            <Line 
              data={frontierData} 
              dataKey="expectedReturn" 
              stroke="#2563eb" 
              strokeWidth={2.5} 
              dot={false} 
              name="Markowitz Frontier" 
            />

            {/* Capital Allocation Line */}
            {showCAL && (
              <Line 
                data={calData} 
                dataKey="calReturn" 
                stroke="#64748b" 
                strokeWidth={1.5} 
                strokeDasharray="4 4" 
                dot={false} 
                name="Capital Allocation Line (CAL)" 
              />
            )}

            {/* Standalone Individual Assets */}
            {showAssets && (
              <Scatter data={assetPoints} name="Individual Assets">
                {assetPoints.map((entry, index) => (
                  <Cell key={`asset-${index}`} fill={entry.color} />
                ))}
              </Scatter>
            )}

            {/* Core Portfolios */}
            <Scatter data={portfolioPoints} name="Strategy Portfolios">
              {portfolioPoints.map((entry, index) => (
                <Cell key={`port-${index}`} fill={entry.color} />
              ))}
            </Scatter>

          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend & Key Metrics */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-200 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
          <span className="text-slate-700 font-semibold">★ Max Sharpe</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
          <span className="text-slate-700 font-semibold">◆ Min Volatility</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
          <span className="text-slate-700 font-semibold">⚖ Risk Parity</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-500"></span>
          <span className="text-slate-700 font-semibold">● 1/N Benchmark</span>
        </div>
      </div>

      {/* Professional Polish Metric Readouts */}
      <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
        <div>
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Expected Return</p>
          <p className="text-2xl font-mono text-slate-800">{((maxSharpePort?.expectedReturn || 0.087) * 100).toFixed(2)}%</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Sharpe Ratio</p>
          <p className="text-2xl font-mono text-slate-800">{(maxSharpePort?.sharpeRatio || 0.86).toFixed(2)}</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Max Drawdown</p>
          <p className="text-2xl font-mono text-slate-800">{((maxSharpePort?.maxDrawdown || -0.082) * 100).toFixed(2)}%</p>
        </div>
      </div>

    </div>
  );
};
