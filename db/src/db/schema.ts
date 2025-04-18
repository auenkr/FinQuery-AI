import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  date,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  industry: text("industry"),
  sector: text("sector"),
  about: text("about"),
  summary: text("summary"),
  pros: text("pros").array(),
  cons: text("cons").array(),
});

export const keyRatios = pgTable("key_ratios", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull(), // Foreign key to companies table
  
  marketCap: numeric("market_cap"),
  currentPrice: numeric("current_price"),
  highPrice: numeric("high_price"),
  lowPrice: numeric("low_price"),
  priceToEarning: numeric("price_to_earning"),
  bookValue: numeric("book_value"),
  dividendYield: numeric("dividend_yield"),
  ROE: numeric("roe"),
  ROCE: numeric("roce"),
  faceValue: numeric("face_value"),
});

export const financialRecords = pgTable("financial_records", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull(), // Foreign key to companies table
  
  // Link to other related tables
  quarterlyResultsId: integer("quarterly_results_id"),
  profitAndLossId: integer("profit_and_loss_id"),
  balanceSheetId: integer("balance_sheet_id"),
  cashFlowId: integer("cash_flow_id"),
  ratioTableId: integer("ratio_table_id"),
  shareHoldingQuarterlyId: integer("share_holding_quarterly_id"),
  shareHoldingYearlyId: integer("share_holding_yearly_id"),
});

export const dailyRecords = pgTable("daily_records", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull(),

  date: date("date").notNull(),
  price: numeric("price").notNull(),
  volume: numeric("volume"),
  dma50: numeric("dma_50"),
  dma200: numeric("dma_200"),
});

export const headers = pgTable("headers", {
  id: serial("id").primaryKey(),
  value: text("value").array(),
})

export const quarterlyResults = pgTable("quarterly_results", {
  id: serial("id").primaryKey(),
  headerId: integer("header_id").notNull(), // Foreign key to headers table
  companyId: integer("company_id").notNull(), // Foreign key to companies table

  sale: numeric("sale").array(),
  expense: numeric("expense").array(),
  operatingProfit: numeric("operating_profit").array(),
  OPMPercentage: numeric("opm_percentage").array(),
  otherIncome: numeric("other_income").array(),
  interest: numeric("interest").array(),
  depreciation: numeric("depreciation").array(),
  profitBeforeTax: numeric("profit_before_tax").array(),
  tax: numeric("tax").array(),
  netProfit: numeric("net_profit").array(),
  EPS: numeric("eps").array(),
});

export const profitAndLoss = pgTable("profit_and_loss", {
  id: serial("id").primaryKey(),
  headerId: integer("header_id").notNull(), // Foreign key to headers table
  companyId: integer("company_id").notNull(), // Foreign key to companies table

  sale: numeric("sale").array(),
  expense: numeric("expense").array(),
  operatingProfit: numeric("operating_profit").array(),
  OPMPercentage: numeric("opm_percentage").array(),
  otherIncome: numeric("other_income").array(),
  interest: numeric("interest").array(),
  depreciation: numeric("depreciation").array(),
  profitBeforeTax: numeric("profit_before_tax").array(),
  tax: numeric("tax").array(),
  netProfit: numeric("net_profit").array(),
  EPS: numeric("eps").array(),
  dividendPayout: numeric("dividend_payout").array(),
});

export const balanceSheets = pgTable("balance_sheets", {
  id: serial("id").primaryKey(),
  headerId: integer("header_id").notNull(), // Foreign key to headers table
  companyId: integer("company_id").notNull(), // Foreign key to companies table

  equityCapital: numeric("equity_capital").array(),
  reserves: numeric("reserves").array(),
  borrowings: numeric("borrowings").array(),
  otherLiabilities: numeric("other_liabilities").array(),
  totalLiabilities: numeric("total_liabilities").array(),
  fixedAssets: numeric("fixed_assets").array(),
  CWIP: numeric("cwip").array(),
  investments: numeric("investments").array(),
  otherAssets: numeric("other_assets").array(),
  totalAssets: numeric("total_assets").array(),
});

export const cashFlows = pgTable("cash_flows", {
  id: serial("id").primaryKey(),
  headerId: integer("header_id").notNull(), // Foreign key to headers table
  companyId: integer("company_id").notNull(), // Foreign key to companies table

  cashFromOperatingActivities: numeric("cash_from_operating_act").array(),
  cashFromInvestingActivities: numeric("cash_from_investing_act").array(),
  cashFromFinancingActivities: numeric("cash_from_financing_act").array(),
  netCashFlow: numeric("net_cash_flow").array(),
});

export const ratioTables = pgTable("ratio_tables", {
  id: serial("id").primaryKey(),
  headerId: integer("header_id").notNull(), // Foreign key to headers table
  companyId: integer("company_id").notNull(), // Foreign key to companies table

  debtorDays: numeric("debtor_days").array(),
  inventoryDays: numeric("inventory_days").array(),
  daysPayable: numeric("days_payable").array(),
  cashConversionCycle: numeric("cash_conversion_cycle").array(),
  workingCapitalCycle: numeric("working_capital_cycle").array(),
  ROCE: numeric("roce").array(),
});

