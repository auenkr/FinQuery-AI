import { writeFileSync } from "node:fs";
import path from "node:path";
import list from './../finalData/listOfCompany.json'
import { ScreenerBaseURL } from "../config";
import axios from "axios";

// For MaxData = 10000
export async function getCompanyPrice(id: string, days: number = 365, q: string = "Price-DMA50-DMA200-Volume") {
  const url = `${ScreenerBaseURL}/api/company/${id}/chart/?days=${days}&q=${q}`;

  const response = await axios.get(url);
  const data = response.data;
  return data;
}


let start = 0;
const rateLimitTimeout = 30;
console.log("Started Price scrapping");

async function getAllCompanyPriceData(start: number = 0) {
  try {
    for (let i = start; i < list.length; i++) {
      const company = list[i];

      const name = (company.url.split("/"))[2];
      console.log("Fetching data for:", company.name, ", rank: ", company.marketCapRank);

      const data = await getCompanyPrice(company.id, 10000);

      const finalDataPath = path.join(__dirname, `./../finalData/price/${company.marketCapRank}_${name}.json`);
      writeFileSync(finalDataPath, JSON.stringify(data, null, 2), "utf-8");

      start = i;
      await new Promise((resolve) => setTimeout(resolve, 1300));
    }
    console.log("Whole data scrapped");
    return 10000;
  } catch (error) {
    console.log("Rate limit reached")
    return start;
  }
}

export async function StartPriceScrapping() {
  start = await getAllCompanyPriceData(start)
  if (start === 10000) {
    console.log("All data is saved");
  }
  else {
    console.log(`again start in ${rateLimitTimeout} sec`)
    await new Promise((resolve) => setTimeout(async () => {
      await StartPriceScrapping();
      resolve("Done");
    }, rateLimitTimeout * 1000));
  }
}
