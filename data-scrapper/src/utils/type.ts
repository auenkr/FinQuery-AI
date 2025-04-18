interface CurrentPrice {
  value: string;
  change: string;
}

interface KeyRatio {
  name: string;
  value: string;
}

interface ProsCons {
  pros: string[];
  cons: string[];
}

interface PeerComparison {
  sector?: string;
  industry?: string;
  benchmarks: string[];
}

export interface TableData {
  headers: string[];
  data: TableRowData[];
}

export interface TableRowData {
  name: string;
  values: string[];
}

interface AnnouncementDocument {
  title: string;
  link: string;
  description: string;
}

interface AnnualReportDocument {
  title: string;
  link: string;
  source: string;
}

interface CreditRatingDocument {
  title: string;
  link: string;
  source: string;
}

interface ConcallDocument {
  date: string;
  transcript_link: string;
  notes_link: string;
  ppt_link: string;
}

interface Documents {
  announcements: AnnouncementDocument[];
  annual_reports: AnnualReportDocument[];
  credit_ratings: CreditRatingDocument[];
  concalls: ConcallDocument[];
}

export interface CompanyReport {
  company_name: string;
  current_price: CurrentPrice;
  key_ratios: KeyRatio[];
  about: string;
  key_points: string;
  pros_cons: ProsCons;
  peer_comparison: PeerComparison;
  quarterly_results: TableData | null;
  profit_loss: TableData | null;
  balance_sheet: TableData | null;
  cash_flow: TableData | null;
  ratios_table: TableData | null;
  shareholding_pattern: {
    quarterly: TableData | null;
    yearly: TableData | null;
  };
  documents: Documents;
}

export interface RawAttributesType {
  type: string;
  name: string;
  value: string;
}

export interface CompanyDownloadInfoType {
  csrftoken: string;
  url: string;
  inputAttributes: RawAttributesType[];
}

export interface CompanySearchResultType {
  name: string;
  fullName?: string;
  url: string;
  id: string;
}

export interface ListOfCompanyType {
  id: string;
  url: string;
  name: string;
  marketCapRank: string; // Sorted by market Cap
  isCompleted: boolean;
}


//-----------------------------------------------------------
// Types related to formatting data
interface KeyRatioOld {
  name: string;
  value: string;
}

interface KeyRatioNew {
  name: string;
  value: number | string;
  unit: string;
}

interface QuarterlyResultOldData {
  name: string;
  values: string[];
}

interface QuarterlyResultNewData {
  name: string;
  values: (number | string)[];
}

interface QuarterlyResultsOld {
  unit?: string;
  headers: string[];
  old_data?: QuarterlyResultOldData[];
  data?: QuarterlyResultOldData[];
}

interface QuarterlyResultsNew {
  unit?: string;
  headers: string[];
  new_data?: QuarterlyResultNewData[];
  data?: QuarterlyResultNewData[];
}

interface ProfitLossOld {
  headers: string[];
  data: {
    name: string;
    values: string[];
  }[];
}

interface ProfitLossNew {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface BalanceSheetOld {
  headers: string[];
  data: {
    name: string;
    values: string[];
  }[];
}

interface BalanceSheetNew {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface CashFlowOld {
  headers: string[];
  data: {
    name: string;
    values: string[];
  }[];
}

interface CashFlowNew {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface RatiosTableOld {
  headers: string[];
  data: {
    name: string;
    values: string[];
  }[];
}

interface RatiosTableNew {
  headers: string[];
  data: {
    name: string;
    values: (number | string)[];
  }[];
}

interface ShareholdingPatternOld {
  quarterly: {
    headers: string[];
    data: {
      name: string;
      values: string[];
    }[];
  };
  yearly: {
    headers: string[];
    data: {
      name: string;
      values: string[];
    }[];
  };
}

interface ShareholdingPatternNew {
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

interface DocumentsOld {
  announcements: any[];
  annual_reports: { title: string; source: string }[];
  credit_ratings: { title: string; source: string }[];
  concalls: { date: string; notes_link?: string; ppt_link?: string }[];
}

interface DocumentsNew {
  announcements: any[];
  annual_reports: { title: string; source: string }[];
  credit_ratings: { title: string; source: string }[];
  concalls: { date: string; notes_link?: string; ppt_link?: string }[];
}


export interface CompanyDataOld {
  company_name: string;
  current_price: {
    value: string;
    change: string;
  };
  key_ratios: KeyRatioOld[];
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
  quarterly_results: QuarterlyResultsOld;
  profit_loss: ProfitLossOld;
  balance_sheet: BalanceSheetOld;
  cash_flow: CashFlowOld;
  ratios_table: RatiosTableOld;
  shareholding_pattern: ShareholdingPatternOld;
  documents: DocumentsOld;
}

export interface CompanyDataNew {
  company_name: string;
  current_price: {
    value: number | string;
    unit: string;
    change: string;
  };
  key_ratios: KeyRatioNew[];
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
  quarterly_results: QuarterlyResultsNew;
  profit_loss: ProfitLossNew;
  balance_sheet: BalanceSheetNew;
  cash_flow: CashFlowNew;
  ratios_table: RatiosTableNew;
  shareholding_pattern: ShareholdingPatternNew;
  documents: DocumentsNew;
}
