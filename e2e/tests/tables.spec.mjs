import { expect, test } from '@playwright/test';
import { owner, watch } from './shared.mjs';
watch(test);
const column = (page, n) => page.locator('#main tr.ant-table-row').evaluateAll((l, k) => l.map((r) => r.children[k].textContent.trim()), n);
const head = (page, name) => page.getByRole('columnheader', { name, exact: true });
const letters = (l) => [...l].sort((a, b) => a.localeCompare(b, 'en'));
const bar = (page) => page.locator('#main .ant-pagination');
async function perPage(page, n) { await page.getByRole('combobox', { name: 'Rows on a page' }).click(); await page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({ hasText: new RegExp(`^${n} `) }).click(); }

test('long list: sorted by the server over all pages, page by page, rows on a page are remembered', async ({ page }) => {
  await owner(page); await page.goto('/patients'); await expect(page.locator('.tally')).toContainText('in total'); await perPage(page, 50); await expect(page.locator('#main tr.ant-table-row')).not.toHaveCount(0);
  await head(page, 'Name').click(); await expect(head(page, 'Name')).toHaveAttribute('aria-sort', 'ascending'); await expect(async () => { const l = await column(page, 1); expect(l.length).toBeGreaterThan(10); expect(l).toEqual(letters(l)); }).toPass(); const all = await column(page, 1);
  await perPage(page, 10); await expect(page.locator('#main tr.ant-table-row')).toHaveCount(10); await expect(bar(page)).toContainText('1 to 10 of'); expect(await column(page, 1)).toEqual(all.slice(0, 10)); await bar(page).getByRole('listitem', { name: '2', exact: true }).click(); await expect(bar(page)).toContainText('11 to'); await expect(async () => expect(await column(page, 1)).toEqual(all.slice(10, 20))).toPass();
  await head(page, 'Name').focus(); await page.keyboard.press('Enter'); await expect(head(page, 'Name')).toHaveAttribute('aria-sort', 'descending'); await expect(bar(page)).toContainText('1 to 10 of'); await expect(async () => expect((await column(page, 1))[0]).toBe(all.at(-1))).toPass();
  await head(page, 'Name').click(); await expect(head(page, 'Name')).not.toHaveAttribute('aria-sort', /ending/); await page.reload(); await expect(page.locator('#main tr.ant-table-row')).toHaveCount(10);
});
test('short list: sorted in the panel; numbers by size', async ({ page }) => {
  await owner(page); await page.goto('/departments'); await expect(page.locator('#main tr.ant-table-row').first()).toBeVisible(); await head(page, 'Name').click(); const l = await column(page, 1); expect(l).toEqual(letters(l));
  await head(page, 'Staff').click(); await head(page, 'Staff').click(); const n = (await column(page, 4)).map(Number); expect(n).toEqual([...n].sort((a, b) => b - a));
});
test('tools: find, hide a column, low rows, back to the usual order; arrow keys walk through the rows', async ({ page }) => {
  await owner(page); await page.goto('/departments'); const rows = page.locator('#main tr.ant-table-row'); await expect(rows.first()).toBeVisible(); const all = await rows.count(); await page.getByLabel('Find in this list').fill('PHARM'); await expect(rows).toHaveCount(1); await expect(page.locator('.tally')).toHaveText(`1 of ${all}`); await page.getByLabel('Find in this list').fill('zzz'); await expect(page.getByText('Nothing matches. Try another word.')).toBeVisible(); await page.getByLabel('Find in this list').fill(''); await expect(rows).toHaveCount(all);
  await page.getByRole('button', { name: 'Columns' }).click(); await page.getByRole('checkbox', { name: 'Phone' }).uncheck(); await expect(head(page, 'Phone')).toHaveCount(0); await page.keyboard.press('Escape'); await page.getByRole('button', { name: 'Low rows' }).click(); await page.reload(); await expect(rows).toHaveCount(all); await expect(head(page, 'Phone')).toHaveCount(0); await expect(page.locator('#main .grid.low')).toHaveCount(1); await page.getByRole('button', { name: 'Columns, 1 hidden' }).click(); await page.getByRole('button', { name: 'Show all columns' }).click(); await expect(head(page, 'Phone')).toHaveCount(1); await page.keyboard.press('Escape');
  await page.goto('/patients'); await expect(rows.first()).toBeVisible(); const usual = await column(page, 0); await head(page, 'Name').click(); await expect(page.getByText('Sorted by Name')).toBeVisible(); await page.getByRole('button', { name: 'Back to the usual order' }).click(); await expect(async () => expect(await column(page, 0)).toEqual(usual)).toPass(); await rows.first().focus(); await page.keyboard.press('ArrowDown'); await expect(rows.nth(1)).toBeFocused(); await page.keyboard.press('Enter'); await expect(page).toHaveURL(/patients\/.+/);
});
test('every sortable column of every list page answers without an error', async ({ page }) => {
  test.setTimeout(240_000); await owner(page);
  for (const p of ['patients', 'appointments', 'admissions', 'ambulance', 'lab', 'pharmacy', 'billing', 'insurance', 'staff', 'attendance', 'employees', 'messages', 'feedback', 'departments', 'services', 'doctors', 'accounts', 'website', 'backups', 'audit', 'server-log', 'notifications', 'me']) {
    await page.goto(`/${p}`); await page.waitForLoadState('networkidle'); const heads = page.locator('#main th.ant-table-column-has-sorters'); const count = await heads.count();
    for (let i = 0; i < count; i++) { await heads.nth(i).click(); await page.waitForLoadState('networkidle'); await expect(page.locator('#main .ant-alert-error'), `${p} ${i}`).toHaveCount(0); }
  }
});
