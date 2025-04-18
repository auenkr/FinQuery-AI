import axios from "axios";
import { ScreenerBaseURL } from "../config";
import type { CompanyReport, TableData, TableRowData } from "./type";
import parse from "node-html-parser";
import type { HTMLElement } from "node-html-parser";

// Get Company Data from screener html page
export async function getCompanyReport(name: string): Promise<CompanyReport> {
  const url = `${ScreenerBaseURL}/company/${name}`

  const response = await axios.get(url);
  const data = response.data;

  // Html parser
  const root = parse(data);
  const companyData = extractCompanyReport(root);

  return companyData;
}

// Helper function for Extract financial data from html file
function extractCompanyReport(document: HTMLElement) {
  // Company Data Object
  const companyData: CompanyReport = {
    company_name: 'N/A', // Default value, will be updated
    current_price: {
      value: 'N/A',
      change: 'N/A'
    },
    key_ratios: [],
    about: 'N/A',
    key_points: 'N/A',
    pros_cons: { pros: [], cons: [] },
    peer_comparison: { benchmarks: [] },
    quarterly_results: null,
    profit_loss: null,
    balance_sheet: null,
    cash_flow: null,
    ratios_table: null,
    shareholding_pattern: {
      quarterly: null,
      yearly: null
    },
    documents: {
      announcements: [],
      annual_reports: [],
      credit_ratings: [],
      concalls: []
    }
  };

  // Company Name
  const companyNameElement = document.querySelector('h1.margin-0.show-from-tablet-landscape');
  companyData.company_name = companyNameElement ? companyNameElement.textContent.trim() : 'N/A';

  // Current Price
  const currentPriceElement = document.querySelector('.font-size-18.strong .flex > span:first-child');
  const priceChangeElement = document.querySelector('.font-size-12.down.margin-left-4');
  companyData.current_price = {
    value: currentPriceElement ? currentPriceElement.textContent.replace('₹', '').trim() : 'N/A',
    change: priceChangeElement ? priceChangeElement.textContent.trim() : 'N/A'
  };

  // Key Ratios
  const ratioElements = document.querySelectorAll('#top-ratios li.flex.flex-space-between');
  ratioElements.forEach(ratioLi => {
    const nameElement = ratioLi.querySelector('.name');
    const valueElement = ratioLi.querySelector('.value');
    companyData.key_ratios.push({
      name: nameElement ? nameElement.textContent.trim() : 'N/A',
      value: valueElement ? valueElement.textContent.trim() : 'N/A'
    });
  });

  // About and Key Points
  const aboutElement = document.querySelector('.company-profile .about .sub.show-more-box');
  companyData.about = aboutElement ? aboutElement.textContent.trim() : 'N/A';
  const keyPointsElement = document.querySelector('.company-profile .commentary.always-show-more-box');
  companyData.key_points = keyPointsElement ? keyPointsElement.textContent.trim() : 'N/A';

  // Pros and Cons
  companyData.pros_cons = { pros: [], cons: [] }; // Initialize here to ensure it's not undefined in type checking
  const prosElements = document.querySelectorAll('#analysis .pros ul li');
  prosElements.forEach(li => companyData.pros_cons.pros.push(li.textContent.trim()));

  const consElements = document.querySelectorAll('#analysis .cons ul li');
  consElements.forEach(li => companyData.pros_cons.cons.push(li.textContent.trim()));

  // Peer Comparison
  companyData.peer_comparison = { benchmarks: [] }; // Initialize here
  const sectorIndustryElement = document.querySelector('#peers .sub');
  if (sectorIndustryElement) {
    const links = sectorIndustryElement.querySelectorAll('a');
    if (links.length >= 2) {
      companyData.peer_comparison.sector = links[0].textContent.trim();
      companyData.peer_comparison.industry = links[1].textContent.trim();
    }
  }
  const benchmarkElements = document.querySelectorAll('#benchmarks a.tag');
  benchmarkElements.forEach(a => companyData.peer_comparison.benchmarks.push(a.textContent.trim()));

  // --- Function to extract table data ---
  function extractTableData(tableSelector: string): TableData | null {
    const table = document.querySelector(tableSelector) as unknown as HTMLTableElement;
    if (!table) return null;
    const headers: string[] = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent ? th.textContent.trim() : 'N/A');
    const data: TableRowData[] = [];
    const dataRows = table.querySelectorAll('tbody tr');
    dataRows.forEach(row => {
      const rowData: TableRowData = { name: 'N/A', values: [] };
      const cells = Array.from(row.querySelectorAll('td'));
      if (cells.length > 0) {
        rowData.name = cells[0].textContent ? cells[0].textContent.trim() : 'N/A';
        rowData.values = cells.slice(1).map(cell => cell.textContent ? cell.textContent.trim() : 'N/A');
        data.push(rowData);
      }
    });
    return { headers: headers, data: data };
  }

  // Quarterly Results
  companyData.quarterly_results = extractTableData('#quarters table.data-table.responsive-text-nowrap');

  // Profit & Loss
  companyData.profit_loss = extractTableData('#profit-loss table.data-table.responsive-text-nowrap');

  // Balance Sheet
  companyData.balance_sheet = extractTableData('#balance-sheet table.data-table.responsive-text-nowrap');

  // Cash Flow
  companyData.cash_flow = extractTableData('#cash-flow table.data-table.responsive-text-nowrap');

  // Ratios Table
  companyData.ratios_table = extractTableData('#ratios table.data-table.responsive-text-nowrap');

  // Shareholding Pattern
  companyData.shareholding_pattern = {
    quarterly: extractTableData('#shareholding #quarterly-shp table.data-table'),
    yearly: extractTableData('#shareholding #yearly-shp table.data-table')
  };


  // Documents Section
  companyData.documents = {
    announcements: [],
    annual_reports: [],
    credit_ratings: [],
    concalls: []
  }; // Initialize documents object

  const announcementItems = document.querySelectorAll('#documents .documents .documents:nth-child(1) .list-links li');
  announcementItems.forEach(item => {
    const link = item.querySelector('a');
    const descriptionElement = item.querySelector('div.ink-600.smaller');
    companyData.documents.announcements.push({
      title: link ? link.textContent.trim().split('-')[0].trim() : 'N/A',
      link: link ? (link as unknown as HTMLAnchorElement).href : 'N/A',
      description: descriptionElement ? descriptionElement.textContent.trim() : 'N/A'
    });
  });

  const annualReportItems = document.querySelectorAll('#documents .documents.annual-reports .list-links li a');
  annualReportItems.forEach(link => {
    const sourceElement = link.querySelector('div.ink-600.smaller');
    companyData.documents.annual_reports.push({
      title: link.textContent.trim(),
      link: (link as unknown as HTMLAnchorElement).href,
      source: sourceElement ? sourceElement.textContent.trim() : 'N/A'
    });
  });

  const creditRatingItems = document.querySelectorAll('#documents .documents.credit-ratings .list-links li a');
  creditRatingItems.forEach(link => {
    const sourceElement = link.querySelector('div.ink-600.smaller');
    companyData.documents.credit_ratings.push({
      title: link.textContent.trim(),
      link: (link as unknown as HTMLAnchorElement).href,
      source: sourceElement ? sourceElement.textContent.trim() : 'N/A'
    });
  });

  const concallItems = document.querySelectorAll('#documents .documents.concalls .show-more-box > .list-links > li');
  concallItems.forEach(item => {
    const dateElement = item.querySelector('div.ink-600.font-size-15.font-weight-500.nowrap');
    const links = item.querySelectorAll('a.concall-link');
    companyData.documents.concalls.push({
      date: dateElement ? dateElement.textContent.trim() : 'N/A',
      transcript_link: links[0] ? (links[0] as unknown as HTMLAnchorElement).href : 'N/A',
      notes_link: links[1] ? (links[1].hasAttribute('href') ? (links[1] as unknown as HTMLAnchorElement).href : 'N/A') : 'N/A',
      ppt_link: links[2] ? (links[2].hasAttribute('href') ? (links[2] as unknown as HTMLAnchorElement).href : (links[2].textContent.trim() === 'PPT' ? 'PPT' : 'N/A')) : 'N/A'
    });
  });

  return companyData;
}