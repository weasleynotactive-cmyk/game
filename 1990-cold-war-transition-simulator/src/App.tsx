import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronRight, 
  Settings, 
  FileCode, 
  TrendingUp, 
  History, 
  Terminal, 
  Sliders, 
  AlertTriangle, 
  Flame, 
  Landmark, 
  Globe,
  Radio,
  Eye,
  Activity,
  Cpu,
  Compass,
  Crosshair,
  ShieldAlert,
  Zap,
  Volume2,
  VolumeX,
  RefreshCw,
  Power,
  Layers,
  MapPin,
  Clock
} from 'lucide-react';
import { FactionState, SimulationLog, SimulationParameters } from './types';
import FactionCard from './components/FactionCard';
import HistoryChart from './components/HistoryChart';
import CodeViewer from './components/CodeViewer';

const defaultParameters: SimulationParameters = {
  initialStateAssets: 10000,
  initialInflation: 5.0,        // 500%
  initialGlobalUsd: 50000,
  privatizationRate: 0.10,      // 10%
  assetDiscount: 0.50,          // 5折賤賣
  rubleToUsdRate: 100,          // 基礎匯率: 1 USD 兌換 100 盧布
  unemploymentIncrease: 0.02,   // 每次失業率上升 2%
  purchasingPowerDrop: 0.08,    // 每次購買力下降 8%
  deficitMin: 1000,             // 隨機赤字下限 (盧布)
  deficitMax: 3000,             // 隨機赤字上限 (盧布)
  inflationReductionPerUsd: 0.005, // 每 1 美元外匯注入平抑 0.5% 通膨點數
};

const initialFactionState = (params: SimulationParameters): FactionState => ({
  stateBureaucracy: {
    state_assets: params.initialStateAssets,
    rubles_inflation: params.initialInflation,
    usd_reserves: 0,
    budget_deficit: 0,
  },
  globalCapital: {
    usd_reserves: params.initialGlobalUsd,
    acquired_equity: 0,
  },
  workingClass: {
    unemployment_rate: 0.05, // 5%
    rage_meter: 0.20,       // 20%
    purchasing_power: 1.00,  // 100%
  },
  month: 0,
});

