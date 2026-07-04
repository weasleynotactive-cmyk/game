import React from 'react';
import { StateBureaucracy, GlobalCapital, WorkingClass } from '../types';
import { 
  TrendingUp, 
  AlertTriangle, 
  Briefcase, 
  Landmark, 
  ShieldAlert, 
  Globe, 
  Flame, 
  Zap, 
  DollarSign,
  Radio,
  Cpu,
  Shield,
  Activity,
  ChevronRight
} from 'lucide-react';

interface FactionCardProps {
  type: 'bureaucracy' | 'capital' | 'working';
  data: any; // Can be StateBureaucracy | GlobalCapital | WorkingClass depending on type
}

export default function FactionCard({ type, data }: FactionCardProps) {
  // Riveted metal corner decorations
  const RivetCorners = () => (
    <>
      <div className="absolute top-1 left-1 w-1 h-1 bg-zinc-800 rounded-full border border-zinc-700"></div>
      <div className="absolute top-1 right-1 w-1 h-1 bg-zinc-800 rounded-full border border-zinc-700"></div>
      <div className="absolute bottom-1 left-1 w-1 h-1 bg-zinc-800 rounded-full border border-zinc-700"></div>
      <div className="absolute bottom-1 right-1 w-1 h-1 bg-zinc-800 rounded-full border border-zinc-700"></div>
    </>
  );

  if (type === 'bureaucracy') {
    const bData = data as StateBureaucracy;
    const isInflationHigh = bData.rubles_inflation > 2.0; // Over 200%
    const isAssetsEmpty = bData.state_assets <= 0;

    return (
      <div id="faction-card-bureaucracy" className="relative bg-zinc-950 border-2 border-red-900/60 rounded-md overflow-hidden flex flex-col h-full shadow-lg shadow-red-950/20 crt-screen glow-border-red">
        <RivetCorners />
        
        {/* Scanning Line overlay */}
        <div className="absolute inset-0 bg-red-950/5 pointer-events-none military-grid"></div>

        {/* Header strip */}
        <div className="bg-zinc-900/95 px-4 py-3 border-b border-red-900/50 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-red-950/80 border border-red-800/80 rounded">
              <Landmark className="w-4 h-4 text-red-500 animate-pulse" />
            </div>
            <div>
              <h4 className="text-red-400 font-mono font-bold text-sm tracking-widest uppercase glow-text-red">
                StateBureaucracy
              </h4>
              <p className="text-[9px] text-zinc-500 font-mono">SYS-ID: CPC-SOV-1990</p>
            </div>
          </div>
          <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-red-950 text-red-400 border border-red-800/80">
            SOVIET COMMAND
          </span>
        </div>

        {/* Card Content */}
        <div className="p-4 flex-grow flex flex-col justify-between gap-4 z-10">
          {/* Subheader info stats */}
          <div className="flex justify-between text-[9px] font-mono text-zinc-500 border-b border-zinc-900 pb-2">
            <span>LOCATION: SECTOR-EAST</span>
            <span>DIAGNOSTIC: {isAssetsEmpty ? 'LIQUIDATED' : 'STRUGGLING'}</span>
          </div>

          <p className="text-zinc-400 text-xs leading-relaxed font-mono">
            《計劃經濟官僚建制派》：控有殘存的公有重工業與基礎設施遗產，受困於盧布惡性通膨與龐大財政赤字。被迫賤賣家底換取外匯維持體制運作。
          </p>

          <div className="space-y-4 my-2">
            {/* Metric 1: State Assets */}
            <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-800/60">
              <div className="flex justify-between items-center mb-1 text-xs font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-red-500" /> 
                  國有重工資產 (State Assets)
                </span>
                <span className={`font-bold ${isAssetsEmpty ? 'text-zinc-600 line-through' : 'text-red-400 glow-text-red'}`}>
                  {isAssetsEmpty ? '0.00 (已清算完畢)' : `${Math.round(bData.state_assets).toLocaleString()} TONS`}
                </span>
              </div>
              <div className="h-2 bg-zinc-950 rounded border border-zinc-800 p-0.5 overflow-hidden">
                <div 
                  className="h-full bg-red-600 transition-all duration-500 shadow-[0_0_8px_#ef4444]"
                  style={{ width: `${Math.min((bData.state_assets / 10000) * 100, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] text-zinc-600 font-mono mt-1">
                <span>0.00 (EMPTY)</span>
                <span>CAP: 10,000 (SOVIET-MAX)</span>
              </div>
            </div>

            {/* Metric 2: Rubles Inflation */}
            <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-800/60">
              <div className="flex justify-between items-center mb-1 text-xs font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-red-500" /> 
                  盧布惡性通膨率 (Inflation Rate)
                </span>
                <span className={`font-bold ${isInflationHigh ? 'text-red-500 animate-pulse glow-text-red' : 'text-zinc-300'}`}>
                  {Math.round(bData.rubles_inflation * 100)}%
                </span>
              </div>
              <div className="h-2 bg-zinc-950 rounded border border-zinc-800 p-0.5 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 shadow-[0_0_8px_#ef4444] ${isInflationHigh ? 'bg-red-500' : 'bg-red-800'}`}
                  style={{ width: `${Math.min((bData.rubles_inflation / 10) * 100, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] text-zinc-600 font-mono mt-1">
                <span>CRITICAL LEVEL: &gt;200%</span>
                <span>SYS_MAX: 1000%</span>
              </div>
            </div>

            {/* Sub-Metrics: USD reserves and Deficit */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="bg-zinc-900/80 p-2 rounded border border-zinc-850/80 font-mono">
                <div className="text-[9px] text-zinc-500 uppercase">官僚美元儲備</div>
                <div className="text-sm font-bold text-emerald-400 mt-1 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  {Math.round(bData.usd_reserves).toLocaleString()}
                </div>
              </div>
              <div className="bg-zinc-900/80 p-2 rounded border border-zinc-850/80 font-mono">
                <div className="text-[9px] text-zinc-500 uppercase">本月財政赤字</div>
                <div className="text-sm font-bold text-red-400 mt-1">
                  -{Math.round(bData.budget_deficit).toLocaleString()} 盧布
                </div>
              </div>
            </div>
          </div>

          {/* Alert footer */}
          {isInflationHigh && (
            <div className="bg-red-950/40 border border-red-900 p-2 text-[10px] font-mono text-red-400 flex items-start gap-1.5 animate-pulse rounded">
              <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
              <span>[CRITICAL WARNING] 本幣信用崩潰！財政部正被迫拋售資產以吸納華爾街美元。此舉將進一步削減工人崗位！</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (type === 'capital') {
    const cData = data as GlobalCapital;
    const percentageAcquired = (cData.acquired_equity / 10000) * 100;

    return (
      <div id="faction-card-capital" className="relative bg-zinc-950 border-2 border-emerald-900/60 rounded-md overflow-hidden flex flex-col h-full shadow-lg shadow-emerald-950/20 crt-screen glow-border-green">
        <RivetCorners />
        
        {/* Scanning Line overlay */}
        <div className="absolute inset-0 bg-emerald-950/5 pointer-events-none military-grid"></div>

        {/* Header strip */}
        <div className="bg-zinc-900/95 px-4 py-3 border-b border-emerald-900/50 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-emerald-950/80 border border-emerald-850 rounded">
              <Globe className="w-4 h-4 text-emerald-400 animate-spin-slow" />
            </div>
            <div>
              <h4 className="text-emerald-400 font-mono font-bold text-sm tracking-widest uppercase glow-text-green">
                GlobalCapital
              </h4>
              <p className="text-[9px] text-zinc-500 font-mono">SYS-ID: WST-FED-1990</p>
            </div>
          </div>
          <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/80">
            WALL STREET
          </span>
        </div>

        {/* Card Content */}
        <div className="p-4 flex-grow flex flex-col justify-between gap-4 z-10">
          {/* Subheader info stats */}
          <div className="flex justify-between text-[9px] font-mono text-zinc-500 border-b border-zinc-900 pb-2">
            <span>OFFSHORE RESERVE: UNLIMITED</span>
            <span>STANCE: PREDATORY EXPANSION</span>
          </div>

          <p className="text-zinc-400 text-xs leading-relaxed font-mono">
            《全球資本/華爾街集團》：掌握西方發達國家與IMF等跨國金融機關。伺機以超低折價（通常為5折半價）吃下東歐重工業所有權。
          </p>

          <div className="space-y-4 my-2">
            {/* Metric 1: USD Reserves */}
            <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-800/60">
              <div className="flex justify-between items-center mb-1 text-xs font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> 美元儲備 (USD Liquidity)
                </span>
                <span className="font-bold text-emerald-400 glow-text-green">
                  ${Math.round(cData.usd_reserves).toLocaleString()}
                </span>
              </div>
              <div className="h-2 bg-zinc-950 rounded border border-zinc-800 p-0.5 overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-500 shadow-[0_0_8px_#10b981]"
                  style={{ width: `${Math.min((cData.usd_reserves / 50000) * 100, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] text-zinc-600 font-mono mt-1">
                <span>0.00 USD</span>
                <span>STARTING: $50,000</span>
              </div>
            </div>

            {/* Metric 2: Acquired Assets Equity */}
            <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-800/60">
              <div className="flex justify-between items-center mb-1 text-xs font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" /> 已吞併股權 (Acquired Assets)
                </span>
                <span className="font-bold text-teal-400">
                  {Math.round(cData.acquired_equity).toLocaleString()} TONS ({percentageAcquired.toFixed(1)}%)
                </span>
              </div>
              <div className="h-2 bg-zinc-950 rounded border border-zinc-800 p-0.5 overflow-hidden">
                <div 
                  className="h-full bg-teal-500 transition-all duration-500 shadow-[0_0_8px_#14b8a6]"
                  style={{ width: `${Math.min(percentageAcquired, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] text-zinc-600 font-mono mt-1">
                <span>0% OWNED</span>
                <span>GOAL: 100% PRIVATE CONTROL</span>
              </div>
            </div>

            {/* Sub-Metric block */}
            <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-850 font-mono">
              <div className="text-[9px] text-zinc-500 uppercase flex items-center gap-1">
                <Radio className="w-3 h-3 text-emerald-500 animate-pulse" /> 
                金融戰略分析
              </div>
              <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                通膨越劇烈，盧布就越貶值，折合美元的重工資產就越便宜。這是華爾街最完美的掠奪收割期。
              </p>
            </div>
          </div>

          {/* Bottom Info Status */}
          <div className="bg-zinc-900/30 border border-zinc-800 p-2 text-[9px] font-mono text-zinc-500 rounded">
            [STRATEGY CODE] CAP-SECURE-90 // 利用高利率和重組債務，將其資產進行拆分拋售。
          </div>
        </div>
      </div>
    );
  }

  // Working Class Card
  const wData = data as WorkingClass;
  const isAngry = wData.rage_meter > 0.80;
  const isHighUnemployment = wData.unemployment_rate > 0.15;

  return (
    <div id="faction-card-working" className="relative bg-zinc-950 border-2 border-amber-900/60 rounded-md overflow-hidden flex flex-col h-full shadow-lg shadow-amber-950/20 crt-screen glow-border-amber">
      <RivetCorners />
      
      {/* Scanning Line overlay */}
      <div className="absolute inset-0 bg-amber-950/5 pointer-events-none military-grid"></div>

      {/* Header strip */}
      <div className="bg-zinc-900/95 px-4 py-3 border-b border-amber-900/50 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-amber-950/80 border border-amber-800 rounded">
            <Flame className={`w-4 h-4 text-amber-500 ${isAngry ? 'animate-bounce' : 'animate-pulse'}`} />
          </div>
          <div>
            <h4 className="text-amber-400 font-mono font-bold text-sm tracking-widest uppercase glow-text-amber">
              WorkingClass
            </h4>
            <p className="text-[9px] text-zinc-500 font-mono">SYS-ID: PROLE-URBAN-1990</p>
          </div>
        </div>
        <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-amber-950 text-amber-400 border border-amber-800/80">
          PROLETARIAT
        </span>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-grow flex flex-col justify-between gap-4 z-10">
        {/* Subheader info stats */}
        <div className="flex justify-between text-[9px] font-mono text-zinc-500 border-b border-zinc-900 pb-2">
          <span>UNION STATUS: ORGANIZED</span>
          <span>STRIKE CAPACITY: HIGH</span>
        </div>

        <p className="text-zinc-400 text-xs leading-relaxed font-mono">
          《工人階級/社會大眾》：承受私有化重組裁員（每次 +2%）與工資購買力腰斬（每次 -8%）的社會代價。憤怒突破 80% 即爆發罷工沒收與暴動。
        </p>

        <div className="space-y-4 my-2">
          {/* Metric 1: Unemployment Rate */}
          <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-800/60">
            <div className="flex justify-between items-center mb-1 text-xs font-mono">
              <span className="text-zinc-400 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-amber-500" />
                實體失業率 (Unemployment Rate)
              </span>
              <span className={`font-bold ${isHighUnemployment ? 'text-red-400 animate-pulse glow-text-red' : 'text-amber-400'}`}>
                {(wData.unemployment_rate * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-zinc-950 rounded border border-zinc-800 p-0.5 overflow-hidden">
              <div 
                className="h-full bg-amber-500 transition-all duration-500 shadow-[0_0_8px_#f59e0b]"
                style={{ width: `${Math.min((wData.unemployment_rate) * 100, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[9px] text-zinc-600 font-mono mt-1">
              <span>NATURAL: 5.0%</span>
              <span>CRITICAL ALERT: &gt;15%</span>
            </div>
          </div>

          {/* Metric 2: Rage Meter */}
          <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-800/60">
            <div className="flex justify-between items-center mb-1 text-xs font-mono">
              <span className="text-zinc-400 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-red-500" />
                階級革命怒火 (Rage Meter)
              </span>
              <span className={`font-black ${isAngry ? 'text-red-500 animate-bounce glow-text-red' : 'text-amber-500 glow-text-amber'}`}>
                {(wData.rage_meter * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-zinc-950 rounded border border-zinc-800 p-0.5 overflow-hidden relative">
              {/* Trigger Threshold line */}
              <div className="absolute right-[20%] top-0 bottom-0 w-1 bg-red-600 z-10 animate-pulse"></div>
              <div 
                className={`h-full transition-all duration-500 shadow-[0_0_8px_#ef4444] ${isAngry ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`}
                style={{ width: `${Math.min((wData.rage_meter) * 100, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[9px] text-zinc-600 font-mono mt-1">
              <span>STABLE ZONE</span>
              <span className="text-red-400 font-bold">UNREST THRESHOLD (80%)</span>
            </div>
          </div>

          {/* Sub-Metrics: Purchasing Power */}
          <div className="bg-zinc-900/80 p-2 rounded border border-zinc-850 font-mono">
            <div className="flex justify-between items-center text-xs">
              <span className="text-zinc-500">工資實質購買力 (Purchasing Power)</span>
              <span className="font-bold text-cyan-400 glow-text-green">{(wData.purchasing_power * 100).toFixed(0)}%</span>
            </div>
            <div className="h-1.5 bg-zinc-950 rounded overflow-hidden mt-1.5">
              <div 
                className="h-full bg-cyan-400 transition-all duration-500"
                style={{ width: `${Math.min(wData.purchasing_power * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Alert footer */}
        {isAngry ? (
          <div className="bg-red-950/50 border border-red-800 rounded p-2.5 text-[10px] font-mono text-red-400 flex items-start gap-1.5 animate-pulse">
            <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block uppercase">[STRIKE WARNING]</span>
              <span>憤怒超越臨界值！下一回合將爆發暴動，強行砸毀與充公官僚 15% 核心資產及美元。</span>
            </div>
          </div>
        ) : (
          <div className="bg-zinc-900/30 border border-zinc-800 p-2 text-[9px] font-mono text-zinc-500 rounded">
            [DANGER CODE] PRO-RISE-12 // 目前憤怒呈受控狀態。注意通膨與高失業率會加速怒氣積攢。
          </div>
        )}
      </div>
    </div>
  );
}
export { FactionCard };
