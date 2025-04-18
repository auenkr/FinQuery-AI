ALTER TABLE "balance_sheets" ALTER COLUMN "header_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "cash_flows" ALTER COLUMN "header_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "profit_and_loss" ALTER COLUMN "header_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "quarterly_results" ALTER COLUMN "header_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "ratio_tables" ALTER COLUMN "header_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "ratio_tables" ALTER COLUMN "debtor_days" SET DATA TYPE numeric[];--> statement-breakpoint
ALTER TABLE "ratio_tables" ALTER COLUMN "inventory_days" SET DATA TYPE numeric[];--> statement-breakpoint
ALTER TABLE "ratio_tables" ALTER COLUMN "days_payable" SET DATA TYPE numeric[];--> statement-breakpoint
ALTER TABLE "ratio_tables" ALTER COLUMN "cash_conversion_cycle" SET DATA TYPE numeric[];--> statement-breakpoint
ALTER TABLE "ratio_tables" ALTER COLUMN "working_capital_cycle" SET DATA TYPE numeric[];--> statement-breakpoint
ALTER TABLE "share_holding_quarterly" ALTER COLUMN "header_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "share_holding_yearly" ALTER COLUMN "header_id" SET DATA TYPE integer;