export const shareHoldingQuarterly = pgTable("share_holding_quarterly", {
  id: serial("id").primaryKey(),
  headerId: integer("header_id").notNull(), // Foreign key to headers table
  companyId: integer("company_id").notNull(), // Foreign key to companies table

  promoters: numeric("promoters").array(),
  FIIS: numeric("fiis").array(),
  DIIS: numeric("diis").array(),
  government: numeric("government").array(),
  public: numeric("public").array(),
  noOfShareholders: numeric("no_of_shareholders").array(),
});

export const shareHoldingYearly = pgTable("share_holding_yearly", {
  id: serial("id").primaryKey(),
  headerId: integer("header_id").notNull(), // Foreign key to headers table
  companyId: integer("company_id").notNull(), // Foreign key to companies table

  promoters: numeric("promoters").array(),
  FIIS: numeric("fiis").array(),
  DIIS: numeric("diis").array(),
  government: numeric("government").array(),
  public: numeric("public").array(),
  noOfShareholders: numeric("no_of_shareholders").array(),
});


export const companyRelations = relations(companies, ({ many, one }) => ({
  keyRatios: one(keyRatios),
  financialRecords: one(financialRecords),
  dailyRecords: many(dailyRecords),
  quarterlyResults: many(quarterlyResults),
  profitAndLoss: many(profitAndLoss),
  balanceSheets: many(balanceSheets),
  cashFlows: many(cashFlows),
  ratioTables: many(ratioTables),
  shareHoldingQuarterly: many(shareHoldingQuarterly),
  shareHoldingYearly: many(shareHoldingYearly),
}));

export const financialRecordRelations = relations(financialRecords, ({ one }) => ({
  company: one(companies, {
    fields: [financialRecords.companyId],
    references: [companies.id],
  }),
  quarterlyResults: one(quarterlyResults, {
    fields: [financialRecords.quarterlyResultsId],
    references: [quarterlyResults.id],
  }),
  profitAndLoss: one(profitAndLoss, {
    fields: [financialRecords.profitAndLossId],
    references: [profitAndLoss.id],
  }),
  balanceSheet: one(balanceSheets, {
    fields: [financialRecords.balanceSheetId],
    references: [balanceSheets.id],
  }),
  cashFlow: one(cashFlows, {
    fields: [financialRecords.cashFlowId],
    references: [cashFlows.id],
  }),
  ratioTable: one(ratioTables, {
    fields: [financialRecords.ratioTableId],
    references: [ratioTables.id],
  }),
  shareHoldingQuarterly: one(shareHoldingQuarterly, {
    fields: [financialRecords.shareHoldingQuarterlyId],
    references: [shareHoldingQuarterly.id],
  }),
  shareHoldingYearly: one(shareHoldingYearly, {
    fields: [financialRecords.shareHoldingYearlyId],
    references: [shareHoldingYearly.id],
  }),
}));

export const keyRatioRelations = relations(keyRatios, ({ one }) => ({
  company: one(companies, {
    fields: [keyRatios.companyId],
    references: [companies.id],
  }),
}));

export const dailyRecordRelations = relations(dailyRecords, ({ one }) => ({
  company: one(companies, {
    fields: [dailyRecords.companyId],
    references: [companies.id],
  }),
}));

export const quarterlyResultRelations = relations(quarterlyResults, ({ one }) => ({
  company: one(companies, {
    fields: [quarterlyResults.companyId],
    references: [companies.id],
  }),
  header: one(headers, {
    fields: [quarterlyResults.headerId],
    references: [headers.id],
  }),
}));

export const profitAndLossRelations = relations(profitAndLoss, ({ one }) => ({
  company: one(companies, {
    fields: [profitAndLoss.companyId],
    references: [companies.id],
  }),
  header: one(headers, {
    fields: [profitAndLoss.headerId],
    references: [headers.id],
  }),
}));

export const balanceSheetRelations = relations(balanceSheets, ({ one }) => ({
  company: one(companies, {
    fields: [balanceSheets.companyId],
    references: [companies.id],
  }),
  header: one(headers, {
    fields: [balanceSheets.headerId],
    references: [headers.id],
  }),
}));

export const cashFlowRelations = relations(cashFlows, ({ one }) => ({
  company: one(companies, {
    fields: [cashFlows.companyId],
    references: [companies.id],
  }),
  header: one(headers, {
    fields: [cashFlows.headerId],
    references: [headers.id],
  }),
}));

export const ratioTableRelations = relations(ratioTables, ({ one }) => ({
  company: one(companies, {
    fields: [ratioTables.companyId],
    references: [companies.id],
  }),
  header: one(headers, {
    fields: [ratioTables.headerId],
    references: [headers.id],
  }),
}));

export const shareHoldingPatternQuarterlyRelations = relations(shareHoldingQuarterly, ({ one }) => ({
  company: one(companies, {
    fields: [shareHoldingQuarterly.companyId],
    references: [companies.id],
  }),
  header: one(headers, {
    fields: [shareHoldingQuarterly.headerId],
    references: [headers.id],
  }),
}));

export const shareHoldingPatternYearlyRelations = relations(shareHoldingYearly, ({ one }) => ({
  company: one(companies, {
    fields: [shareHoldingYearly.companyId],
    references: [companies.id],
  }),
  header: one(headers, {
    fields: [shareHoldingYearly.headerId],
    references: [headers.id],
  }),
}));