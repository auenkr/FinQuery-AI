ALTER TABLE "daily_records" ALTER COLUMN "volume" SET DATA TYPE numeric;--> statement-breakpoint
ALTER TABLE "share_holding_quarterly" ALTER COLUMN "no_of_shareholders" SET DATA TYPE numeric[];--> statement-breakpoint
ALTER TABLE "share_holding_yearly" ALTER COLUMN "no_of_shareholders" SET DATA TYPE numeric[];