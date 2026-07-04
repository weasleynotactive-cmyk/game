export interface StateBureaucracy {
  state_assets: number;         // 國有資產 (初始 10,000)
  rubles_inflation: number;     // 盧布通膨率 (初始 500%，以 5.0 表示)
  usd_reserves: number;         // 美元儲備 (初始 0)
  budget_deficit: number;       // 本月財政赤字 (盧布)
}

export interface GlobalCapital {
  usd_reserves: number;         // 華爾街美元儲備 (初始 50,000)
  acquired_equity: number;      // 累計收購的國有股權/資產
}

export interface WorkingClass {
  unemployment_rate: number;    // 失業率 (初始 5%，以 0.05 表示)
  rage_meter: number;           // 憤怒值 (0% ~ 100%，由失業與通膨驅動)
  purchasing_power: number;     // 工資購買力 (初始 100%，以 1.0 表示)
}

export interface FactionState {
  stateBureaucracy: StateBureaucracy;
  globalCapital: GlobalCapital;
  workingClass: WorkingClass;
  month: number;
}

export interface SimulationLog {
  id: string;
  month: number;
  type: 'info' | 'privatization' | 'unrest' | 'system' | 'reset';
  message: string;
  details: string[];
}

export interface SimulationParameters {
  initialStateAssets: number;
  initialInflation: number;       // 例如 500% = 5.0
  initialGlobalUsd: number;
  privatizationRate: number;      // 每次私有化拋售資產比例 (例如 0.10)
  assetDiscount: number;          // 賤賣折扣率 (例如 0.50 代表以 5 折半價出售)
  rubleToUsdRate: number;         // 基礎匯率：1 USD 兌換多少盧布 (例如 100 盧布)
  unemploymentIncrease: number;   // 每次私有化失業率上升 (例如 0.02 = 2%)
  purchasingPowerDrop: number;    // 每次通膨/私有化購買力下降 (例如 0.05 = 5%)
  deficitMin: number;             // 每月隨機赤字下限 (盧布)
  deficitMax: number;             // 每月隨機赤字上限 (盧布)
  inflationReductionPerUsd: number; // 每 1000 美元注入平抑通膨的比例 (例如 0.05 = 降 5%)
}
