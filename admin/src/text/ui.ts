/** Every text of src/ui.tsx. Change the words here; the names on the left stay. */
import type { Part } from './common';
export const TEXT = {
  hrManager: 'HR manager',
  months: (value: Part) => `${value} months`,
  years: (value: Part) => `${value} years`,
  patient: (name: Part, uhid: Part) => `Patient ${name}, ${uhid}`,
  ageEstimated: ' (age estimated)',
  severeAllergy: 'Severe allergy',
};
