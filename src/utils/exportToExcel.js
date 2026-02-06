import * as XLSX from 'xlsx';

/**
 * Export expenses (and optional income) to Excel.
 * @param {Array} expenses - List of expense objects with category names resolved
 * @param {Array} categories - Category list for reference
 * @param {string} filename - Optional filename
 */
export function exportExpensesToExcel(expenses, categories = [], filename = 'expenses') {
  const headers = ['Date', 'Description', 'Category', 'Amount', 'Created'];
  const rows = expenses.map(e => [
    e.date,
    e.description || '',
    e.category?.name || 'Unknown',
    Number(e.amount),
    e.createdAt ? new Date(e.createdAt).toLocaleString() : '',
  ]);
  const data = [headers, ...rows];
  const ws = XLSX.utils.aoa_to_sheet(data);
  const colWidths = [{ wch: 12 }, { wch: 30 }, { wch: 18 }, { wch: 12 }, { wch: 20 }];
  ws['!cols'] = colWidths;
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Expenses');
  const date = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `${filename}-${date}.xlsx`);
}