export default function App() {
  // Simulation parameters
  const [params, setParams] = useState<SimulationParameters>(defaultParameters);
  
  // Simulation current states
  const [currentState, setCurrentState] = useState<FactionState>(initialFactionState(defaultParameters));
  
  // Historical data for charting
  const [history, setHistory] = useState<FactionState[]>([initialFactionState(defaultParameters)]);
  
  // Simulation logs
  const [logs, setLogs] = useState<SimulationLog[]>([
    {
      id: 'init-0',
      month: 0,
      type: 'system',
      message: '波蘭圓桌會議與柏林牆倒塌，冷戰格局告終。東歐各國啟動「休克療法」與私有化大轉型。',
      details: [
        '計畫經濟官僚建制派 (StateBureaucracy) 控有 10,000 單位國有重工業遺產，但盧布通膨率已高達 500%。',
        '全球資本 (GlobalCapital) 以華爾街為核心，坐擁 50,000 美元龐大資本儲備，隨時準備大舉吞併。',
        '工人階級 (WorkingClass) 失業率處於 5% 歷史常態，但私有化及失業浪潮正威脅著他們的生存。'
      ]
    }
  ]);

  // UI state
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState<number>(1500); // ms per tick
  const [activeTab, setActiveTab] = useState<'chart' | 'code'>('chart');
  const [isParamsOpen, setIsParamsOpen] = useState(true);
  const [logFilter, setLogFilter] = useState<'all' | 'privatization' | 'unrest'>('all');
  
  // Interactive Custom immersive features
  const [isCrtEnabled, setIsCrtEnabled] = useState(true);
  const [isSirenActive, setIsSirenActive] = useState(false);
  const [selectedSector, setSelectedSector] = useState<'alpha' | 'bravo' | 'charlie'>('alpha');
  const [radarTargetAngle, setRadarTargetAngle] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const logEndRef = useRef<HTMLDivElement | null>(null);

  // Radar sweep animation hook
  useEffect(() => {
    const radarInterval = setInterval(() => {
      setRadarTargetAngle(prev => (prev + 5) % 360);
    }, 50);
    return () => clearInterval(radarInterval);
  }, []);

  // Helper to format date into 1990 - 2009 (240 months maximum)
  const getFormattedDate = (monthOffset: number): string => {
    const startYear = 1990;
    const startMonthNameIndex = 6; // July
    const totalMonths = startMonthNameIndex + monthOffset;
    const currentYear = startYear + Math.floor(totalMonths / 12);
    const months = [
      '一月 (Jan)', '二月 (Feb)', '三月 (Mar)', '四月 (Apr)', '五月 (May)', '六月 (Jun)',
      '七月 (Jul)', '八月 (Aug)', '九月 (Sep)', '十月 (Oct)', '十一月 (Nov)', '十二月 (Dec)'
    ];
    return `${currentYear}年 ${months[totalMonths % 12]}`;
  };

  // Scroll to bottom of logs on new log
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle Autoplay Ticks
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        handleNextTick();
      }, playSpeed);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playSpeed, currentState, params]);

  // Dynamic Historical Milestones (1990-2009)
  const getHistoricalMilestone = (month: number): string[] | null => {
    const year = 1990 + Math.floor((6 + month) / 12);
    
    switch (month) {
      case 6: // 1991 Early
        return [
          '【歷史里程碑：華沙條約組織解散】',
          '華沙公約締約國宣布軍事組織解體，蘇聯對東歐各衛星國的軍事控制正式終止。'
        ];
      case 18: // 1991 Late
        return [
          '【歷史里程碑：蘇聯正式解體】',
          '別洛韋日協議簽署，蘇聯在聖誕節前夕降下紅旗。俄羅斯連邦宣告獨立並繼承外債，葉爾欽上台推行徹底的休克療法。'
        ];
      case 30: // 1992 Late
        return [
          '【歷史里程碑：俄罗斯バウチャー券私有化啟動】',
          '俄羅斯向所有公民發放面額 10,000 盧布的私有化證券。然而在惡性通膨下，市民被迫以數瓶伏特加的超低價將證券賤賣給新興金融大鱷。'
        ];
      case 42: // 1993 Late
        return [
          '【歷史里程碑：莫斯科十月事件】',
          '葉爾欽動用坦克炮擊最高蘇維埃大樓。強勢總統制確立，私有化重組繞過議會監督，全面進入加速拋售階段。'
        ];
      case 78: // 1996
        return [
          '【歷史里程碑：股份抵押貸款交易 (Loans-for-Shares)】',
          '葉爾欽政府以國有石油、鋼鐵巨頭的控股權作為抵押，換取少數金融寡頭的美元競選貸款。俄羅斯寡頭（Oligarchs）正式瓜分國家核心重工業。'
        ];
      case 102: // 1998
        return [
          '【歷史里程碑：俄羅斯主權債務危機】',
          '盧布狂貶，亞洲金融風暴波及東歐。俄羅斯政府宣布債務違約並暫停支付盧布，大批中產階級積蓄一夜清零。'
        ];
      case 126: // 2000
        return [
          '【歷史里程碑：二十一世紀現代軍事管理起點】',
          '普丁入主克里姆林宮，シロヴィキ（強力集團）接管安全機構，宣誓重組並約束私有化大鱷，國家資本主義開始重構。'
        ];
      case 174: // 2004
        return [
          '【歷史里程碑：石油暴利與尤科斯案】',
          '隨著全球石油價格飆升，克里姆林宮強行逮捕首富霍多爾科夫斯基並拆分尤科斯石油。國家能源巨頭重新收回國有，大戰略重工業再次集權化。'
        ];
      case 222: // 2008
        return [
          '【歷史里程碑：次級房貸風暴與全球衰退】',
          '西方金融資本鏈條重創。在21世紀第一個十年末尾，全球資本收縮戰略防線，外匯儲備再次面臨激烈震盪。'
        ];
      default:
        return null;
    }
  };

  // Core Simulation Function: privatization_tick()
  const handleNextTick = () => {
    // End simulation if we reach 2009 (240 months)
    if (currentState.month >= 240) {
      setIsPlaying(false);
      setLogs(prevLogs => [...prevLogs, {
        id: `limit-reached-${Date.now()}`,
        month: currentState.month,
        type: 'system',
        message: '🚨 [系統唯讀] 模擬進程已到達 2009 年極限終點。',
        details: [
          '二十年（1990-2009）東歐轉型史詩級金融兵棋推演已結束。',
          `最終結算：國有資產剩餘 ${Math.round(currentState.stateBureaucracy.state_assets)} | 華爾街吞併權力比率: ${((currentState.globalCapital.acquired_equity / 10000) * 100).toFixed(1)}%`
        ]
      }]);
      return;
    }

    setCurrentState(prevState => {
      const nextMonth = prevState.month + 1;
      const logsList: string[] = [];
      let isUnrest = false;

      // Create copies of faction states
      const bureaucracy = { ...prevState.stateBureaucracy };
      const capital = { ...prevState.globalCapital };
      const working = { ...prevState.workingClass };

      // 1. Calculate Monthly Deficit (隨機財政赤字)
      const deficit = Math.floor(
        Math.random() * (params.deficitMax - params.deficitMin + 1) + params.deficitMin
      );
      bureaucracy.budget_deficit = deficit;
      logsList.push(`[財政失衡] 國庫發生 -${deficit.toLocaleString()} 盧布赤字，國家武裝預算拉響警報。`);

      // 2. Perform Privatization Tick (私有化拋售流程)
      if (bureaucracy.state_assets > 0) {
        // 出售 10% 的剩餘國有資產
        const soldAssets = bureaucracy.state_assets * params.privatizationRate;
        
        // 因通膨導致本幣急遽貶值：實際匯率 = 基礎匯率 * (1 + 盧布通膨率)
        const currentExchangeRate = params.rubleToUsdRate * (1.0 + bureaucracy.rubles_inflation);
        
        // 每單位資產基礎面值為 10 盧布，換算成美元市場估值 = (資產額 * 10) / 當前匯率
        const usdMarketValue = (soldAssets * 10.0) / currentExchangeRate;
        
        // 華爾街趁火打劫，以低於市值的「賤賣折扣」收購
        const salePriceUsd = usdMarketValue * params.assetDiscount;

        if (capital.usd_reserves >= salePriceUsd) {
          // A. 所有權與資金交割
          bureaucracy.state_assets -= soldAssets;
          bureaucracy.usd_reserves += salePriceUsd;
          
          capital.usd_reserves -= salePriceUsd;
          capital.acquired_equity += soldAssets;

          logsList.push(
            `【資本掠奪】官僚迫於財政壓力，將估值 $${Math.round(usdMarketValue).toLocaleString()} USD 的 ${Math.round(soldAssets).toLocaleString()} 單位資產以折價 $${Math.round(salePriceUsd).toLocaleString()} USD (50%折價) 讓渡給華爾街全球資本。`
          );

          // B. 官僚拋售美元外匯平抑本幣通膨
          const inflationDrop = salePriceUsd * params.inflationReductionPerUsd;
          bureaucracy.rubles_inflation = Math.max(bureaucracy.rubles_inflation - inflationDrop, 0.10); // 設有 10% 通膨下限
          
          logsList.push(
            `【物價調控】官僚向市場注水拋售美元，將通膨率從 ${(prevState.stateBureaucracy.rubles_inflation * 100).toFixed(0)}% 壓制至 ${(bureaucracy.rubles_inflation * 100).toFixed(0)}%。`
          );

          // C. 工人階級承受轉型衝擊
          working.unemployment_rate += params.unemploymentIncrease; // 失業率上升
          working.purchasing_power = Math.max(working.purchasing_power - params.purchasingPowerDrop, 0.10); // 工資購買力縮水
          
          logsList.push(
            `【階級衝擊】民生陣痛加劇：失業率調升 ${(params.unemploymentIncrease * 100).toFixed(0)}% (至 ${(working.unemployment_rate * 100).toFixed(1)}%)，生活資質購買力下降至 ${(working.purchasing_power * 100).toFixed(0)}%。`
          );
        } else {
          logsList.push('【信貸枯竭】全球資本美元儲備耗盡，無法吃下本期國有資產股權。');
        }
      } else {
        logsList.push('【國家徹底清算】國有資產已全數耗盡，國家實體工業完全落入西方財閥控制。');
      }

      // 3. Recalculate WorkingClass Rage (計算憤怒值)
      // 公式: 失業影響 + 通膨影響 + 購買力衰退影響
      const unemploymentImpact = working.unemployment_rate * 2.5;
      const inflationImpact = bureaucracy.rubles_inflation / 10.0;
      const purchasingPowerImpact = (1.0 - working.purchasing_power) * 0.50;
      
      const rawRage = unemploymentImpact + inflationImpact + purchasingPowerImpact;
      working.rage_meter = Math.min(Math.max(rawRage, 0.0), 1.0);

      // 4. Check for Social Unrest (社會暴動爆發，憤怒值 > 80%)
      let unrestLogs: string[] = [];
      if (working.rage_meter > 0.80) {
        isUnrest = true;
        
        // 罷工與暴動代價：沒收官僚 15% 剩餘資產與外匯
        const assetPenalty = bureaucracy.state_assets * 0.15;
        const usdPenalty = bureaucracy.usd_reserves * 0.15;

        bureaucracy.state_assets -= assetPenalty;
        bureaucracy.usd_reserves -= usdPenalty;

        // 政府迫於壓力，提供救濟與行政補貼 (失業率微幅下降 1%，購買力回升 5%)
        working.unemployment_rate = Math.max(working.unemployment_rate - 0.01, 0.02);
        working.purchasing_power = Math.min(working.purchasing_power + 0.05, 1.0);
        
        // 動盪釋放了部分政治怒火，憤怒值重置為 50%
        working.rage_meter = 0.50;

        unrestLogs = [
          `🚨 [RED WARNING] 憤怒度突破 80% 臨界紅線！`,
          `無產階級怒火引發全國性罷工，抗議群眾衝進政府大樓及私有化委員會！`,
          `罷工破壞導致官僚體系折損 -${Math.round(assetPenalty).toLocaleString()} 單位國有資產，流失 -$${Math.round(usdPenalty).toLocaleString()} 儲備。`,
          `官僚被迫凍結部分物價、發放救濟金以平息街頭抗議，失業率暫回落 1.0%。`
        ];
      }

      // 5. Append historical milestone flavor texts if applicable
      const milestone = getHistoricalMilestone(nextMonth);
      if (milestone) {
        logsList.push(`🌟 ${milestone[0]}：${milestone[1]}`);
      }

      // 6. Package state and history
      const finalState: FactionState = {
        stateBureaucracy: bureaucracy,
        globalCapital: capital,
        workingClass: working,
        month: nextMonth,
      };

      // Append logs to state list
      const logId = `tick-${nextMonth}-${Date.now()}`;
      const newLog: SimulationLog = {
        id: logId,
        month: nextMonth,
        type: isUnrest ? 'unrest' : 'privatization',
        message: isUnrest 
          ? `⚠️ [衝突警報] 第 ${nextMonth} 期，底層民怨失控，全國總武裝暴動！` 
          : `[儀表板監控] 第 ${nextMonth} 期：資產私有化流動正常。`,
        details: [...logsList, ...unrestLogs]
      };

      setLogs(prevLogs => [...prevLogs, newLog]);
      setHistory(prevHistory => [...prevHistory, finalState]);

      return finalState;
    });
  };

  const handleReset = () => {
    setIsPlaying(false);
    const resetState = initialFactionState(params);
    setCurrentState(resetState);
    setHistory([resetState]);
    setLogs([
      {
        id: `reset-${Date.now()}`,
        month: 0,
        type: 'reset',
        message: '中央控制台：地緣政治模擬重啟。時間軸歸零（1990年7月）。',
        details: [
          '地緣政治金融模組已重新初始化。',
          `初始設定：國有重工資產 $${params.initialStateAssets.toLocaleString()} 噸 | 初始物價通膨率: ${(params.initialInflation * 100).toFixed(0)}%`
        ]
      }
    ]);
  };

  // Preset scenarios
  const applyPreset = (presetName: 'balcerowicz' | 'shock' | 'gradual') => {
    setIsPlaying(false);
    let newParams = { ...defaultParameters };

    if (presetName === 'balcerowicz') {
      // Deep fast privatization
      newParams = {
        ...defaultParameters,
        privatizationRate: 0.15,
        assetDiscount: 0.40, // 40% value
        unemploymentIncrease: 0.03,
        purchasingPowerDrop: 0.10,
      };
    } else if (presetName === 'gradual') {
      // Gentle transition
      newParams = {
        ...defaultParameters,
        privatizationRate: 0.05,
        assetDiscount: 0.65,
        unemploymentIncrease: 0.01,
        purchasingPowerDrop: 0.04,
      };
    } else if (presetName === 'shock') {
      // Hyper inflation / Crisis
      newParams = {
        ...defaultParameters,
        initialInflation: 10.0, // 1000% hyper inflation
        privatizationRate: 0.20,
        assetDiscount: 0.30,
        purchasingPowerDrop: 0.12,
      };
    }

    setParams(newParams);
    const resetState = initialFactionState(newParams);
    setCurrentState(resetState);
    setHistory([resetState]);
    setLogs([
      {
        id: `preset-${presetName}-${Date.now()}`,
        month: 0,
        type: 'system',
        message: `[戰略劇本加載成功] — ${
          presetName === 'balcerowicz' 
            ? '巴爾采羅維奇計劃 (休克療法 Balcerowicz)' 
            : presetName === 'shock' 
            ? '東歐極端惡性通膨危機 (超高速賤賣)' 
            : '布達佩斯漸進妥協路徑 (安全優先)'
        }`,
        details: [
          `單月公股拋售比例: ${(newParams.privatizationRate * 100).toFixed(0)}%`,
          `外國主權基金收購折扣: ${(newParams.assetDiscount * 10).toFixed(0)} 折`,
          `就業市場萎縮係數: +${(newParams.unemploymentIncrease * 100).toFixed(1)}% / 月`,
          `生活必需品購買力衰退率: -${(newParams.purchasingPowerDrop * 100).toFixed(0)}%`,
        ]
      }
    ]);
  };

  const filteredLogs = logs.filter(log => {
    if (logFilter === 'all') return true;
    if (logFilter === 'privatization') return log.type === 'privatization';
    if (logFilter === 'unrest') return log.type === 'unrest';
    return true;
  });

  // Calculate simulated telemetry coordinates based on parameters
  const getSimulatedCoordinates = () => {
    const lat = (52.2297 + (currentState.month * 0.014)).toFixed(4);
    const lon = (21.0122 - (currentState.month * 0.021)).toFixed(4);
    return `${lat}° N, ${lon}° E`;
  };

  // Simulate Sector calculations
  const sectors = {
    alpha: {
      name: 'SECTOR-ALPHA (波德平原工業區)',
      stability: Math.max(100 - Math.round(currentState.workingClass.rage_meter * 90), 10),
      resources: Math.round(currentState.stateBureaucracy.state_assets * 0.5),
      risk: currentState.workingClass.rage_meter > 0.7 ? 'HIGH CRITICAL' : 'STABLE'
    },
    bravo: {
      name: 'SECTOR-BRAVO (頓巴斯重型採礦區)',
      stability: Math.max(100 - Math.round(currentState.workingClass.rage_meter * 110), 5),
      resources: Math.round(currentState.stateBureaucracy.state_assets * 0.3),
      risk: currentState.workingClass.unemployment_rate > 0.15 ? 'STRIKE ACTIVE' : 'NOMINAL'
    },
    charlie: {
      name: 'SECTOR-CHARLIE (黑海港口貨物轉運區)',
      stability: Math.max(100 - Math.round(currentState.stateBureaucracy.rubles_inflation * 12), 15),
      resources: Math.round(currentState.stateBureaucracy.state_assets * 0.2),
      risk: currentState.stateBureaucracy.rubles_inflation > 4 ? 'INFLATION BURST' : 'SECURE'
    }
  };

  return (
    <div className={`min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-mono select-none antialiased relative ${isCrtEnabled ? 'crt-overlay' : ''}`}>
      
      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 bg-zinc-950/20 pointer-events-none military-grid"></div>

      {/* EMERGENCY RED FLASH EFFECT WHEN SIREN ON OR RIOT ACTIVE */}
      {(isSirenActive || currentState.workingClass.rage_meter > 0.8) && (
        <div className="absolute inset-0 bg-red-950/15 pointer-events-none z-30 animate-pulse border-4 border-red-500/30"></div>
      )}

      {/* Main Command Header */}
      <header className="bg-zinc-900 border-b-4 border-zinc-850 py-3 px-6 shrink-0 flex flex-col xl:flex-row xl:items-center justify-between gap-4 z-10 relative shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
        
        {/* Left Side: Military Command Post Brand */}
        <div className="flex items-center gap-4">
          {/* Glowing Analog Radar Screen Badge */}
          <div className="relative w-12 h-12 bg-black rounded-full border-2 border-green-500/80 overflow-hidden shrink-0 flex items-center justify-center glow-border-green">
            <div className="absolute inset-0 bg-emerald-950/20"></div>
            {/* Radar crosshairs */}
            <div className="absolute top-0 bottom-0 left-[23px] w-[1px] bg-green-500/40"></div>
            <div className="absolute left-0 right-0 top-[23px] h-[1px] bg-green-500/40"></div>
            <div className="absolute w-8 h-8 rounded-full border border-green-500/20"></div>
            {/* Rotating beam */}
            <div 
              className="absolute w-24 h-24 bg-gradient-to-tr from-transparent via-transparent to-green-500/40 origin-center"
              style={{ transform: `rotate(${radarTargetAngle}deg)` }}
            ></div>
            {/* Simulated target dot */}
            <div className="absolute w-1.5 h-1.5 bg-green-400 rounded-full animate-ping top-3 right-3"></div>
            <div className="absolute w-1 h-1 bg-amber-400 rounded-full animate-pulse bottom-2 left-3"></div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping"></span>
              <h1 className="text-green-400 font-extrabold text-base tracking-widest uppercase glow-text-green">
                [ 21ST COLD-WAR GEOPOLITICAL MAINPOST ]
              </h1>
            </div>
            <p className="text-zinc-400 text-xs mt-0.5 font-bold flex items-center gap-1.5">
              <span>SECURITY LEVEL: ALPHA-II</span>
              <span className="text-zinc-600">|</span>
              <span>COMMUNICATION ACTIVE</span>
              <span className="text-zinc-600">|</span>
              <span className="text-amber-500 font-mono glow-text-amber">COORD: {getSimulatedCoordinates()}</span>
            </p>
          </div>
        </div>

        {/* Right Side: Timeline & Physical Controls */}
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Siren Controller Box */}
          <button 
            id="emergency-siren-toggle"
            onClick={() => setIsSirenActive(!isSirenActive)}
            className={`px-3 py-1.5 rounded border text-[10px] font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
              isSirenActive || currentState.workingClass.rage_meter > 0.8
                ? 'bg-red-950/70 border-red-500 text-red-400 animate-pulse glow-border-red'
                : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {isSirenActive || currentState.workingClass.rage_meter > 0.8 ? (
              <>
                <ShieldAlert className="w-4 h-4 text-red-500 animate-bounce" />
                SIREN ON
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                SIREN TEST
              </>
            )}
          </button>

          {/* CRT Monitor switch */}
          <button 
            id="crt-power-switch"
            onClick={() => setIsCrtEnabled(!isCrtEnabled)}
            className={`px-3 py-1.5 rounded border text-[10px] font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
              isCrtEnabled 
                ? 'bg-green-950/60 border-green-500 text-green-400' 
                : 'bg-zinc-950 border-zinc-800 text-zinc-500'
            }`}
            title="開關 CRT 螢幕模擬器"
          >
            <Power className="w-3.5 h-3.5" />
            CRT SCAN: {isCrtEnabled ? 'ACTIVE' : 'OFF'}
          </button>

          {/* Chronological calendar with glow effects */}
          <div className="bg-black border-2 border-zinc-850 rounded px-4 py-1 font-mono text-center min-w-[200px] shadow-inner">
            <div className="text-[9px] text-zinc-500 tracking-wider uppercase flex items-center justify-center gap-1">
              <Clock className="w-3 h-3 text-sky-400" />
              TIMELINE DURATION (1990 - 2009)
            </div>
            <div className="text-sm font-bold text-sky-400 mt-0.5 tracking-widest glow-text-green">
              {getFormattedDate(currentState.month)}
            </div>
          </div>

          {/* Unrest monitor light */}
          <div className={`border-2 rounded px-3 py-1 flex items-center gap-2 min-w-[130px] justify-center ${
            currentState.workingClass.rage_meter > 0.80 
              ? 'bg-red-950/40 border-red-600 text-red-400 animate-pulse' 
              : 'bg-zinc-950 border-zinc-850 text-zinc-400'
          }`}>
            <span className={`w-2.5 h-2.5 rounded-full ${
              currentState.workingClass.rage_meter > 0.80 ? 'bg-red-500 animate-ping' : 'bg-green-600'
            }`}></span>
            <span className="text-xs font-bold tracking-widest">
              {currentState.workingClass.rage_meter > 0.80 ? '🚨 CRITICAL' : '● NOMINAL'}
            </span>
          </div>
        </div>
      </header>

      {/* Main Grid Body */}
      <main className="flex-grow p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden z-10 relative">
        
        {/* Left column (8 cols): Hardware module indicators, HUD cards, Plotter */}
        <div className="lg:col-span-8 flex flex-col gap-6 overflow-y-auto pr-1">
          
          {/* Command Control Panel */}
          <section className="bg-zinc-950 border-2 border-zinc-850 rounded-md p-4 flex flex-col md:flex-row justify-between items-center gap-5 relative">
            {/* Corner brackets */}
            <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-zinc-700"></div>
            <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-zinc-700"></div>
            <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-zinc-700"></div>
            <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-zinc-700"></div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-green-500 font-bold uppercase flex items-center gap-2 glow-text-green">
                <Radio className="w-4 h-4 animate-pulse text-green-500" />
                CENTRAL INTERFACE // SYSTEM TICK: #{currentState.month}
              </span>
              <p className="text-[11px] text-zinc-400 leading-relaxed max-w-xl">
                這是一場極其殘酷的權力天平博弈。每前進一個月，計畫經濟官僚被迫出賣核心工業資產（私有化比例）以換取美元平抑盧布赤字，但會引發工人大失業、怒氣積攢。
              </p>
            </div>

            {/* Controls block */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Presets inside steel frame */}
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-zinc-500 uppercase tracking-widest text-center font-bold">戰術劇本設定</span>
                <div className="flex bg-zinc-900 border border-zinc-800 rounded p-0.5">
                  <button 
                    id="scenario-shock"
                    onClick={() => applyPreset('balcerowicz')}
                    className="px-2 py-1 text-[10px] font-bold rounded hover:text-white text-zinc-400 cursor-pointer"
                  >
                    衝擊療法
                  </button>
                  <button 
                    id="scenario-gradual"
                    onClick={() => applyPreset('gradual')}
                    className="px-2 py-1 text-[10px] font-bold rounded hover:text-white text-zinc-400 cursor-pointer"
                  >
                    漸進妥協
                  </button>
                  <button 
                    id="scenario-crisis"
                    onClick={() => applyPreset('shock')}
                    className="px-2 py-1 text-[10px] font-bold rounded hover:text-white text-zinc-400 cursor-pointer"
                  >
                    通膨危機
                  </button>
                </div>
              </div>

              {/* Console Reset */}
              <button
                id="reset-mainframe-btn"
                onClick={handleReset}
                className="p-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white rounded transition-all cursor-pointer"
                title="重置系統核心數據"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              {/* Step manual tick */}
              <button
                id="manual-step-tick-btn"
                disabled={isPlaying}
                onClick={handleNextTick}
                className="px-3.5 py-2 bg-green-950/80 hover:bg-green-900/90 text-green-400 rounded font-bold text-xs flex items-center gap-1.5 border border-green-800/80 disabled:opacity-30 transition-all cursor-pointer glow-border-green"
              >
                TICK (月結算) <ChevronRight className="w-4 h-4" />
              </button>

              {/* Autoplay toggle */}
              <button
                id="simulation-toggle-play"
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-4 py-2 rounded text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                  isPlaying 
                    ? 'bg-amber-950/80 hover:bg-amber-900 text-amber-400 border-amber-700 glow-border-amber' 
                    : 'bg-green-950/80 hover:bg-green-900 text-green-400 border-green-700 glow-border-green'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-amber-400" /> PAUSE (暫停)
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-green-400" /> AUTO (自動)
                  </>
                )}
              </button>

              {/* Speeds */}
              {isPlaying && (
                <div className="flex bg-zinc-900 border border-zinc-800 rounded p-0.5 text-[9px]">
                  <button 
                    id="rate-slow"
                    onClick={() => setPlaySpeed(2500)}
                    className={`px-1.5 py-0.5 rounded ${playSpeed === 2500 ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
                  >
                    0.4x
                  </button>
                  <button 
                    id="rate-normal"
                    onClick={() => setPlaySpeed(1500)}
                    className={`px-1.5 py-0.5 rounded ${playSpeed === 1500 ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
                  >
                    1.0x
                  </button>
                  <button 
                    id="rate-fast"
                    onClick={() => setPlaySpeed(800)}
                    className={`px-1.5 py-0.5 rounded ${playSpeed === 800 ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
                  >
                    2.0x
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Faction Hardware Modules Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <FactionCard type="bureaucracy" data={currentState.stateBureaucracy} />
            <FactionCard type="capital" data={currentState.globalCapital} />
            <FactionCard type="working" data={currentState.workingClass} />
          </section>

          {/* Oscilloscope Panel / Simulation Code */}
          <section className="flex flex-col flex-grow bg-zinc-950 border-2 border-zinc-850 rounded-md overflow-hidden min-h-[380px] shadow-lg">
            <div className="bg-zinc-900 border-b border-zinc-850 px-4 py-2.5 flex items-center justify-between">
              
              {/* Tab navigation */}
              <div className="flex gap-2">
                <button
                  id="tab-select-chart"
                  onClick={() => setActiveTab('chart')}
                  className={`px-4 py-1.5 text-xs font-bold uppercase border-b-2 transition-all cursor-pointer ${
                    activeTab === 'chart'
                      ? 'border-green-500 text-green-400'
                      : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-green-500" />
                    [ 頻道一: 示波器圖表 ]
                  </div>
                </button>
                <button
                  id="tab-select-code"
                  onClick={() => setActiveTab('code')}
                  className={`px-4 py-1.5 text-xs font-bold uppercase border-b-2 transition-all cursor-pointer ${
                    activeTab === 'code'
                      ? 'border-green-500 text-green-400'
                      : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-green-500" />
                    [ 頻道二: 模擬引擎代碼 ]
                  </div>
                </button>
              </div>

              <div className="text-[10px] text-zinc-500 font-mono flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-green-600" />
                INTELLIGENT TELEMETRY CHANNELS
              </div>
            </div>

            <div className="p-4 flex-grow">
              <AnimatePresence mode="wait">
                {activeTab === 'chart' ? (
                  <motion.div
                    key="chart"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <HistoryChart history={history} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="code"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <CodeViewer />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

        </div>

        {/* Right column (4 cols): Tactical Radar Sector, Sliders & Logs */}
        <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto pr-1">
          
          {/* Tactical Sector Monitor (New feature requested for extreme HOI4 feel) */}
          <section className="bg-zinc-950 border-2 border-zinc-850 rounded-md p-4 relative overflow-hidden flex flex-col gap-3 crt-screen">
            <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-zinc-700"></div>
            <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-zinc-700"></div>
            <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-zinc-700"></div>
            <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-zinc-700"></div>

            <h3 className="text-zinc-200 font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 border-b border-zinc-900 pb-2">
              <Compass className="w-4 h-4 text-green-500 animate-spin-slow" />
              TACTICAL REGIONAL STABILITY (戰術區域穩定度)
            </h3>

            {/* Sector Selector Tabs */}
            <div className="grid grid-cols-3 bg-zinc-900 border border-zinc-800 rounded p-0.5 text-[9px]">
              <button
                id="btn-sector-alpha"
                onClick={() => setSelectedSector('alpha')}
                className={`py-1 rounded font-bold cursor-pointer uppercase ${selectedSector === 'alpha' ? 'bg-zinc-800 text-green-400' : 'text-zinc-500'}`}
              >
                ALPHA 區
              </button>
              <button
                id="btn-sector-bravo"
                onClick={() => setSelectedSector('bravo')}
                className={`py-1 rounded font-bold cursor-pointer uppercase ${selectedSector === 'bravo' ? 'bg-zinc-800 text-green-400' : 'text-zinc-500'}`}
              >
                BRAVO 區
              </button>
              <button
                id="btn-sector-charlie"
                onClick={() => setSelectedSector('charlie')}
                className={`py-1 rounded font-bold cursor-pointer uppercase ${selectedSector === 'charlie' ? 'bg-zinc-800 text-green-400' : 'text-zinc-500'}`}
              >
                CHARLIE 區
              </button>
            </div>

            {/* Display selected sector stability details */}
            <div className="bg-black/60 border border-zinc-900 p-3 rounded font-mono text-xs space-y-2">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-zinc-500">當前分區 (Zone)</span>
                <span className="text-green-400 font-bold">{sectors[selectedSector].name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500">公有重工業資源</span>
                <span className="text-zinc-300 font-bold">{sectors[selectedSector].resources.toLocaleString()} TONS</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500">安全威脅級別</span>
                <span className={`font-bold ${sectors[selectedSector].risk !== 'STABLE' && sectors[selectedSector].risk !== 'SECURE' ? 'text-red-500 animate-pulse' : 'text-green-500'}`}>
                  {sectors[selectedSector].risk}
                </span>
              </div>

              {/* Bar */}
              <div className="pt-1.5">
                <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
                  <span>地方控制穩定度 (Stability)</span>
                  <span className="font-bold text-green-400">{sectors[selectedSector].stability}%</span>
                </div>
                <div className="h-2 bg-zinc-950 rounded border border-zinc-800 p-0.5 overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${
                      sectors[selectedSector].stability > 60 
                        ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' 
                        : sectors[selectedSector].stability > 30 
                        ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b]' 
                        : 'bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]'
                    }`}
                    style={{ width: `${sectors[selectedSector].stability}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </section>

          {/* Sandbox Config Panel */}
          <section className="bg-zinc-950 border-2 border-zinc-850 rounded-md overflow-hidden flex flex-col shadow-lg">
            <div className="bg-zinc-900 border-b border-zinc-850 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-zinc-200 font-bold text-xs uppercase tracking-wider">
                <Sliders className="w-4 h-4 text-green-500" />
                SANDBOX HYDRAULIC CONTROL (沙盒參數調整閥)
              </div>
              <button
                id="toggle-hardware-params"
                onClick={() => setIsParamsOpen(!isParamsOpen)}
                className="text-green-500 hover:text-green-400 transition-all cursor-pointer p-1 bg-black border border-zinc-800 rounded text-[10px] font-bold flex items-center gap-1"
              >
                <Settings className="w-3 h-3" />
                {isParamsOpen ? '折疊' : '展開'}
              </button>
            </div>

            <div className={`p-4 space-y-4 ${isParamsOpen ? 'block' : 'hidden'}`}>
              <p className="text-zinc-500 text-[11px] leading-relaxed">
                旋動以下液壓閥會微調系統阻尼。調整後需點擊左側控制台 <strong className="text-green-400">「重置」</strong> 才能加載新的初始世界線。
              </p>

              <div className="space-y-4 font-mono text-[11px]">
                {/* Param: Privatization Rate */}
                <div className="bg-zinc-900/40 p-2 rounded border border-zinc-900">
                  <div className="flex justify-between text-zinc-400 mb-1">
                    <span>單月國有資產私有化拋售比例:</span>
                    <span className="text-green-400 font-bold">{(params.privatizationRate * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    id="slider-privatization-rate"
                    type="range"
                    min="0.02"
                    max="0.25"
                    step="0.01"
                    value={params.privatizationRate}
                    onChange={(e) => setParams(prev => ({ ...prev, privatizationRate: parseFloat(e.target.value) }))}
                    className="w-full accent-green-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-zinc-600 mt-1">
                    <span>謹慎進程 (2%)</span>
                    <span>休克重組 (25%)</span>
                  </div>
                </div>

                {/* Param: Asset Discount */}
                <div className="bg-zinc-900/40 p-2 rounded border border-zinc-900">
                  <div className="flex justify-between text-zinc-400 mb-1">
                    <span>華爾街賤賣收購折價:</span>
                    <span className="text-amber-500 font-bold">{(params.assetDiscount * 10).toFixed(0)} 折 (半價)</span>
                  </div>
                  <input
                    id="slider-asset-discount"
                    type="range"
                    min="0.20"
                    max="0.90"
                    step="0.05"
                    value={params.assetDiscount}
                    onChange={(e) => setParams(prev => ({ ...prev, assetDiscount: parseFloat(e.target.value) }))}
                    className="w-full accent-amber-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Param: Initial Rubles Inflation */}
                <div className="bg-zinc-900/40 p-2 rounded border border-zinc-900">
                  <div className="flex justify-between text-zinc-400 mb-1">
                    <span>初始本幣惡性通膨率:</span>
                    <span className="text-red-500 font-bold">{(params.initialInflation * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    id="slider-initial-inflation"
                    type="range"
                    min="1.0"
                    max="10.0"
                    step="0.5"
                    value={params.initialInflation}
                    onChange={(e) => setParams(prev => ({ ...prev, initialInflation: parseFloat(e.target.value) }))}
                    className="w-full accent-red-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Param: Unemployment increase per tick */}
                <div className="bg-zinc-900/40 p-2 rounded border border-zinc-900">
                  <div className="flex justify-between text-zinc-400 mb-1">
                    <span>重組引發失業攀升率 / 次:</span>
                    <span className="text-purple-400 font-bold">+{(params.unemploymentIncrease * 100).toFixed(1)}%</span>
                  </div>
                  <input
                    id="slider-unemployment-increase"
                    type="range"
                    min="0.005"
                    max="0.05"
                    step="0.005"
                    value={params.unemploymentIncrease}
                    onChange={(e) => setParams(prev => ({ ...prev, unemploymentIncrease: parseFloat(e.target.value) }))}
                    className="w-full accent-purple-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Param: Purchasing power drop per tick */}
                <div className="bg-zinc-900/40 p-2 rounded border border-zinc-900">
                  <div className="flex justify-between text-zinc-400 mb-1">
                    <span>工資實質購買力減幅 / 次:</span>
                    <span className="text-cyan-400 font-bold">-{(params.purchasingPowerDrop * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    id="slider-purchasing-power-drop"
                    type="range"
                    min="0.02"
                    max="0.15"
                    step="0.01"
                    value={params.purchasingPowerDrop}
                    onChange={(e) => setParams(prev => ({ ...prev, purchasingPowerDrop: parseFloat(e.target.value) }))}
                    className="w-full accent-cyan-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Reset params to default */}
              <button
                id="reset-sandbox-params-btn"
                onClick={() => {
                  setParams(defaultParameters);
                  setIsPlaying(false);
                }}
                className="w-full py-2 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-white rounded text-[10px] font-bold border border-zinc-800 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                還原儀表板預設參數
              </button>
            </div>
          </section>

          {/* Chronological Console Logs */}
          <section className="flex-grow flex flex-col bg-zinc-950 border-2 border-zinc-850 rounded-md overflow-hidden shadow-lg h-[460px]">
            
            {/* Header / Filter bar */}
            <div className="bg-zinc-900 border-b border-zinc-850 p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-zinc-200 font-bold text-xs uppercase tracking-wider">
                  <Terminal className="w-4 h-4 text-green-500 animate-pulse" />
                  MILITARY LOGS (地緣政治事件報告)
                </span>
                
                {/* Clear logs */}
                <button
                  id="btn-clear-terminal-logs"
                  onClick={() => setLogs([])}
                  className="text-zinc-600 hover:text-zinc-400 font-mono text-[9px] cursor-pointer"
                >
                  [清除緩衝 (CLEAR)]
                </button>
              </div>

              {/* Filtering tabs */}
              <div className="grid grid-cols-3 bg-black border border-zinc-850 rounded p-0.5 text-[9px] font-mono">
                <button
                  id="log-filter-all"
                  onClick={() => setLogFilter('all')}
                  className={`py-1 rounded cursor-pointer font-bold ${logFilter === 'all' ? 'bg-zinc-900 text-green-400' : 'text-zinc-500'}`}
                >
                  全部 ({logs.length})
                </button>
                <button
                  id="log-filter-privatization"
                  onClick={() => setLogFilter('privatization')}
                  className={`py-1 rounded cursor-pointer font-bold ${logFilter === 'privatization' ? 'bg-zinc-900 text-sky-400' : 'text-zinc-500'}`}
                >
                  私有化交易
                </button>
                <button
                  id="log-filter-unrest"
                  onClick={() => setLogFilter('unrest')}
                  className={`py-1 rounded cursor-pointer font-bold ${logFilter === 'unrest' ? 'bg-zinc-900 text-red-400' : 'text-zinc-500'}`}
                >
                  革命衝突
                </button>
              </div>
            </div>

            {/* Log Feed viewport */}
            <div className="p-3.5 flex-grow overflow-y-auto font-mono text-xs space-y-3 bg-black/40 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-950">
              {filteredLogs.length === 0 ? (
                <div className="text-zinc-700 text-center py-12 text-[10px] uppercase">[ NO TELEMETRY STREAMS ]</div>
              ) : (
                filteredLogs.map(log => {
                  const isUnrest = log.type === 'unrest';
                  const isReset = log.type === 'reset';
                  
                  return (
                    <div 
                      key={log.id} 
                      className={`p-3 rounded border transition-all ${
                        isUnrest 
                          ? 'bg-red-950/20 border-red-900/50 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.1)]' 
                          : isReset 
                          ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400' 
                          : 'bg-zinc-900/20 border-zinc-900 text-zinc-300'
                      }`}
                    >
                      {/* Log Summary title */}
                      <div className="flex items-center justify-between gap-2 border-b border-zinc-850 pb-1.5 mb-1.5">
                        <span className="font-bold flex items-center gap-1">
                          {isUnrest && <AlertTriangle className="w-3.5 h-3.5 text-red-500 animate-bounce" />}
                          {log.message}
                        </span>
                        <span className="text-[9px] text-zinc-500 whitespace-nowrap bg-zinc-900 px-1.5 py-0.2 border border-zinc-800">
                          {getFormattedDate(log.month)}
                        </span>
                      </div>

                      {/* Log bulleted details */}
                      <ul className="space-y-1.5 text-[10px] leading-relaxed text-zinc-400 pl-1">
                        {log.details.map((d, index) => (
                          <li key={index} className="flex items-start gap-1">
                            <span className="text-green-600 shrink-0 select-none font-black">&gt;&gt;</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })
              )}
              <div ref={logEndRef} />
            </div>
          </section>

        </div>
      </main>

      {/* Footer credits */}
      <footer className="bg-zinc-950 border-t-2 border-zinc-900 py-3.5 px-6 text-center text-zinc-600 text-[10px] font-mono shrink-0 tracking-widest relative z-10">
        [ COMMAND PROTOCOLS: 21ST-CENTURY-TRANSITION-ENGINE ] • SECURED GEOPOLITICAL SIMULATION MATRIX • VERSION: 2.1.0-CRT
      </footer>
    </div>
  );
}
