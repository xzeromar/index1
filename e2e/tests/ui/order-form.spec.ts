
import { test, expect } from '@playwright/test';

test.describe('Order Form UI', () => {

  test('user can place a valid order', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Customer ID').fill('202310570');
    await page.getByLabel('Quantity').fill('2');
    await page.getByLabel('Unit price').fill('30');

    await page.getByRole('button', {
      name: 'Place order'
    }).click();

    await expect(page.locator('#result'))
      .toContainText('PAID');
  });

  test('user sees error for invalid quantity', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Customer ID').fill('STUDENT_ID');
    await page.getByLabel('Quantity').fill('-1');
    await page.getByLabel('Unit price').fill('30');

    await page.getByRole('button', {
      name: 'Place order'
    }).click();

    await expect(page.locator('#result'))
      .toContainText('Request rejected');
  });

});

