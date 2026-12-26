/** Every text of src/format.ts. Change the words here; the names on the left stay. */
import type { Part } from './common';
export const TEXT = {
  tomorrow: 'Tomorrow',
  months: (months: Part) => `${months} months`,
  years: (value: Part) => `${value} years`,
  am: 'am',
  pm: 'pm',
};
