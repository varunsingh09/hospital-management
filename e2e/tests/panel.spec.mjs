import { expect, test } from '@playwright/test';
import { button, done, logIn, modal, owner, pick, watch } from './shared.mjs';
watch(test);

test('owner: wrong password, login, every page, department, staff, role, settings, audit log', async ({ page }) => {
  await logIn(page, process.env.ADMIN_EMAIL, 'wrong'); await expect(page.getByText('Wrong email or password')).toBeVisible();
  await owner(page); await page.reload(); await expect(page.getByText('New patients per day')).toBeVisible();
  for (const p of ['patients', 'departments', 'staff', 'roles', 'settings', 'audit', 'server-log', 'me', '']) { await page.goto(`/${p}`); await expect(page.locator('h2').first()).toBeVisible(); await expect(page.locator('.ant-spin-spinning, .ant-skeleton, .ant-alert-error'), p).toHaveCount(0); }
  await page.goto('/departments'); await button(page, 'Add department').click(); await modal(page).locator('#code').fill('neur'); await modal(page).locator('#name').fill('Neurology'); await button(modal(page), 'Add department').click(); await done(page, 'Department added'); await expect(page.getByRole('cell', { name: 'NEUR', exact: true })).toBeVisible();
  await page.getByRole('switch', { name: 'Neurology open' }).click(); await done(page, 'Department closed');
  await page.goto('/staff'); await button(page, 'Add staff member').click(); const m = modal(page); await m.locator('#name').fill('Ritu Das'); await pick(page, m.locator('#role'), 'Nurse'); await m.locator('#email').fill('ritu@test.local'); await m.locator('#password').fill('a first password'); await button(m, 'Add staff member').click(); await done(page, 'Login created');
  const row = page.getByRole('row').filter({ hasText: 'ritu@test.local' }); await button(row, 'Suspend').click(); await button(page.locator('.ant-popover:visible'), 'Suspend').click(); await done(page, 'Suspended'); await expect(row.getByText('Suspended')).toBeVisible();
  await page.goto('/roles'); await pick(page, page.getByRole('combobox', { name: 'Role' }), 'Pharmacist'); const box = page.getByRole('checkbox').nth(1); await expect(box).toBeEnabled(); await box.click(); await button(page, 'Save changes').click(); await done(page, 'Pharmacist changed'); await box.click(); await button(page, 'Save changes').click(); await expect(page.getByText('Not saved yet')).toHaveCount(0);
  await page.goto('/settings'); await page.locator('#gstin').fill('nonsense'); await button(page, 'Save settings').click(); await expect(page.getByText('This is not a valid GSTIN')).toBeVisible(); await page.locator('#gstin').fill(''); await page.locator('#phone').fill('+91 80 1111 1111'); await button(page, 'Save settings').click(); await done(page, 'Settings saved');
  await page.goto('/audit'); await expect(page.getByRole('cell', { name: 'Settings change' }).first()).toBeVisible();
  await page.goto('/server-log'); await expect(page.getByText('/api/v1/settings 200').first()).toBeVisible(); await pick(page, page.getByRole('combobox', { name: 'Level' }), 'Warnings and errors'); await expect(page.getByText('/api/v1/auth/staff/login 401').first()).toBeVisible(); await expect(page.getByText('/api/v1/settings 200')).toHaveCount(0);
  await button(page, 'Log out').click(); await expect(button(page, 'Log in')).toBeVisible(); await page.goBack(); await expect(button(page, 'Log in')).toBeVisible();
});

test('reception registers, sees the duplicate warning; doctor writes the medical part; the owner sees who opened it', async ({ page }) => {
  const pass = process.env.TEST_STAFF_PASSWORD; await logIn(page, 'reception@test.local', pass);
  await expect(page.getByRole('heading', { name: 'Patients' })).toBeVisible(); await expect(page.getByRole('menuitem')).toHaveCount(2); await page.goto('/staff'); await expect(page.getByRole('heading', { name: 'Patients' })).toBeVisible();
  const register = async (name) => { await button(page, 'Register patient').click(); const m = modal(page); await m.locator('#name').fill(name); await pick(page, m.locator('#gender'), 'Female'); await m.locator('#mobile').fill('9812345678'); await m.getByText('Only the age').click(); await m.locator('#age').fill('34'); return m; };
  let m = await register('Sunita Bose'); await button(m, 'Register').click(); await expect(m.getByText("Registration needs the patient's consent")).toBeVisible(); await m.getByRole('checkbox').check(); await button(m, 'Register').click(); await done(page, 'Registered with UHID');
  const band = page.locator('.wristband'); await expect(band).toContainText('Sunita Bose'); await expect(band).toContainText('34 years (age estimated)'); const url = page.url(); await expect(page.getByRole('tab', { name: 'Medical' })).toHaveCount(0);
  await button(page, 'Edit').click(); await modal(page).locator('#address_city').fill('Tumakuru'); await button(modal(page), 'Save changes').click(); await done(page, 'Changes saved'); await expect(page.getByText('Tumakuru')).toBeVisible();
  await button(page, 'Change care team').click(); await pick(page, modal(page).getByRole('combobox'), 'Dr Arjun Iyer'); await page.keyboard.press('Escape').catch(() => {}); if (!(await modal(page).isVisible())) throw new Error('closed'); await button(modal(page), 'Save care team').click(); await done(page, 'Care team saved');
  await page.goto('/patients'); m = await register('Sunita B'); await m.getByRole('checkbox').check(); await button(m, 'Register').click(); await expect(page.getByText('Is this patient registered already?')).toBeVisible(); await button(modal(page), 'Open').click(); await expect(band).toContainText('Sunita Bose');
  await page.goto('/patients'); await page.getByLabel('Search patients').fill('98123'); await expect(page.locator('tr.ant-table-row')).toHaveCount(1); await page.getByLabel('Search patients').fill('nobody at all'); await expect(page.getByText('No patient matches your search')).toBeVisible(); await button(page, 'Clear filters').click(); await expect(page.locator('tr.ant-table-row')).toHaveCount(13);
  await button(page, 'Log out').click();

  await logIn(page, 'doctor@test.local', pass); await expect(page.getByRole('heading', { name: 'Patients' })).toBeVisible(); await page.goto(url); await page.getByRole('tab', { name: 'Medical' }).click(); await button(page, 'Add').click(); m = modal(page); await button(m, 'plus Add allergy').click(); await m.getByPlaceholder('Penicillin').fill('Latex'); await pick(page, m.locator('#allergies_0_severity'), 'Severe'); await button(m, 'Save new version').click(); await done(page, 'Saved as a new version'); await expect(band.getByRole('alert')).toContainText('Latex');
  await button(page, 'Log out').click();
  await logIn(page, 'doctor2@test.local', pass); await expect(page.getByRole('heading', { name: 'Patients' })).toBeVisible(); await page.goto(url); await page.getByRole('tab', { name: 'Medical' }).click(); await expect(band.getByRole('alert')).toHaveCount(0); await page.locator('#reason').fill('Unconscious in casualty'); await button(page, 'Open in an emergency').click(); await expect(band.getByRole('alert')).toContainText('Latex'); await button(page, 'Log out').click();
  await owner(page); await page.goto(url); await page.getByRole('tab', { name: 'Who opened this record' }).click(); await expect(page.getByText('Emergency access to the medical part')).toBeVisible(); await expect(page.getByRole('cell', { name: 'Unconscious in casualty' })).toBeVisible();
});

test('fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await logIn(page, 'reception@test.local', process.env.TEST_STAFF_PASSWORD); await page.locator('tr.ant-table-row').first().click(); await expect(page.locator('.wristband')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
