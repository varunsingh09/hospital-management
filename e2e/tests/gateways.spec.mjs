import { expect, test } from '@playwright/test';
import { button, done, modal, owner, watch } from './shared.mjs';
watch(test);
test('online payments: switch off and on, wrong keys are not saved', async ({ page }) => {
  await owner(page); await page.goto('/payment-gateways'); const card = (name) => page.locator('section.gateway').filter({ has: page.getByRole('heading', { name }) }); await expect(page.getByText('Patients can pay their bills with: Test payment')).toBeVisible(); await expect(card('Razorpay')).toContainText('Not connected');
  await page.getByRole('switch', { name: 'Test payment on' }).click(); await done(page, 'Test payment is off'); await expect(page.getByText('Patients cannot pay online')).toBeVisible(); await page.getByRole('switch', { name: 'Test payment on' }).click(); await done(page, 'Test payment is on');
  await button(card('Razorpay'), 'Connect').click(); const m = modal(page); await button(m, 'Connect').click(); await expect(m.getByText('Enter the key id')).toBeVisible(); await m.locator('#keyId').fill('rzp_test_doesnotexist'); await m.locator('#keySecret').fill('not-a-real-secret'); await m.locator('#password').fill(process.env.ADMIN_PASSWORD); await button(m, 'Connect').click();
  await expect(page.locator('.ant-message-error')).toContainText(/Razorpay (does not accept|cannot be reached)|Razorpay:/, { timeout: 40_000 }); await page.reload(); await expect(card('Razorpay')).toContainText('Not connected');
});
