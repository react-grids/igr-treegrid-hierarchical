// ---------------------------------------------------------------------------
// Domain types for the combined Tree Grid + Hierarchical Grid dashboard.
//
// Tree Grid:         Position (hierarchical: Asset Class → Sector → Holding)
// Hierarchical Grid: Client → Account → Position
// ---------------------------------------------------------------------------

/** Tree Grid node: asset-class → sector → individual holding. */
export type TreePosition = {
  name: string;
  symbol?: string;
  marketValue: number;
  pnl: number;
  weight: number;
  change: number;
  price?: number;
  shares?: number;
  avgCost?: number;
  ytd?: number;
  target?: number;
  rating?: 'AAA' | 'AA' | 'A' | 'BBB' | 'BB' | 'NR';
  region?: string;
  children?: TreePosition[];
};

/** Leaf-level: an individual security held inside a client account. */
export type HierPosition = {
  symbol: string;
  instrument: string;
  shares: number;
  price: number;
  avgCost: number;
  marketValue: number;
  pnl: number;
  change: number;
  sector: string;
};

/** Mid-level: a single trading / custody account belonging to a client. */
export type Account = {
  accountId: string;
  type: 'Margin' | 'Cash' | 'Custody' | 'Swap';
  currency: 'USD' | 'EUR' | 'GBP' | 'JPY';
  cash: number;
  marginUsed: number;
  equity: number;
  pnl: number;
  positions: HierPosition[];
};

/** Root-level: an institutional client of the prime brokerage. */
export type Client = {
  code: string;
  name: string;
  strategy: string;
  riskProfile: 'Conservative' | 'Balanced' | 'Aggressive' | 'Hedge';
  aum: number;
  ytdReturn: number;
  pnl: number;
  status: 'Active' | 'Review' | 'Restricted';
  accounts: Account[];
};
