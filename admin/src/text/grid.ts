/** Every text of src/grid.tsx. Change the words here; the names on the left stay. */
import type { Part } from './common';
export const TEXT = {
  rows: 'rows',
  rowsOnAPage: 'Rows on a page',
  inTotal: (total: Part) => `${total} in total`,
  toOf: (from: Part, to: Part, total: Part) => `${from} to ${to} of ${total}`,
  findInThisList: 'Find in this list',
  found: (found: Part, total: Part) => `${found} of ${total}`,
  nothingFound: 'Nothing matches. Try another word.',
  sortedBy: (column: Part) => `Sorted by ${column}`,
  usualOrder: 'Back to the usual order',
  columns: 'Columns',
  columnsHidden: (count: Part) => `Columns, ${count} hidden`,
  showAll: 'Show all columns',
  lowRows: 'Low rows',
  highRows: 'High rows',
  refresh: 'Load again',
};
