import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { db } from "../db";
import { balanceSheets, cashFlows, companies, financialRecords, headers, keyRatios, profitAndLoss, quarterlyResults, ratioTables, shareHoldingQuarterly, shareHoldingYearly } from "../db/schema";
import type { CompanyReport } from "./types";

const fileDir = path.join(__dirname, "./../../data/company")

const failToSaveToDb: any[] = [];

export async function seedDB() {
  try {
    const files = readdirSync(fileDir);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const filePath = path.join(fileDir, file);

      const fileData = readFileSync(filePath, "utf-8");
      const jsonData = JSON.parse(fileData) as unknown as CompanyReport;
      
      let start = new Date().getTime();
      await saveRecordToDb(jsonData);
      let end = new Date().getTime();
      console.log("Time: ", end - start, "ms");
    }
  }
  catch (error) {
    console.log("Error: ", error);
  } finally {
    console.log("Fail to save to DB: ", failToSaveToDb);
    writeFileSync(path.join(fileDir, "../fail/failToSaveToDb.json"), JSON.stringify(failToSaveToDb, null, 2), "utf-8");
  }
}

async function saveRecordToDb(jsonData: CompanyReport) {
  try {
    const companyData = await db.insert(companies).values({
      name: jsonData.company_name,
      about: jsonData.about,
      summary: jsonData.key_points,
      pros: jsonData.pros_cons.pros,
      cons: jsonData.pros_cons.cons,
      industry: jsonData.peer_comparison.industry,
      sector: jsonData.peer_comparison.sector,
    }).returning({ id: companies.id });

    const companyId = companyData[0].id;
    console.log("Company ID: ", companyId);

    const keyRatioValues = jsonData.key_ratios.map((keyRatio) => ({ ...keyRatio, value: parseFloat(keyRatio.value) }));

    const keyRatioData = await db.insert(keyRatios).values({
      companyId: companyId,

      marketCap: keyRatioValues[0].value,
      currentPrice: keyRatioValues[1].value,
      highPrice: keyRatioValues[2].value,
      lowPrice: keyRatioValues[3].value,
      priceToEarning: keyRatioValues[4].value,
      bookValue: keyRatioValues[5].value,
      dividendYield: keyRatioValues[6].value,
      ROCE: keyRatioValues[7].value,
      ROE: keyRatioValues[8].value,
      faceValue: keyRatioValues[9].value,
    }).returning({ id: keyRatios.id });


    const headerQuarterlyData = await db.insert(headers).values({
      value: jsonData.quarterly_results.headers,
    }).returning({ id: headers.id });

    const quarterlyResultValues = jsonData.quarterly_results.data.map((quarterlyResult) => ({ ...quarterlyResult, values: quarterlyResult.values.map((value) => parseFloat(value)) }));

    const quarterlyData = await db.insert(quarterlyResults).values({
      headerId: headerQuarterlyData[0].id,
      companyId: companyId,

      sale: quarterlyResultValues[0].values,
      expense: quarterlyResultValues[1].values,
      operatingProfit: quarterlyResultValues[2].values,
      OPMPercentage: quarterlyResultValues[3].values,
      otherIncome: quarterlyResultValues[4].values,
      interest: quarterlyResultValues[5].values,
      depreciation: quarterlyResultValues[6].values,
      profitBeforeTax: quarterlyResultValues[7].values,
      tax: quarterlyResultValues[8].values,
      netProfit: quarterlyResultValues[9].values,
      EPS: quarterlyResultValues[10].values,
    }).returning({ id: quarterlyResults.id });


    const headerProfitLossData = await db.insert(headers).values({
      value: jsonData.profit_loss.headers,
    }).returning({ id: headers.id });

    const profitLossValues = jsonData.profit_loss.data.map((profitLoss) => ({ ...profitLoss, values: profitLoss.values.map((value) => parseFloat(value)) }));

    const profitLossData = await db.insert(profitAndLoss).values({
      headerId: headerProfitLossData[0].id,
      companyId: companyId,

      sale: profitLossValues[0].values,
      expense: profitLossValues[1].values,
      operatingProfit: profitLossValues[2].values,
      OPMPercentage: profitLossValues[3].values,
      otherIncome: profitLossValues[4].values,
      interest: profitLossValues[5].values,
      depreciation: profitLossValues[6].values,
      profitBeforeTax: profitLossValues[7].values,
      tax: profitLossValues[8].values,
      netProfit: profitLossValues[9].values,
      EPS: profitLossValues[10].values,
      dividendPayout: profitLossValues[11].values,
    }).returning({ id: profitAndLoss.id });


    const headerBalanceSheetData = await db.insert(headers).values({
      value: jsonData.balance_sheet.headers,
    }).returning({ id: headers.id });

    const balanceSheetValues = jsonData.balance_sheet.data.map((balanceSheet) => ({ ...balanceSheet, values: balanceSheet.values.map((value) => parseFloat(value)) }));

    const balanceSheetData = await db.insert(balanceSheets).values({
      headerId: headerBalanceSheetData[0].id,
      companyId: companyId,

      equityCapital: balanceSheetValues[0].values,
      reserves: balanceSheetValues[1].values,
      borrowings: balanceSheetValues[2].values,
      otherLiabilities: balanceSheetValues[3].values,
      totalLiabilities: balanceSheetValues[4].values,
      fixedAssets: balanceSheetValues[5].values,
      CWIP: balanceSheetValues[6].values,
      investments: balanceSheetValues[7].values,
      otherAssets: balanceSheetValues[8].values,
      totalAssets: balanceSheetValues[9].values,
    }).returning({ id: balanceSheets.id });


    const headerCashFlowData = await db.insert(headers).values({
      value: jsonData.cash_flow.headers,
    }).returning({ id: headers.id });

    const cashFlowValues = jsonData.cash_flow.data.map((cashFlow) => ({ ...cashFlow, values: cashFlow.values.map((value) => parseFloat(value)) }));

    const cashFlowData = await db.insert(cashFlows).values({
      headerId: headerCashFlowData[0].id,
      companyId: companyId,

      cashFromOperatingActivities: cashFlowValues[0].values,
      cashFromInvestingActivities: cashFlowValues[1].values,
      cashFromFinancingActivities: cashFlowValues[2].values,
      netCashFlow: cashFlowValues[3].values,
    }).returning({ id: cashFlows.id });


    const headerShareholdingQuarterlyData = await db.insert(headers).values({
      value: jsonData.shareholding_pattern.quarterly.headers,
    }).returning({ id: headers.id });

    const shareHoldingQuarterlyValues = jsonData.shareholding_pattern.quarterly.data.map((shareHoldingQuarterly) => ({ ...shareHoldingQuarterly, values: shareHoldingQuarterly.values.map((value) => parseFloat(value)) }));


    const shareholdingQuarterlyData = await db.insert(shareHoldingQuarterly).values({
      headerId: headerShareholdingQuarterlyData[0].id,
      companyId: companyId,

      promoters: shareHoldingQuarterlyValues[0]?.values || [],
      FIIS: shareHoldingQuarterlyValues[1]?.values || [],
      DIIS: shareHoldingQuarterlyValues[2]?.values || [],
      government: shareHoldingQuarterlyValues[3]?.values || [],
      public: shareHoldingQuarterlyValues[4]?.values || [],
      noOfShareholders: shareHoldingQuarterlyValues[5]?.values || [],
    }).returning({ id: shareHoldingQuarterly.id });


    const headerShareholdingYearlyData = await db.insert(headers).values({
      value: jsonData.shareholding_pattern.yearly.headers,
    }).returning({ id: headers.id });

    const shareHoldingYearlyValues = jsonData.shareholding_pattern.yearly.data.map((shareHoldingYearly) => ({ ...shareHoldingYearly, values: shareHoldingYearly.values.map((value) => parseFloat(value)) }));

    const shareholdingYearlyData = await db.insert(shareHoldingYearly).values({
      headerId: headerShareholdingYearlyData[0].id,
      companyId: companyId,

      promoters: shareHoldingYearlyValues[0]?.values || [],
      FIIS: shareHoldingYearlyValues[1]?.values || [],
      DIIS: shareHoldingYearlyValues[2]?.values || [],
      government: shareHoldingYearlyValues[3]?.values || [],
      public: shareHoldingYearlyValues[4]?.values || [],
      noOfShareholders: shareHoldingYearlyValues[5]?.values || [],
    }).returning({ id: shareHoldingYearly.id });

    const headerRatiosTableData = await db.insert(headers).values({
      value: jsonData.ratios_table.headers,
    }).returning({ id: headers.id });

    const ratiosTableValues = jsonData.ratios_table.data.map((ratiosTable) => ({ ...ratiosTable, values: ratiosTable.values.map((value) => parseFloat(value)) }));

    const ratiosTableData = await db.insert(ratioTables).values({
      headerId: headerRatiosTableData[0].id,
      companyId: companyId,

      debtorDays: ratiosTableValues[0].values,
      inventoryDays: ratiosTableValues[1].values,
      daysPayable: ratiosTableValues[2].values,
      cashConversionCycle: ratiosTableValues[3].values,
      workingCapitalCycle: ratiosTableValues[4].values,
      ROCE: ratiosTableValues[5].values,
    }).returning({ id: ratioTables.id });



    const financialRecordsData = await db.insert(financialRecords).values({
      companyId: companyId,

      quarterlyResultsId: quarterlyData[0].id,
      profitAndLossId: profitLossData[0].id,
      balanceSheetId: balanceSheetData[0].id,
      cashFlowId: cashFlowData[0].id,
      ratioTableId: ratiosTableData[0].id,
      shareHoldingQuarterlyId: shareholdingQuarterlyData[0].id,
      shareHoldingYearlyId: shareholdingYearlyData[0].id,
    })

    console.log("Company Data Insert: ", jsonData.company_name);
  } catch (error) {
    console.log("Error: ", error);
    console.log("Fail to save record to DB: ", jsonData.company_name);
    failToSaveToDb.push(jsonData.company_name);
  }
}