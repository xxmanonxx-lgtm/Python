import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import { HistoricalPriceData, PortfolioAllocation } from '../types/finance';
import { TrendingUp, ArrowDownCircle } from 'lucide-react';

interface HistoricalPerformanceChartProps {
  priceData: HistoricalPriceData;
  tickers: string[];
  maxSharpePort: PortfolioAllocation;
  minVolPort: PortfolioAllocation;
  riskParityPort: PortfolioAllocation;
  equalWeightPort: PortfolioAllocation;
}

export const HistoricalPerformanceChart: React.FC<HistoricalPerformanceChartProps> = ({
  priceData,
  tickers,
  maxSharpePort,
  minVolPort,
  riskParityPort,
  equalWeightPort
}) => {
  const [activeTab, setActiveTab] = useState<'wealth' | 'drawdown'>('wealth');
  const [timeRange, setTimeRange] = useState<'1Y' | '2Y' | 'ALL'>('ALL');

  // Compute daily cumulative wealth and drawdown for all strategies
  const dates = priceData?.dates || [];
  const numDays = dates.length;
  
  let sliceStart = 0;
  if (timeRange === '1Y') sliceStart = Math.max(0, numDays - 252);
  if (timeRange === '2Y') sliceStart = Math.max(0, numDays - 504);

  const slicedDates = dates.slice(sliceStart);

  // Pre-calculate cumulative trajectories
  let wealthMS = 10000;
  let peakMS = 10000;
  let wealthMV = 10000;
  let peakMV = 10000;
  let wealthRP = 10000;
  let peakRP = 10000;
  let wealthEQ = 10000;
  let peakEQ = 10000;

  const chartData: any[] = [];

  const step = Math.max(1, Math.floor((slicedDates.length || 100) / 100));

  for (let i = sliceStart; i < numDays; i++) {
    const d = dates[i];
    
    // Daily return for each portfolio
    let retMS = 0;
    let retMV = 0;
    let retRP = 0;
    let retEQ = 0;

    tickers.forEach(t => {
      const r = priceData?.returns?.[t]?.[i] || 0;
      retMS += (maxSharpePort?.weights?.[t] || 0) * r;
      retMV += (minVolPort?.weights?.[t] || 0) * r;
      retRP += (riskParityPort?.weights?.[t] || 0) * r;
      retEQ += (equalWeightPort?.weights?.[t] || 0) * r;
    });

    wealthMS *= (1 + retMS);
    if (wealthMS > peakMS) peakMS = wealthMS;
    const ddMS = (wealthMS - peakMS) / peakMS * 100;

    wealthMV *= (1 + retMV);
    if (wealthMV > peakMV) peakMV = wealthMV;
    const ddMV = (wealthMV - peakMV) / peakMV * 100;

    wealthRP *= (1 + retRP);
    if (wealthRP > peakRP) peakRP = wealthRP;
    const ddRP = (wealthRP - peakRP) / peakRP * 100;

    wealthEQ *= (1 + retEQ);
    if (wealthEQ > peakEQ) peakEQ = wealthEQ;
    const ddEQ = (wealthEQ - peakEQ) / peakEQ * 100;

    if (i % step === 0 || i === numDays - 1) {
      chartData.push({
        date: d,
        msWealth: Math.round(wealthMS),
        mvWealth: Math.round(wealthMV),
        rpWealth: Math.round(wealthRP),
        eqWealth: Math.round(wealthEQ),
        msDd: Number(ddMS.toFixed(2)),
        mvDd: Number(ddMV.toFixed(2)),
        rpDd: Number(ddRP.toFixed(2)),
        eqDd: Number(ddEQ.toFixed(2))
      });
    }
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex-1 flex flex-col justify-between" id="historical-performance-container">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600">HISTORICAL BACKTEST</span>
            <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">
              {timeRange}
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-1 font-serif">
            {activeTab === 'wealth' ? 'Cumulative Growth of $10,000 Portfolio' : 'Underwater Drawdown Risk Profile (%)'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Empirical backtest trajectories vs. the 1/N equal weight baseline
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Chart Type Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveTab('wealth')}
              className={`flex items-center gap-1 text-xs py-1 px-3 rounded-lg font-semibold transition-all cursor-pointer ${
                activeTab === 'wealth'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
              <span>Growth</span>
            </button>
            <button
              onClick={() => setActiveTab('drawdown')}
              className={`flex items-center gap-1 text-xs py-1 px-3 rounded-lg font-semibold transition-all cursor-pointer ${
                activeTab === 'drawdown'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowDownCircle className="w-3.5 h-3.5" />
              <span>Drawdown</span>
            </button>
          </div>

          {/* Time Range Selector */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 font-mono">
            {(['1Y', '2Y', 'ALL'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`text-[11px] py-1 px-2.5 rounded-lg font-bold transition-all cursor-pointer ${
                  timeRange === r
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-[340px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'wealth' ? (
            <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 11, fill: '#64748b' }} 
                tickFormatter={(val) => typeof val === 'string' ? val.slice(0, 7) : val}
              />
              <YAxis 
                tick={{ fontSize: 11, fill: '#64748b' }} 
                domain={['auto', 'auto']}
                tickFormatter={(val) => `$${(val / 1000).toFixed(1)}k`}
              />
              <Tooltip 
                formatter={(val: any, name: string | undefined) => [
                  `$${Number(val).toLocaleString()}`, 
                  name === 'msWealth' ? 'Max Sharpe' :
                  name === 'mvWealth' ? 'Min Volatility' :
                  name === 'rpWealth' ? 'Risk Parity' : '1/N Benchmark'
                ]}
                labelFormatter={(lbl) => `Date: ${lbl}`}
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '16px', fontSize: '11px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              />
              <Legend 
                formatter={(val) => 
                  val === 'msWealth' ? '★ Max Sharpe' :
                  val === 'mvWealth' ? '◆ Min Volatility' :
                  val === 'rpWealth' ? '⚖ Risk Parity' : '● 1/N Benchmark'
                }
              />
              <Line type="monotone" dataKey="msWealth" stroke="#2563eb" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="mvWealth" stroke="#059669" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="rpWealth" stroke="#d97706" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="eqWealth" stroke="#64748b" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
            </LineChart>
          ) : (
            <AreaChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 11, fill: '#64748b' }} 
                tickFormatter={(val) => typeof val === 'string' ? val.slice(0, 7) : val}
              />
              <YAxis 
                tick={{ fontSize: 11, fill: '#64748b' }} 
                domain={[-40, 0]}
                unit="%"
              />
              <Tooltip 
                formatter={(val: any, name: string | undefined) => [
                  `${val}%`, 
                  name === 'msDd' ? 'Max Sharpe' :
                  name === 'mvDd' ? 'Min Volatility' :
                  name === 'rpDd' ? 'Risk Parity' : '1/N Benchmark'
                ]}
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '16px', fontSize: '11px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              />
              <Legend 
                formatter={(val) => 
                  val === 'msDd' ? 'Max Sharpe Drawdown' :
                  val === 'mvDd' ? 'Min Vol Drawdown' :
                  val === 'rpDd' ? 'Risk Parity Drawdown' : '1/N Benchmark Drawdown'
                }
              />
              <Area type="monotone" dataKey="eqDd" stroke="#94a3b8" fill="#e2e8f0" fillOpacity={0.6} strokeWidth={1.5} />
              <Area type="monotone" dataKey="msDd" stroke="#2563eb" fill="#bfdbfe" fillOpacity={0.4} strokeWidth={2} />
              <Area type="monotone" dataKey="mvDd" stroke="#059669" fill="#a7f3d0" fillOpacity={0.4} strokeWidth={2} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>

    </div>
  );
};
