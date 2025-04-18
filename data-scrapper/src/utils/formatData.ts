import type { CompanyDataNew, CompanyDataOld } from "./type";

function cleanString(valueStr: string): string {
  if (typeof valueStr !== 'string') {
      return String(valueStr);
  }
  return valueStr.replace(/[\n\r]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\s\+$/, ''); // Remove " +" from the end of the string
}


function processValue(valueStr: string): { value: number | string, unit: string } {
  if (typeof valueStr !== 'string') {
    return { value: valueStr, unit: "" }; // Return as is if not a string
  }

  let unit = "";
  let cleanedValue = valueStr.trim();
  cleanedValue = cleanedValue.replace(/[\n\r]/g, '').trim(); // Remove newlines and trim again


  if (cleanedValue.startsWith('₹')) {
    cleanedValue = cleanedValue.substring(1).trim();
    unit = '₹';
  }

  if (cleanedValue.endsWith('%')) {
    unit = '%' + unit;
    cleanedValue = cleanedValue.slice(0, -1).trim();
  } else if (cleanedValue.endsWith('Cr.')) {
    unit = '₹ Cr.';
    cleanedValue = cleanedValue.slice(0, -3).trim();
  }


  cleanedValue = cleanedValue.replace(/,/g, ''); // Remove commas

  if (cleanedValue.includes('/')) { // Handle cases like "₹ 1,609 / 1,156" but processValue should not handle this directly.
    return { value: cleanedValue, unit: unit }; // Return original string for complex values, handled in keyRatio processing
  }


  const numValue = Number(cleanedValue);
  if (!isNaN(numValue)) {
    return { value: numValue, unit: unit.trim() };
  } else if (cleanedValue.toUpperCase() === 'N/A' || cleanedValue === '') {
    return { value: cleanedValue, unit: "" };
  } else {
    return { value: cleanedValue, unit: unit.trim() }; // Return string if not a number after cleaning
  }
}


export function formatCompanyReport(oldData: CompanyDataOld): CompanyDataNew {
  const newData: CompanyDataNew = { ...oldData } as any; // Type assertion for easier manipulation

  // Company Name
  newData.company_name = cleanString(oldData.company_name);

  // Current Price
  const currentPriceValue = processValue(oldData.current_price.value);
  newData.current_price = {
    value: currentPriceValue.value,
    unit: currentPriceValue.unit,
    change: cleanString(oldData.current_price.change)
  };

  // Key Ratios
  newData.key_ratios = [];
  oldData.key_ratios.forEach(ratio => {
    if (ratio.name === 'High / Low') {
      const [highStr, lowStr] = ratio.value.split('/').map(s => s.trim());
      const highValue = processValue(highStr.replace('₹', '').trim());
      const lowValue = processValue(lowStr.replace('₹', '').trim());
      newData.key_ratios.push({ name: 'High', value: highValue.value, unit: highValue.unit });
      newData.key_ratios.push({ name: 'Low', value: lowValue.value, unit: lowValue.unit });
    } else {
      const processedValue = processValue(ratio.value);
      newData.key_ratios.push({ name: ratio.name, value: processedValue.value, unit: processedValue.unit });
    }
  });

  // About and Key Points
  newData.about = cleanString(oldData.about);
  newData.key_points = cleanString(oldData.key_points);

    // Pros and Cons
    newData.pros_cons.pros = oldData.pros_cons.pros.map(cleanString);
    newData.pros_cons.cons = oldData.pros_cons.cons.map(cleanString);

    // Peer Comparison - benchmarks, sector, industry are assumed to be fine as they are.

  // Quarterly Results
  if (oldData.quarterly_results) {
    newData.quarterly_results = { ...oldData.quarterly_results } as any;
    if (oldData.quarterly_results.data) {
        newData.quarterly_results.data = oldData.quarterly_results.data.map(item => ({
            ...item,
            name: cleanString(item.name),
            values: item.values.map(val => processValue(val).value)
        }));
    }
  }

  // Profit & Loss
  if (oldData.profit_loss) {
    newData.profit_loss = { ...oldData.profit_loss } as any;
    newData.profit_loss.data = oldData.profit_loss.data.map(item => ({
      ...item,
      name: cleanString(item.name),
      values: item.values.map(val => processValue(val).value)
    }));
  }

    // Balance Sheet
  if (oldData.balance_sheet) {
    newData.balance_sheet = { ...oldData.balance_sheet } as any;
    newData.balance_sheet.data = oldData.balance_sheet.data.map(item => ({
      ...item,
      name: cleanString(item.name),
      values: item.values.map(val => processValue(val).value)
    }));
  }

    // Cash Flow
  if (oldData.cash_flow) {
    newData.cash_flow = { ...oldData.cash_flow } as any;
    newData.cash_flow.data = oldData.cash_flow.data.map(item => ({
      ...item,
      name: cleanString(item.name),
      values: item.values.map(val => processValue(val).value)
    }));
  }

    // Ratios Table
  if (oldData.ratios_table) {
    newData.ratios_table = { ...oldData.ratios_table } as any;
    newData.ratios_table.data = oldData.ratios_table.data.map(item => ({
      ...item,
      name: cleanString(item.name),
      values: item.values.map(val => processValue(val).value)
    }));
  }

  // Shareholding Pattern - Quarterly
  if (oldData.shareholding_pattern?.quarterly) {
    newData.shareholding_pattern = { ...oldData.shareholding_pattern } as any;
    newData.shareholding_pattern.quarterly.data = oldData.shareholding_pattern.quarterly.data.map(item => ({
      ...item,
      name: cleanString(item.name),
      values: item.values.map(val => processValue(val).value)
    }));
  }
    // Shareholding Pattern - Yearly
  if (oldData.shareholding_pattern?.yearly) {
    newData.shareholding_pattern.yearly.data = oldData.shareholding_pattern.yearly.data.map(item => ({
      ...item,
      name: cleanString(item.name),
      values: item.values.map(val => processValue(val).value)
    }));
  }

  // Documents
  newData.documents.annual_reports = oldData.documents.annual_reports.map(report => ({
    title: cleanString(report.title),
    source: cleanString(report.source)
  }));
  newData.documents.credit_ratings = oldData.documents.credit_ratings.map(rating => ({
    title: cleanString(rating.title),
    source: cleanString(rating.source)
  }));
  newData.documents.concalls = oldData.documents.concalls.map(concall => {
    const updatedConcall: any = { date: cleanString(concall.date) }; // date is string anyway, but cleaning for consistency
    if (concall.notes_link) {
      updatedConcall.notes_link = cleanString(concall.notes_link);
    }
    if (concall.ppt_link) {
      updatedConcall.ppt_link = cleanString(concall.ppt_link);
    }
    return updatedConcall;
  });


  return newData;
}