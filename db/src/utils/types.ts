interface KeyRatio {
  name: string;
  value: number | string;
  unit: string;
}


interface QuarterlyResults {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface ProfitLoss {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface BalanceSheet {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface CashFlow {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface RatiosTable {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface ShareholdingPattern {
  quarterly: {
    headers: string[];
    data: {
      name: string;
      values: (number | string)[];
    }[];
  };
  yearly: {
    headers: string[];
    data: {
      name: string;
      values: (number | string)[];
    }[];
  };
}

interface Documents {
  announcements: any[];
  annual_reports: { title: string; source: string }[];
  credit_ratings: { title: string; source: string }[];
  concalls: { date: string; notes_link?: string; ppt_link?: string }[];
}


export interface CompanyReport {
  company_name: string;
  current_price: {
    value: number | string;
    unit: string;
    change: string;
  };
  key_ratios: KeyRatio[];
  about: string;
  key_points: string;
  pros_cons: {
    pros: string[];
    cons: string[];
  };
  peer_comparison: {
    benchmarks: string[];
    sector: string;
    industry: string;
  };
  quarterly_results: QuarterlyResults;
  profit_loss: ProfitLoss;
  balance_sheet: BalanceSheet;
  cash_flow: CashFlow;
  ratios_table: RatiosTable;
  shareholding_pattern: ShareholdingPattern;
  documents: Documents;
}
