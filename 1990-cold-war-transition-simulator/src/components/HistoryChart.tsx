import React, { useState } from 'react';
import { FactionState } from '../types';
import { Radio, Crosshair, HelpCircle, Activity } from 'lucide-react';

interface HistoryChartProps {
  history: FactionState[];
}

export default function HistoryChart({ history }: HistoryChartProps) {
  const [selectedMetrics, setSelectedMetrics] = useState({
    state_assets: true,
    rubles_inflation: true,
    state_usd_reserves: false,
    unemployment_rate: true,
    rage_meter: true,
  });

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-72 bg-zinc-950 border-2 border-zinc-900 rounded-md p-6 text-center text-zinc-600 font-mono military-grid">
        <Radio className="w-8 h-8 text-zinc-700 animate-pulse mb-3" />
        <p className="text-xs tracking-wider uppercase">[ NO TELEMETRY RECEIVED ]</p>
        <p className="text-[10px] text-zinc-700 mt-1">Initiate simulation ticks to establish connection.</p>
      </div>
    );
  }

  const toggleMetric = (key: keyof typeof selectedMetrics) => {
    setSelectedMetrics(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Dimensions
  const paddingLeft = 70;
  const paddingRight = 40;
  const paddingTop = 30;
  const paddingBottom = 45;
  const width = 850;
  const height = 280;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Maximum value calculation for dynamic scaling
  const maxValues = {
    state_assets: Math.max(...history.map(h => h.stateBureaucracy.state_assets), 10000),
    rubles_inflation: Math.max(...history.map(h => h.stateBureaucracy.rubles_inflation * 100), 500),
    state_usd_reserves: Math.max(...history.map(h => h.stateBureaucracy.usd_reserves), 1000),
    unemployment_rate: 100, // percentage
    rage_meter: 100, // percentage
  };

  const getPoints = (metric: keyof typeof selectedMetrics) => {
    if (history.length === 0) return '';
    
    return history.map((d, index) => {
      // Avoid division by zero when only 1 element exists
      const x = history.length > 1 
        ? paddingLeft + (index / (history.length - 1)) * chartWidth 
        : paddingLeft + chartWidth / 2;
      
      let val = 0;
      let max = 100;
      
      if (metric === 'state_assets') {
        val = d.stateBureaucracy.state_assets;
        max = maxValues.state_assets;
      } else if (metric === 'rubles_inflation') {
        val = d.stateBureaucracy.rubles_inflation * 100;
        max = maxValues.rubles_inflation;
      } else if (metric === 'state_usd_reserves') {
        val = d.stateBureaucracy.usd_reserves;
        max = maxValues.state_usd_reserves;
      } else if (metric === 'unemployment_rate') {
        val = d.workingClass.unemployment_rate * 100;
        max = 100;
      } else if (metric === 'rage_meter') {
        val = d.workingClass.rage_meter * 100;
        max = 100;
      }

      const normalizedY = max > 0 ? val / max : 0;
      const y = height - paddingBottom - normalizedY * chartHeight;
      return `${x},${y}`;
    }).join(' ');
  };

  const metricsConfig = [
    { key: 'state_assets' as const, label: '國有資產 (State Assets)', color: '#38bdf8', glowClass: 'glow-text-green' },
    { key: 'rubles_inflation' as const, label: '盧布通膨 (Ruble Inflation)', color: '#f87171', glowClass: 'glow-text-red' },
    { key: 'state_usd_reserves' as const, label: '官僚美元 (Bureaucracy USD)', color: '#34d399', glowClass: 'glow-text-green' },
    { key: 'unemployment_rate' as const, label: '工人失業率 (Unemployment)', color: '#c084fc', glowClass: 'glow-text-green' },
    { key: 'rage_meter' as const, label: '社會憤怒值 (Rage Meter)', color: '#fbbf24', glowClass: 'glow-text-amber' },
  ];

  return (
    <div id="simulation-history-chart" className="relative bg-zinc-950 border-2 border-zinc-900 rounded-md p-5 crt-screen">
      
      {/* Background Military Grid */}
      <div className="absolute inset-0 bg-zinc-950/20 pointer-events-none military-grid"></div>

      {/* Grid Scanline Sweep */}
      <div className="absolute top-0 left-0 w-full h-1 bg-green-500/15 radar-sweep-line pointer-events-none z-10"></div>

      {/* Decorative corner brackets like a high-tech scope */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-green-500/30"></div>
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-green-500/30"></div>
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-green-500/30"></div>
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-green-500/30"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 z-10 relative">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-green-500 animate-pulse" />
          <div>
            <h3 className="text-green-400 font-mono font-bold text-sm tracking-wider uppercase flex items-center gap-2">
              [ TELEMETRY PLOT: GEOPOLITICAL OSCILLOSCOPE ]
            </h3>
            <p className="text-zinc-500 text-[10px] font-mono">
              REAL-TIME HISTORICAL METRICS PLOTTER // FREQUENCY: 1 TICK/MONTH
            </p>
          </div>
        </div>
        
        {/* Metric Toggles in military layout */}
        <div className="flex flex-wrap gap-2">
          {metricsConfig.map(m => (
            <button
              key={m.key}
              id={`toggle-metric-${m.key}`}
              onClick={() => toggleMetric(m.key)}
              className={`px-2.5 py-1 rounded text-[10px] font-mono border transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedMetrics[m.key]
                  ? 'bg-zinc-900 border-green-500/60 text-green-400 font-bold'
                  : 'bg-transparent border-zinc-800 text-zinc-600 hover:text-zinc-400'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: m.color }}></span>
              {m.label.split(' ')[0]}
              {selectedMetrics[m.key] && <span className="text-[8px] bg-green-950 px-1 py-0.2 rounded text-green-500 ml-1">ON</span>}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas styled like an 80s/90s laboratory CRT oscilloscope */}
      <div className="relative w-full overflow-x-auto select-none bg-black/40 border border-zinc-900 rounded p-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[700px] h-auto overflow-visible font-mono"
        >
          {/* Cathode Grid Lines */}
          <g stroke="#166534" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.3">
            {/* Horizontal divisions */}
            <line x1={paddingLeft} y1={paddingTop} x2={width - paddingRight} y2={paddingTop} />
            <line x1={paddingLeft} y1={paddingTop + chartHeight * 0.25} x2={width - paddingRight} y2={paddingTop + chartHeight * 0.25} />
            <line x1={paddingLeft} y1={paddingTop + chartHeight * 0.5} x2={width - paddingRight} y2={paddingTop + chartHeight * 0.5} />
            <line x1={paddingLeft} y1={paddingTop + chartHeight * 0.75} x2={width - paddingRight} y2={paddingTop + chartHeight * 0.75} />
            <line x1={paddingLeft} y1={height - paddingBottom} x2={width - paddingRight} y2={height - paddingBottom} />
            
            {/* Vertical divisions */}
            <line x1={paddingLeft + chartWidth * 0.25} y1={paddingTop} x2={paddingLeft + chartWidth * 0.25} y2={height - paddingBottom} />
            <line x1={paddingLeft + chartWidth * 0.5} y1={paddingTop} x2={paddingLeft + chartWidth * 0.5} y2={height - paddingBottom} />
            <line x1={paddingLeft + chartWidth * 0.75} y1={paddingTop} x2={paddingLeft + chartWidth * 0.75} y2={height - paddingBottom} />
          </g>

          {/* Solid Axes */}
          <g stroke="#15803d" strokeWidth="1.5">
            <line x1={paddingLeft} y1={height - paddingBottom} x2={width - paddingRight} y2={height - paddingBottom} />
            <line x1={paddingLeft} y1={paddingTop} x2={paddingLeft} y2={height - paddingBottom} />
          </g>

          {/* Axis Labels */}
          <g fill="#22c55e" fontSize="9" textAnchor="end" opacity="0.7">
            <text x={paddingLeft - 8} y={paddingTop + 3}>[100% MAX]</text>
            <text x={paddingLeft - 8} y={paddingTop + chartHeight / 2 + 3}>[50% MID]</text>
            <text x={paddingLeft - 8} y={height - paddingBottom + 3}>[0.00 MIN]</text>
          </g>

          {/* X-axis months */}
          <g fill="#22c55e" fontSize="9" textAnchor="middle" opacity="0.8">
            {history.map((d, idx) => {
              const total = history.length;
              const step = Math.ceil(total / 8);
              if (idx % step === 0 || idx === total - 1) {
                const x = total > 1 
                  ? paddingLeft + (idx / (total - 1)) * chartWidth 
                  : paddingLeft + chartWidth / 2;
                return (
                  <g key={idx}>
                    <line x1={x} y1={height - paddingBottom} x2={x} y2={height - paddingBottom + 5} stroke="#15803d" strokeWidth="1.5" />
                    <text x={x} y={height - paddingBottom + 16}>M-{d.month}</text>
                  </g>
                );
              }
              return null;
            })}
          </g>

          {/* Oscilloscope Lines */}
          {metricsConfig.map(m => {
            if (!selectedMetrics[m.key] || history.length < 1) return null;
            
            const points = getPoints(m.key);
            if (!points) return null;

            return (
              <g key={m.key}>
                {/* Glowing thick radar signal path */}
                <polyline
                  fill="none"
                  stroke={m.color}
                  strokeWidth="3.5"
                  opacity="0.25"
                  points={points}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Precise scanning core beam */}
                <polyline
                  fill="none"
                  stroke={m.color}
                  strokeWidth="2"
                  points={points}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                
                {/* Target nodes */}
                {history.map((d, idx) => {
                  const total = history.length;
                  const x = total > 1 
                    ? paddingLeft + (idx / (total - 1)) * chartWidth 
                    : paddingLeft + chartWidth / 2;
                  
                  let val = 0;
                  let max = 100;
                  if (m.key === 'state_assets') {
                    val = d.stateBureaucracy.state_assets;
                    max = maxValues.state_assets;
                  } else if (m.key === 'rubles_inflation') {
                    val = d.stateBureaucracy.rubles_inflation * 100;
                    max = maxValues.rubles_inflation;
                  } else if (m.key === 'state_usd_reserves') {
                    val = d.stateBureaucracy.usd_reserves;
                    max = maxValues.state_usd_reserves;
                  } else if (m.key === 'unemployment_rate') {
                    val = d.workingClass.unemployment_rate * 100;
                    max = 100;
                  } else if (m.key === 'rage_meter') {
                    val = d.workingClass.rage_meter * 100;
                    max = 100;
                  }
                  
                  const normalizedY = max > 0 ? val / max : 0;
                  const y = height - paddingBottom - normalizedY * chartHeight;
                  
                  // Only show dots on hover or on endpoints for readability
                  if (total > 25 && idx !== 0 && idx !== total - 1) return null;

                  return (
                    <g key={idx} className="cursor-pointer">
                      <circle
                        cx={x}
                        cy={y}
                        r="3"
                        fill="#000000"
                        stroke={m.color}
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Technical digital outputs below chart */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4 pt-4 border-t border-zinc-900 z-10 relative">
        {metricsConfig.map(m => {
          const isSelected = selectedMetrics[m.key];
          const latestVal = history[history.length - 1];
          let formattedVal = 'N/A';
          let labelStr = m.label.split(' ')[0];
          
          if (latestVal) {
            if (m.key === 'state_assets') {
              formattedVal = `${Math.round(latestVal.stateBureaucracy.state_assets).toLocaleString()} T`;
            } else if (m.key === 'rubles_inflation') {
              formattedVal = `${Math.round(latestVal.stateBureaucracy.rubles_inflation * 100)}%`;
            } else if (m.key === 'state_usd_reserves') {
              formattedVal = `$${Math.round(latestVal.stateBureaucracy.usd_reserves).toLocaleString()}`;
            } else if (m.key === 'unemployment_rate') {
              formattedVal = `${(latestVal.workingClass.unemployment_rate * 100).toFixed(1)}%`;
            } else if (m.key === 'rage_meter') {
              formattedVal = `${(latestVal.workingClass.rage_meter * 100).toFixed(1)}%`;
            }
          }

          return (
            <div 
              key={m.key} 
              className={`p-2.5 rounded border transition-all font-mono ${
                isSelected 
                  ? 'bg-zinc-900 border-zinc-800 glow-border-green' 
                  : 'opacity-30 border-transparent'
              }`}
            >
              <div className="text-[9px] text-zinc-500 uppercase truncate">{labelStr}</div>
              <div className="text-xs font-bold mt-1 tracking-wider" style={{ color: m.color }}>
                {formattedVal}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export { HistoryChart };
