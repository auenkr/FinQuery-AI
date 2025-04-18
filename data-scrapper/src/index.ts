import path from "node:path";
import fs from "node:fs";
import { file } from "bun";
import { formatCompanyReport } from "./utils/formatData";
import type { CompanyDataOld } from "./utils/type";

const saveFilePath = path.join(__dirname, "./finalData/formatted/company");
const dataDir = path.join(__dirname, "./finalData/company");

async function main(){
  const files = fs.readdirSync(dataDir);
  console.log(`Found ${files.length} files.`);
  console.log("Files: ", files[0]);

  files.forEach((file)=>{
    const filePath = path.join(dataDir, file);
    const fileData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    
    const formattedData = formatCompanyReport(fileData);
    const formattedFilePath = path.join(saveFilePath, file);
    fs.writeFileSync(formattedFilePath, JSON.stringify(formattedData, null, 2));
  })

  console.log("Formatted data saved to: ", saveFilePath);
}

main();
