CREATE TABLE "balance_sheets" (
	"id" serial PRIMARY KEY NOT NULL,
	"header_id" serial NOT NULL,
	"company_id" integer NOT NULL,
	"equity_capital" numeric[],
	"reserves" numeric[],
	"borrowings" numeric[],
	"other_liabilities" numeric[],
	"total_liabilities" numeric[],
	"fixed_assets" numeric[],
	"cwip" numeric[],
	"investments" numeric[],
	"other_assets" numeric[],
	"total_assets" numeric[]
);
--> statement-breakpoint
CREATE TABLE "cash_flows" (
	"id" serial PRIMARY KEY NOT NULL,
	"header_id" serial NOT NULL,
	"company_id" integer NOT NULL,
	"cash_from_operating_act" numeric[],
	"cash_from_investing_act" numeric[],
	"cash_from_financing_act" numeric[],
	"net_cash_flow" numeric[]
);
--> statement-breakpoint
CREATE TABLE "companies" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"industry" text,
	"sector" text,
	"about" text,
	"summary" text,
	"pros" text[],
	"cons" text[]
);
--> statement-breakpoint
CREATE TABLE "daily_records" (
	"id" serial PRIMARY KEY NOT NULL,
	"company_id" integer NOT NULL,
	"date" date NOT NULL,
	"price" numeric NOT NULL,
	"volume" integer NOT NULL,
	"dma_50" numeric,
	"dma_200" numeric
);
--> statement-breakpoint
CREATE TABLE "financial_records" (
	"id" serial PRIMARY KEY NOT NULL,
	"company_id" integer NOT NULL,
	"quarterly_results_id" integer,
	"profit_and_loss_id" integer,
	"balance_sheet_id" integer,
	"cash_flow_id" integer,
	"ratio_table_id" integer,
	"share_holding_quarterly_id" integer,
	"share_holding_yearly_id" integer
);
--> statement-breakpoint
CREATE TABLE "headers" (
	"id" serial PRIMARY KEY NOT NULL,
	"value" text[]
);
--> statement-breakpoint
CREATE TABLE "key_ratios" (
	"id" serial PRIMARY KEY NOT NULL,
	"company_id" integer NOT NULL,
	"market_cap" numeric,
	"current_price" numeric,
	"high_price" numeric,
	"low_price" numeric,
	"price_to_earning" numeric,
	"book_value" numeric,
	"dividend_yield" numeric,
	"roe" numeric,
	"roce" numeric,
	"face_value" numeric
);
--> statement-breakpoint
CREATE TABLE "profit_and_loss" (
	"id" serial PRIMARY KEY NOT NULL,
	"header_id" serial NOT NULL,
	"company_id" integer NOT NULL,
	"sale" numeric[],
	"expense" numeric[],
	"operating_profit" numeric[],
	"opm_percentage" numeric[],
	"other_income" numeric[],
	"interest" numeric[],
	"depreciation" numeric[],
	"profit_before_tax" numeric[],
	"tax" numeric[],
	"net_profit" numeric[],
	"eps" numeric[]
);
--> statement-breakpoint
CREATE TABLE "quarterly_results" (
	"id" serial PRIMARY KEY NOT NULL,
	"header_id" serial NOT NULL,
	"company_id" integer NOT NULL,
	"sale" numeric[],
	"expense" numeric[],
	"operating_profit" numeric[],
	"opm_percentage" numeric[],
	"other_income" numeric[],
	"interest" numeric[],
	"depreciation" numeric[],
	"profit_before_tax" numeric[],
	"tax" numeric[],
	"net_profit" numeric[],
	"eps" numeric[]
);
--> statement-breakpoint
CREATE TABLE "ratio_tables" (
	"id" serial PRIMARY KEY NOT NULL,
	"header_id" serial NOT NULL,
	"company_id" integer NOT NULL,
	"debtor_days" integer[],
	"inventory_days" integer[],
	"days_payable" integer[],
	"cash_conversion_cycle" integer[],
	"working_capital_cycle" integer[],
	"roce" numeric[]
);
--> statement-breakpoint
CREATE TABLE "share_holding_quarterly" (
	"id" serial PRIMARY KEY NOT NULL,
	"header_id" serial NOT NULL,
	"company_id" integer NOT NULL,
	"promoters" numeric[],
	"fiis" numeric[],
	"diis" numeric[],
	"government" numeric[],
	"public" numeric[],
	"no_of_shareholders" integer[]
);
--> statement-breakpoint
CREATE TABLE "share_holding_yearly" (
	"id" serial PRIMARY KEY NOT NULL,
	"header_id" serial NOT NULL,
	"company_id" integer NOT NULL,
	"promoters" numeric[],
	"fiis" numeric[],
	"diis" numeric[],
	"government" numeric[],
	"public" numeric[],
	"no_of_shareholders" integer[]
);
