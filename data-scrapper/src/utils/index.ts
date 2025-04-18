import axios from "axios";
import type { CompanySearchResultType } from "./type";
import { ScreenerBaseURL, } from "../config";

// Search Company by name
export async function searchCompanyID(name: string): Promise<CompanySearchResultType[]> {
  const url = `${ScreenerBaseURL}/api/company/search/?q=${name}`;
  const response = await axios.get(url);

  let data = response.data as CompanySearchResultType[];

  data = data.map((each) => {
    const url = each.url.split("/");
    const fullName = each.name;
    return {
      ...each,
      fullName,
      name: url[2],
    }
  })

  return data;
}