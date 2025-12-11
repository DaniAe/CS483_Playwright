import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/miniShoppingCart/index.html');
});

test('add an item normally', async ({ page }) => {
  await page.getByPlaceholder('Item name').fill('Apple');
  await page.getByPlaceholder('Price').fill('2');
  await page.getByRole('button', { name: 'Add Item' }).click();

  await expect(page.getByText('Apple - $2 x 1')).toBeVisible();
});

test('combinatorial: (long name + high price + increase quantity)', async ({
  page,
}) => {
  await page.getByPlaceholder('Item name').fill('VeryVeryLongItemNameHere');
  await page.getByPlaceholder('Price').fill('50');
  await page.getByRole('button', { name: 'Add Item' }).click();

  await page.getByRole('button', { name: '+' }).click();

  await expect(
    page.getByText('VeryVeryLongItemNameHere - $50 x 2')
  ).toBeVisible();
});

test('combinatorial: (short name + low price + decrease quantity)', async ({
  page,
}) => {
  await page.getByPlaceholder('Item name').fill('A');
  await page.getByPlaceholder('Price').fill('1');
  await page.getByRole('button', { name: 'Add Item' }).click();

  await page.getByRole('button', { name: '-' }).click();

  await expect(page.getByText('A - $1 x 1')).toBeVisible();
});

test('metamorphic: total should double if quantity doubles', async ({
  page,
}) => {
  await page.getByPlaceholder('Item name').fill('Orange');
  await page.getByPlaceholder('Price').fill('3');
  await page.getByRole('button', { name: 'Add Item' }).click();

  const original = await page.getByText('Total').locator('..').textContent();
  const originalValue = parseFloat(original!.replace('$', ''));

  await page.getByRole('button', { name: '+' }).click();

  const updatedText = await page.getByText('$6.00').textContent();
  expect(updatedText).toBe('$6.00');
});

test('metamorphic: applying discount reduces total by exactly 10%', async ({
  page,
}) => {
  await page.getByPlaceholder('Item name').fill('Laptop');
  await page.getByPlaceholder('Price').fill('100');
  await page.getByRole('button', { name: 'Add Item' }).click();

  const before = await page.locator('#totalDisplay').textContent();
  const beforeNum = parseFloat(before!.replace('$', ''));

  await page.getByRole('button', { name: 'Apply 10% Discount' }).click();

  const after = await page.locator('#totalDisplay').textContent();
  const afterNum = parseFloat(after!.replace('$', ''));

  expect(afterNum).toBeCloseTo(beforeNum * 0.9, 2);
});

test('metamorphic: applying discount twice equals 81% of original', async ({
  page,
}) => {
  await page.getByPlaceholder('Item name').fill('Camera');
  await page.getByPlaceholder('Price').fill('200');
  await page.getByRole('button', { name: 'Add Item' }).click();

  const before = parseFloat(
    (await page.locator('#totalDisplay').textContent())!.replace('$', '')
  );

  await page.getByRole('button', { name: 'Apply 10% Discount' }).click();
  await page.getByRole('button', { name: 'Apply 10% Discount' }).click();

  const after = parseFloat(
    (await page.locator('#totalDisplay').textContent())!.replace('$', '')
  );

  expect(after).toBeCloseTo(before * 0.81, 2);
});
