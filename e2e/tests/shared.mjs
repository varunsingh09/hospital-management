import { expect } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
process.loadEnvFile('../.env.example');
const { totp, currentStep } = await import(pathToFileURL(createRequire(import.meta.url).resolve('../../backend/dist/src/common/crypto.js')).href);
export const button = (root, name) => root.getByRole('button', { name: new RegExp(`^(loading )?${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }); // Ant Design leaves an invisible "loading" behind
export const modal = (page) => page.locator('.ant-modal:visible').last();
export const done = (page, text) => expect(page.locator('.ant-message').getByText(text).last()).toBeVisible();
export const pick = (page, select, text) => expect(async () => { const o = page.locator('.ant-select-item-option:visible').filter({ hasText: text }).first(); if (!(await o.isVisible())) { await select.click({ timeout: 2000 }); if (await select.isEditable().catch(() => false)) await select.fill(text); } await o.click({ timeout: 2000 }); }).toPass();
/** Every role begins on the start page. */
export const inside = (page) => expect(page.getByRole('heading', { name: /^Good (morning|afternoon|evening), / })).toBeVisible();
export let problems;
/** Every error or warning in the browser fails the test. */
export function watch(test) {
  test.beforeEach(({ page }) => { problems = []; page.on('pageerror', (e) => problems.push(String(e))); page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !m.text().includes('Failed to load resource')) problems.push(m.text()); }); });
  test.afterEach(() => expect(problems).toEqual([]));
}
export async function logIn(page, email, password) { await page.goto('/'); await page.locator('#email').fill(email); await page.locator('#password').fill(password); await button(page, 'Log in').click(); }
export async function owner(page) {
  await logIn(page, process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD); const code = page.locator('#code'); const figures = page.getByText('New patients per day'); await expect(code.or(figures)).toBeVisible();
  if (await code.isVisible()) {
    if (await page.getByText('Or type this key').isVisible()) { owner.secret = await page.locator('main b').textContent(); await code.fill(totp(owner.secret, currentStep())); await button(page, 'Continue').click(); owner.codes = (await page.locator('.codes').innerText()).split(/\s+/).filter(Boolean); expect(owner.codes).toHaveLength(8); writeFileSync('test-results/secret.json', JSON.stringify(owner.secret)); writeFileSync('test-results/codes.json', JSON.stringify(owner.codes)); await button(page, 'I have saved the codes').click(); }
    else { const codes = JSON.parse(readFileSync('test-results/codes.json', 'utf8')); const own = JSON.parse(readFileSync('test-results/secret.json', 'utf8')); // eight recovery codes, then the authenticator; each of its codes works once
      if (!codes.length) { if (owner.step === currentStep()) await page.waitForTimeout(31_000 - (Date.now() % 30_000)); owner.step = currentStep(); } await code.fill(codes.pop() ?? totp(own, currentStep())); writeFileSync('test-results/codes.json', JSON.stringify(codes)); await button(page, 'Continue').click(); }
  }
  await expect(figures).toBeVisible();
}

