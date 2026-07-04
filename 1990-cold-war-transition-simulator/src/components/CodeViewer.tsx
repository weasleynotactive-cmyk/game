import React, { useState } from 'react';
import { FileCode, Check, Copy, Terminal, Server, Sliders } from 'lucide-react';

export default function CodeViewer() {
  const [activeTab, setActiveTab] = useState<'gdscript' | 'python' | 'typescript'>('gdscript');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeTemplates = {
    gdscript: `# ==============================================================================
#  1990 東歐冷戰劇變：大戰略與政治經濟金融模擬原型 (Godot GDScript 4.x 版)
#  分類：跨國三大派系 (GlobalCapital, StateBureaucracy, WorkingClass)
# ==============================================================================
extends Node
class_name ColdWarFinancialSimulator

# --- 1. 派系屬性宣告 ---
# A. 計畫經濟官僚建制派 (StateBureaucracy)
var state_assets: float = 10000.0        # 國有工業/實體資產
var rubles_inflation: float = 5.0        # 盧布本幣通膨率 (初始 500%)
var bureaucracy_usd: float = 0.0         # 官僚結算美元儲備

# B. 全球資本/華爾街集團 (GlobalCapital)
var global_usd_reserves: float = 50000.0 # 華爾街儲備美元 (彈藥充沛)
var acquired_equity: float = 0.0         # 累計從東歐收購的股權/資產

# C. 工人階級 (WorkingClass)
var unemployment_rate: float = 0.05      # 工人失業率 (初始 5%)
var rage_meter: float = 0.20             # 階級憤怒值 (0.0 ~ 1.0)
var purchasing_power: float = 1.00       # 工資實質購買力 (1.0 = 100%)

# --- 2. 模擬常數設定 ---
var month_count: int = 0
const RUBLE_TO_USD_BASE: float = 100.0   # 基礎匯率 (1 USD 兌換多少盧布)
const ASSET_DISCOUNT: float = 0.50       # 獵掠性賤賣折價 (對折半價收購)
const PRIVATIZATION_RATE: float = 0.10   # 每次被迫重組出售的資產比例 (10%)

# --- 3. 核心函數：計算工人憤怒值 ---
func calculate_rage() -> float:
	# 憤怒值公式：失業率與本幣通膨成正比，購買力衰退成正比
	var unemployment_impact = unemployment_rate * 2.5
	var inflation_impact = rubles_inflation / 10.0
	var purchasing_power_impact = (1.0 - purchasing_power) * 0.50
	
	var raw_rage = unemployment_impact + inflation_impact + purchasing_power_impact
	return clamp(raw_rage, 0.0, 1.0)

# --- 4. 核心金融迭代：每月流動模擬 (Privatization Tick) ---
func privatization_tick() -> Dictionary:
	month_count += 1
	var logs: Array[String] = []
	var is_social_unrest: bool = false
	
	# 隨機產生一個每月財政赤字 (模擬失去蘇聯補貼與經互會解體後的蘇式財政崩潰)
	var random_deficit: float = randf_range(1000.0, 3000.0)
	logs.append("[第 %d 個月] 官僚建制派發生 %.1f 盧布赤字，體系面臨崩潰壓力。" % [month_count, random_deficit])
	
	# 只要還有國有資產，官僚在赤字或高通膨壓力下，就必須「割肉」引進西方美元
	if state_assets > 0.0:
		# 決定出售當前國有資產的 10%
		var sold_assets: float = state_assets * PRIVATIZATION_RATE
		
		# 計算此時受高通膨扭曲的實際兌換匯率 (通膨越高，盧布越貶)
		var current_exchange_rate = RUBLE_TO_USD_BASE * (1.0 + rubles_inflation)
		
		# 計算這批國有資產的面額折合美元市場價值 (假設每單位資產面值為 10 盧布)
		var usd_market_value = (sold_assets * 10.0) / current_exchange_rate
		
		# 華爾街趁火打劫，以高折扣(對折 50%) 賤賣價格收購
		var fire_sale_price_usd = usd_market_value * ASSET_DISCOUNT
		
		# 檢測華爾街是否有足夠美元支付
		if global_usd_reserves >= fire_sale_price_usd:
			# 執行金融所有權交易
			state_assets -= sold_assets
			bureaucracy_usd += fire_sale_price_usd
			global_usd_reserves -= fire_sale_price_usd
			acquired_equity += sold_assets
			
			logs.append("【私有化完成】官僚被迫以 %.2f 美元 (5折市場價) 賤賣 %.1f 單位資產給華爾街。" % [fire_sale_price_usd, sold_assets])
			
			# 官僚取得美元後，立刻投入外匯市場回購盧布或進口物資，以此平抑惡性通膨
			var inflation_drop = (fire_sale_price_usd / 100.0) * 0.50
			rubles_inflation = max(rubles_inflation - inflation_drop, 0.10) # 設有最低通膨底限 10%
			logs.append("官僚拋售美元平抑盧布物價，本幣通膨率回降至 %.1f%%。" % [rubles_inflation * 100.0])
			
			# 社會代價：私有化導致裁員與工資貶值
			unemployment_rate += 0.02 # 失業率上升 2%
			purchasing_power = max(purchasing_power - 0.08, 0.10) # 購買力下降 8% (設有保底)
			logs.append("社會衝擊：工人失業率攀升至 %.1f%%，工資購買力衰退至 %.1f%%。" % [unemployment_rate * 100.0, purchasing_power * 100.0])
		else:
			logs.append("【交易流產】華爾街美元儲備餘額不足，無法吃下本月國有股權。")
	else:
		logs.append("【國家清算】國有資產已全數私有化洗劫一空！官僚已無資產可售。")
	
	# 重新計算工人階級憤怒值
	rage_meter = calculate_rage()
	
	# 社會動盪檢測：憤怒值超過 80% (0.80)
	if rage_meter > 0.80:
		is_social_unrest = true
		logs.append("🚨 [紅色警戒] 工人階級憤怒爆表 (%.1f%% > 80%%)！全國爆發總罷工與搶劫官辦工廠！" % [rage_meter * 100.0])
		
		# 工人罷工與佔領工廠，直接沒收或毀損官僚的部分資產與外匯儲備
		var asset_penalty = state_assets * 0.15
		var usd_penalty = bureaucracy_usd * 0.15
		
		state_assets -= asset_penalty
		bureaucracy_usd -= usd_penalty
		logs.append("⚠️ 罷工代價：官僚損失 %.1f 單位資產及 %.2f 美元外匯儲備。" % [asset_penalty, usd_penalty])
		
		# 政府迫於暴動壓力釋放救濟、凍結物價，失業率暫時下降 1%，工資購買力微幅補貼回升 5%
		unemployment_rate = max(unemployment_rate - 0.01, 0.02)
		purchasing_power = min(purchasing_power + 0.05, 1.0)
		
		# 動盪宣洩後，憤怒值重置到臨界點以下 (50%)
		rage_meter = 0.50
	
	# 回傳當月模擬結果
	return {
		"month": month_count,
		"is_unrest": is_social_unrest,
		"logs": logs,
		"state_bureaucracy": {
			"state_assets": state_assets,
			"rubles_inflation": rubles_inflation,
			"usd_reserves": bureaucracy_usd
		},
		"global_capital": {
			"usd_reserves": global_usd_reserves,
			"acquired_equity": acquired_equity
		},
		"working_class": {
			"unemployment_rate": unemployment_rate,
			"rage_meter": rage_meter,
			"purchasing_power": purchasing_power
		}
	}
`,
    python: `# ==============================================================================
#  1990 東歐冷戰劇變：大戰略與政治經濟金融模擬原型 (Python 3 版)
#  分類：跨國三大派系 (GlobalCapital, StateBureaucracy, WorkingClass)
# ==============================================================================
import random

class ColdWarFinancialSimulator:
    def __init__(self):
        # --- 1. 派系屬性初始化 ---
        # A. 計畫經濟官僚建制派 (StateBureaucracy)
        self.state_assets = 10000.0        # 國有工業/實體資產
        self.rubles_inflation = 5.0        # 盧布本幣通膨率 (初始 500%)
        self.bureaucracy_usd = 0.0         # 官僚結算美元儲備
        
        # B. 全球資本/華爾街集團 (GlobalCapital)
        self.global_usd_reserves = 50000.0 # 華爾街儲備美元 (彈藥充沛)
        self.acquired_equity = 0.0         # 累計從東歐收購的股權/資產
        
        # C. 工人階級 (WorkingClass)
        self.unemployment_rate = 0.05      # 工人失業率 (初始 5%)
        self.rage_meter = 0.20             # 階級憤怒值 (0.0 ~ 1.0)
        self.purchasing_power = 1.00       # 工資實質購買力 (1.0 = 100%)
        
        # --- 2. 模擬常數設定 ---
        self.month_count = 0
        self.RUBLE_TO_USD_BASE = 100.0     # 基礎匯率 (1 USD 兌換多少盧布)
        self.ASSET_DISCOUNT = 0.50         # 賤賣折價 (對折半價收購)
        self.PRIVATIZATION_RATE = 0.10     # 每次被迫出售的資產比例 (10%)

    def calculate_rage(self) -> float:
        """依據失業、通膨與工資購買力衰退計算工人憤怒值"""
        unemployment_impact = self.unemployment_rate * 2.5
        inflation_impact = self.rubles_inflation / 10.0
        purchasing_power_impact = (1.0 - self.purchasing_power) * 0.50
        
        raw_rage = unemployment_impact + inflation_impact + purchasing_power_impact
        return min(max(raw_rage, 0.0), 1.0)

    def privatization_tick(self) -> dict:
        """模擬單月政治經濟流動 (Privatization Monthly Tick)"""
        self.month_count += 1
        logs = []
        is_social_unrest = False
        
        # 隨機產生一個每月財政赤字
        random_deficit = random.uniform(1000.0, 3000.0)
        logs.append(f"[第 {self.month_count} 個月] 官僚建制派發生 {random_deficit:.1f} 盧布赤字，財政瀕臨破產。")
        
        # 只要還有國有資產，官僚為了償還外債與穩定盧布，必須「休克療法」引進西方外匯
        if self.state_assets > 0.0:
            sold_assets = self.state_assets * self.PRIVATIZATION_RATE
            current_exchange_rate = self.RUBLE_TO_USD_BASE * (1.0 + self.rubles_inflation)
            usd_market_value = (sold_assets * 10.0) / current_exchange_rate
            fire_sale_price_usd = usd_market_value * self.ASSET_DISCOUNT
            
            if self.global_usd_reserves >= fire_sale_price_usd:
                self.state_assets -= sold_assets
                self.bureaucracy_usd += fire_sale_price_usd
                self.global_usd_reserves -= fire_sale_price_usd
                self.acquired_equity += sold_assets
                
                logs.append(f"【私有化完成】官僚被迫以 {fire_sale_price_usd:.2f} 美元賤賣 {sold_assets:.1f} 單位資產給華爾街。")
                
                inflation_drop = (fire_sale_price_usd / 100.0) * 0.50
                self.rubles_inflation = max(self.rubles_inflation - inflation_drop, 0.10)
                logs.append(f"官僚注入外匯平抑盧布物價，通膨率回降至 {self.rubles_inflation * 100.0:.1f}%.")
                
                self.unemployment_rate += 0.02
                self.purchasing_power = max(self.purchasing_power - 0.08, 0.10)
                logs.append(f"社會衝擊：工人失業率升至 {self.unemployment_rate * 100.0:.1f}%，工資購買力縮水至 {self.purchasing_power * 100.0:.1f}%.")
            else:
                logs.append("【交易流產】華爾街美元儲備餘額不足，無法吃下本月國有股權。")
        else:
            logs.append("【國家清算】國有資產已全數私有化洗劫一空！官僚已無資產可售。")
            
        self.rage_meter = self.calculate_rage()
        
        if self.rage_meter > 0.80:
            is_social_unrest = True
            logs.append(f"🚨 [紅色警戒] 工人階級憤怒值爆表 ({self.rage_meter * 100.0:.1f}% > 80%)！全國爆發總罷工與工廠暴動！")
            
            asset_penalty = self.state_assets * 0.15
            usd_penalty = self.bureaucracy_usd * 0.15
            
            self.state_assets -= asset_penalty
            self.bureaucracy_usd -= usd_penalty
            logs.append(f"⚠️ 暴動代價：官僚損失 {asset_penalty:.1f} 單位國有資產及 {usd_penalty:.2f} 美元儲備。")
            
            self.unemployment_rate = max(self.unemployment_rate - 0.01, 0.02)
            self.purchasing_power = min(self.purchasing_power + 0.05, 1.0)
            self.rage_meter = 0.50
            
        return {
            "month": self.month_count,
            "is_unrest": is_social_unrest,
            "logs": logs,
            "state_bureaucracy": {
                "state_assets": self.state_assets,
                "rubles_inflation": self.rubles_inflation,
                "usd_reserves": self.bureaucracy_usd
            },
            "global_capital": {
                "usd_reserves": self.global_usd_reserves,
                "acquired_equity": self.acquired_equity
            },
            "working_class": {
                "unemployment_rate": self.unemployment_rate,
                "rage_meter": self.rage_meter,
                "purchasing_power": self.purchasing_power
            }
        }
`,
    typescript: `// ==============================================================================
//  1990 東歐冷戰劇變：大戰略與政治經濟金融模擬原型 (TypeScript / ES6 模組)
//  分類：跨國三大派系 (GlobalCapital, StateBureaucracy, WorkingClass)
// ==============================================================================

export interface SimState {
  state_assets: number;
  rubles_inflation: number;
  bureaucracy_usd: number;
  global_usd_reserves: number;
  acquired_equity: number;
  unemployment_rate: number;
  rage_meter: number;
  purchasing_power: number;
  month: number;
}

export class ColdWarFinancialSimulator {
  public state_assets = 10000.0;
  public rubles_inflation = 5.0; // 500%
  public bureaucracy_usd = 0.0;
  
  public global_usd_reserves = 50000.0;
  public acquired_equity = 0.0;
  
  public unemployment_rate = 0.05;
  public rage_meter = 0.20;
  public purchasing_power = 1.00;
  
  public month = 0;
  
  private readonly RUBLE_TO_USD_BASE = 100.0;
  private readonly ASSET_DISCOUNT = 0.50;
  private readonly PRIVATIZATION_RATE = 0.10;

  constructor() {}

  public calculateRage(): number {
    const unemploymentImpact = this.unemployment_rate * 2.5;
    const inflationImpact = this.rubles_inflation / 10.0;
    const purchasingPowerImpact = (1.0 - this.purchasing_power) * 0.50;
    
    const rawRage = unemploymentImpact + inflationImpact + purchasingPowerImpact;
    return Math.min(Math.max(rawRage, 0.0), 1.0);
  }

  public privatizationTick(): {
    month: number;
    isUnrest: boolean;
    logs: string[];
    state: SimState;
  } {
    this.month += 1;
    const logs: string[] = [];
    let isUnrest = false;

    const randomDeficit = Math.random() * (3000.0 - 1000.0) + 1000.0;
    logs.push(\`[第 \${this.month} 個月] 官僚建制派發生 \${randomDeficit.toFixed(1)} 盧布赤字。\`);

    if (this.state_assets > 0) {
      const soldAssets = this.state_assets * this.PRIVATIZATION_RATE;
      const currentExchangeRate = this.RUBLE_TO_USD_BASE * (1.0 + this.rubles_inflation);
      const usdMarketValue = (soldAssets * 10.0) / currentExchangeRate;
      const fireSalePriceUsd = usdMarketValue * this.ASSET_DISCOUNT;

      if (this.global_usd_reserves >= fireSalePriceUsd) {
        this.state_assets -= soldAssets;
        this.bureaucracy_usd += fireSalePriceUsd;
        this.global_usd_reserves -= fireSalePriceUsd;
        this.acquired_equity += soldAssets;

        logs.push(\`【私有化交易】官僚被迫以 \${fireSalePriceUsd.toFixed(2)} 美元賤賣 \${soldAssets.toFixed(1)} 單位資產給華爾街。\`);

        const inflationDrop = (fireSalePriceUsd / 100.0) * 0.50;
        this.rubles_inflation = Math.max(this.rubles_inflation - inflationDrop, 0.10);
        logs.push(\`官僚拋售美元平抑物價，本幣通膨率回落至 \${(this.rubles_inflation * 100).toFixed(1)}%。\`);

        this.unemployment_rate += 0.02;
        this.purchasing_power = Math.max(this.purchasing_power - 0.08, 0.10);
        logs.push(\`社會衝擊：工人失業率升至 \${(this.unemployment_rate * 100).toFixed(1)}%，工資購買力縮水至 \${(this.purchasing_power * 100).toFixed(1)}%。\`);
      } else {
        logs.push("【交易流產】華爾街美元儲備餘額不足，無法吃下本月國有股權。");
      }
    } else {
      logs.push("【國家清算】國有資產已全數私有化完畢，官僚已無牌可打。");
    }

    this.rage_meter = this.calculateRage();

    if (this.rage_meter > 0.80) {
      isUnrest = true;
      logs.push(\`🚨 [紅色警戒] 工人階級憤怒值爆表 (\${(this.rage_meter * 100).toFixed(1)}% > 80%)！全國爆發總罷工與工廠暴動！\`);

      const assetPenalty = this.state_assets * 0.15;
      const usdPenalty = this.bureaucracy_usd * 0.15;

      this.state_assets -= assetPenalty;
      this.bureaucracy_usd -= usdPenalty;
      logs.push(\`⚠️ 暴動代價：官僚損失 \${assetPenalty.toFixed(1)} 單位資產及 \${usdPenalty.toFixed(2)} 美元外匯。\`);

      this.unemployment_rate = Math.max(this.unemployment_rate - 0.01, 0.02);
      this.purchasing_power = Math.min(this.purchasing_power + 0.05, 1.0);
      this.rage_meter = 0.50;
    }

    return {
      month: this.month,
      isUnrest,
      logs,
      state: {
        state_assets: this.state_assets,
        rubles_inflation: this.rubles_inflation,
        bureaucracy_usd: this.bureaucracy_usd,
        global_usd_reserves: this.global_usd_reserves,
        acquired_equity: this.acquired_equity,
        unemployment_rate: this.unemployment_rate,
        rage_meter: this.rage_meter,
        purchasing_power: this.purchasing_power,
        month: this.month,
      }
    };
  }
}
`,
  };

  return (
    <div id="financial-code-viewer-panel" className="relative bg-zinc-950 border-2 border-zinc-900 rounded-md p-5 crt-screen">
      <div className="absolute inset-0 bg-zinc-950/20 pointer-events-none military-grid"></div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 z-10 relative">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-green-500 animate-pulse" />
          <div>
            <h3 className="text-green-400 font-mono font-bold text-sm tracking-widest uppercase flex items-center gap-2">
              [ CORE SYSTEM LOGIC PROTOTYPE ]
            </h3>
            <p className="text-zinc-500 text-[10px] font-mono">
              MATHEMATICAL TRANSLATION FOR GODOT & TWIN-STICK PRODUCTION PIPELINE
            </p>
          </div>
        </div>

        {/* Tab switchers in tactical steel frame */}
        <div className="flex bg-zinc-900/90 border border-zinc-800 rounded p-0.5 z-10">
          <button
            id="tab-gdscript"
            onClick={() => setActiveTab('gdscript')}
            className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded cursor-pointer transition-all ${
              activeTab === 'gdscript'
                ? 'bg-green-850 text-green-400 border border-green-500/30 font-bold'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            GDScript 4
          </button>
          <button
            id="tab-python"
            onClick={() => setActiveTab('python')}
            className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded cursor-pointer transition-all ${
              activeTab === 'python'
                ? 'bg-green-850 text-green-400 border border-green-500/30 font-bold'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Python 3
          </button>
          <button
            id="tab-typescript"
            onClick={() => setActiveTab('typescript')}
            className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded cursor-pointer transition-all ${
              activeTab === 'typescript'
                ? 'bg-green-850 text-green-400 border border-green-500/30 font-bold'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            TypeScript
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="relative z-10">
        {/* Copy button */}
        <button
          id="copy-code-btn"
          onClick={() => copyToClipboard(codeTemplates[activeTab])}
          className="absolute top-3 right-3 z-20 p-2 bg-zinc-950/90 hover:bg-zinc-900 border border-zinc-800 rounded transition-all cursor-pointer flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-green-400 border-green-500/20"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400 animate-bounce" />
              COPIED!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              COPY PROTOTYPE
            </>
          )}
        </button>

        {/* Code display window */}
        <div className="overflow-x-auto rounded border border-zinc-900 bg-black/60 p-4 max-h-[380px] overflow-y-auto font-mono text-xs text-green-500/90 leading-relaxed scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-950">
          <pre className="whitespace-pre">{codeTemplates[activeTab]}</pre>
        </div>
      </div>

      <div className="mt-4 text-[10px] text-zinc-500 font-mono bg-zinc-950/80 border border-zinc-900 rounded p-3 leading-relaxed z-10 relative flex items-start gap-2.5">
        <Server className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
        <div>
          <strong className="text-zinc-400 uppercase">[ SYSTEM MECHANICS READOUT ]</strong>: 
          這套三大階級博弈結構（國有資產流失 ➔ 盧布通膨 ➔ 引發失業與工資縮水 ➔ 激怒勞動階級 ➔ 沒收與罷工罰則）提供了極佳的緊張局勢曲線。非常適合做為大戰略或經營模擬的核心數學引擎。
        </div>
      </div>
    </div>
  );
}
