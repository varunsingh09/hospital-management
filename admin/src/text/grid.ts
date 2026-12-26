/** Every text of src/grid.tsx. Change the words here; the names on the left stay. */
import type { Part } from './common';
export const TEXT = {
  rows: 'rows',
  rowsOnAPage: 'Rows on a page',
  inTotal: (total: Part) => `${total} in total`,
  toOf: (from: Part, to: Part, total: Part) => `${from} to ${to} of ${total}`,
};
