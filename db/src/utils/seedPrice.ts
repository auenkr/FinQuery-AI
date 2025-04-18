import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { db } from "../db";
import { sql } from "drizzle-orm";
import { dailyRecords } from "../db/schema";

const fileDir = path.join(__dirname, "./../../data/price");

const failToSaveToDb: any[] = [];

export async function seedPrice() {
  try {
    const files = readdirSync(fileDir);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      const filePath = path.join(fileDir, file);
      const fileData = readFileSync(filePath, "utf-8");
      const jsonData = JSON.parse(fileData) as unknown as PriceData;

      let start = new Date().getTime();
      await saveRecordToDb(file, jsonData);
      let end = new Date().getTime();

      console.log("Time: ", end - start, "ms");
    }

    console.log("All Price saved to DB");
  } catch (error) {
    console.log("Error: ", error);
  } finally {
    console.log("Fail to save to DB: ", failToSaveToDb);
    writeFileSync(path.join(fileDir, "../fail/failToSavePriceToDb.json"), JSON.stringify(failToSaveToDb, null, 2), "utf-8");
  }
}

interface PriceData {
  datasets: {
    metric: string;
    label: string;
    values: [][];
    meta: {
      [key: string]: boolean;
    }
  }[];
}

async function saveRecordToDb(fileName: string, jsonData: PriceData) {
  try {
    const name = fileName.split("_")[1].split(".json")[0];
    let searchString = `%${name}%`

    const result = await db.execute(sql`select * from companies where name ilike ${searchString}`);
    if (result.rowCount === 0) {
      throw new Error(`Company not found for name: ${name}`);
    }

    const companyId = result.rows[0].id as number;

    const dma50 = jsonData.datasets[1].values.map((each) => ({
      date: new Date(each[0]),
      value: parseFloat(each[1] as unknown as string)
    })) || [];

    const dma200 = jsonData.datasets[2].values.map((each) => ({
      date: new Date(each[0]),
      value: parseFloat(each[1] as unknown as string)
    })) || [];

    const volume = jsonData.datasets[3].values.map((each) => ({
      date: new Date(each[0]),
      value: parseFloat(each[1] as unknown as string)
    })) || [];

    const priceData = jsonData.datasets[0].values.map((each, idx) => {
      return {
        companyId: companyId,
        date: new Date(each[0] as unknown as string),
        price: parseFloat(each[1] as unknown as string),
        dma200: dma200[idx].value,
        dma50: dma50[idx].value,
        volume: volume[idx].value,
      }
    });

    const data = await db.insert(dailyRecords).values(priceData);

    console.log("Price Saved ", data.rowCount, " records for company: ", fileName);
  } catch (error) {
    console.log("Error: ", error);
    failToSaveToDb.push(fileName);
  }
}