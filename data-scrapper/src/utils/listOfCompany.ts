import axios from "axios";
import { ScreenerBaseURL } from "../config";
import type { ListOfCompanyType } from "./type";
import parse from "node-html-parser";
import type { HTMLElement } from "node-html-parser";

// Get List of all companies:
export async function getListOfAllCompanies(): Promise<ListOfCompanyType[]> {
  const maxPage = 197;
  const noOfCompanies = 4911;
  let currentPage = 1;

  let allCompanies: ListOfCompanyType[] = [];

  while (currentPage <= maxPage) {
    const url = `${ScreenerBaseURL}/screens/357649/all-listed-companies/?limit=100&page=${currentPage}`;
    console.log(url);

    const response = await axios.get(url);
    const data = response.data;

    const root = parse(data);
    const companies = extractListOfCompanies(root);

    allCompanies = allCompanies.concat(companies);
    currentPage++;

    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return allCompanies;
}

// List of all Companies
function extractListOfCompanies(document: HTMLElement) {
  const companyRows = document.querySelectorAll('.data-table tbody tr[data-row-company-id]');

  const companies: ListOfCompanyType[] = [];

  companyRows.forEach(row => {
    const companyId = row.getAttribute('data-row-company-id');
    const nameCell = row.querySelector('td.text a');
    const sNoCell = row.querySelector('td.text:first-child');

    if (nameCell && sNoCell) {
      const companyName = nameCell.textContent?.trim() || '';
      const companyUrl = nameCell.getAttribute('href');
      const sNo = sNoCell.textContent.trim().replace('.', ''); // Remove dot from S.No.

      let data: ListOfCompanyType = {
        id: companyId || "",
        url: companyUrl || "",
        name: companyName,
        marketCapRank: sNo,
        isCompleted: false
      }

      companies.push(data);
    }
  });
  return companies;
}
