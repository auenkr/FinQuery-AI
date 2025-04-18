import axios from "axios";
import { ScreenerBaseURL, SessionId } from "../config";
import type { CompanyDownloadInfoType, RawAttributesType } from "./type";
import parse from "node-html-parser";
import { writeFileSync } from "node:fs";

// Get token(require for downloading financial data) from Screener.in page
export async function getCompanyReportURL(name: string): Promise<CompanyDownloadInfoType> {
  const url = `${ScreenerBaseURL}/company/${name}`

  const response = await axios.get(url);
  const data = response.data;
  const setCookie = (response.headers["set-cookie"] || []);
  const csrftoken = setCookie[0].split(";")[0].split("=")[1];

  const root = parse(data);

  const form = root.querySelectorAll("form")[0];
  const inputs = form.querySelectorAll("input");
  const button = form.querySelectorAll("button")[0];

  const rawAttributes: RawAttributesType[] = [];
  inputs.map((each, idx) => {
    rawAttributes.push(each.rawAttributes as unknown as RawAttributesType);
  })

  const dataDownloadLink: string = button.rawAttributes["formaction"];

  const dataDownloadInfo: CompanyDownloadInfoType = {
    csrftoken,
    url: dataDownloadLink,
    inputAttributes: rawAttributes,
  }

  console.log(`Data download URL for ${name}:}`, dataDownloadInfo);
  return dataDownloadInfo;
}

// Save Company Financial data into Xlsx format.
export async function saveCompanyReportToXlsx(data: CompanyDownloadInfoType, name: string) {
  const url = `${ScreenerBaseURL}${data.url}`;

  const formData = data.inputAttributes.map((each) => {
    return `${each.name}=${each.value}`;
  }).join("&");

  try {
    const response = await axios.post(url, formData, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Cookie": `sessionid=${SessionId}; csrftoken=${data.csrftoken}`,
        "Referer": `https://www.screener.in/company/${name}/`,
      },
    })

    const fileName = `${name}.xlsx`;
    const filePath = `${__dirname}/${fileName}`;
    writeFileSync(filePath, response.data);
    console.log("File saved to: ", filePath);
  } catch (error: any) {
    console.log("Error while saving data: ", error.response?.data);
    console.log("Fail to execute")
  }
}
