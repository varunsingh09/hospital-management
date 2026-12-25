/**
 * Compares a medicine with recorded allergies by name and by a few well-known families. It is a safety net, NOT a complete check:
 * it knows neither every medicine nor interactions. The families must be reviewed by a pharmacist before real use.
 */
const FAMILIES: Record<string, string[]> = {
  penicillin: ['penicillin', 'amoxicillin', 'amoxycillin', 'ampicillin', 'cloxacillin', 'dicloxacillin', 'flucloxacillin', 'piperacillin', 'benzathine', 'co-amoxiclav', 'augmentin'],
  cephalosporin: ['cephalosporin', 'cefixime', 'ceftriaxone', 'cefuroxime', 'cefalexin', 'cephalexin', 'cefpodoxime', 'cefotaxime', 'cefazolin', 'cefoperazone', 'cefepime'],
  sulfonamide: ['sulfonamide', 'sulpha', 'sulfa', 'sulfamethoxazole', 'co-trimoxazole', 'cotrimoxazole', 'sulfadiazine', 'sulfasalazine'],
  nsaid: ['nsaid', 'aspirin', 'ibuprofen', 'diclofenac', 'naproxen', 'ketorolac', 'aceclofenac', 'mefenamic', 'indomethacin', 'piroxicam', 'etoricoxib', 'nimesulide'],
  macrolide: ['macrolide', 'azithromycin', 'erythromycin', 'clarithromycin', 'roxithromycin'], quinolone: ['quinolone', 'ciprofloxacin', 'levofloxacin', 'ofloxacin', 'norfloxacin', 'moxifloxacin'],
};
export function conflicts(medicine: string, allergies: { substance: string; severity: string }[]) {
  const m = medicine.toLowerCase(); const family = (t: string) => Object.keys(FAMILIES).filter((f) => FAMILIES[f].some((w) => t.includes(w)));
  return allergies.filter(({ substance }) => { const s = substance.toLowerCase().trim(); return (s.length > 2 && (m.includes(s) || s.split(/[^a-z-]+/).some((w) => w.length > 4 && m.includes(w)))) || family(s).some((f) => family(m).includes(f)); });
}
