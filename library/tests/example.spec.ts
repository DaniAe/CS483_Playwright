import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await page.getByRole('link', { name: 'Get started' }).click();

  await expect(
    page.getByRole('heading', { name: 'Installation' })
  ).toBeVisible();
});

test('loads initial books', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/library/index.html');

  const books = page.locator('.book');
  await expect(books).toHaveCount(2);
});

test('can check out a book', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/library/index.html');

  const firstBtn = page.locator('.book button').first();
  await expect(firstBtn).toHaveText('Check Out');

  await firstBtn.click();
  await expect(firstBtn).toHaveText('Return');
});

test('can return a book', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/library/index.html');

  const firstBtn = page.locator('.book button').first();

  await firstBtn.click();
  await expect(firstBtn).toHaveText('Return');

  await firstBtn.click();
  await expect(firstBtn).toHaveText('Check Out');
});

test('can add a new book', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/library/index.html');

  await page.getByPlaceholder('Title').fill('My Book');
  await page.getByPlaceholder('Author').fill('Me');
  await page.getByText('Add').click();

  const books = page.locator('.book');
  await expect(books).toHaveCount(3);
  await expect(books.last()).toContainText('My Book');
});
