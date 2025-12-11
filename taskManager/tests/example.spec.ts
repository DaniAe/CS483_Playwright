import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole('heading', { name: 'Installation' })
  ).toBeVisible();
});

test.beforeEach(async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/taskManager/index.html');
});

test('happy path: add, mark done, remove', async ({ page }) => {
  await page.getByPlaceholder('Enter a task').fill('Buy milk');
  await page.getByRole('button', { name: 'Add Task' }).click();

  await expect(page.getByText('Buy milk')).toBeVisible();

  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.getByText('✔️ Buy milk')).toBeVisible();

  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('Buy milk')).not.toBeVisible();
});

test('negative test: adding an empty task should show alert (black-box)', async ({
  page,
}) => {
  page.on('dialog', (dialog) => dialog.accept());

  await page.getByRole('button', { name: 'Add Task' }).click();

  await expect(page.getByRole('list')).toBeEmpty();
});

test('boundary: adding whitespace-only task should not add', async ({
  page,
}) => {
  page.on('dialog', (dialog) => dialog.accept());

  await page.getByPlaceholder('Enter a task').fill('   ');
  await page.getByRole('button', { name: 'Add Task' }).click();

  await expect(page.getByRole('list')).toBeEmpty();
});

test('repeated action: marking a task done twice should still show one done state', async ({
  page,
}) => {
  await page.getByPlaceholder('Enter a task').fill('Laundry');
  await page.getByRole('button', { name: 'Add Task' }).click();

  const doneBtn = page.getByRole('button', { name: 'Done' });

  await doneBtn.click();
  await doneBtn.click();

  await expect(page.getByText('✔️ Laundry')).toBeVisible();
});

test('stress: rapid clicking add creates multiple tasks (black-box discovery)', async ({
  page,
}) => {
  const input = page.getByPlaceholder('Enter a task');

  await input.fill('Task');

  const addBtn = page.getByRole('button', { name: 'Add Task' });

  await Promise.all([addBtn.click(), addBtn.click()]);

  await expect(page.getByText('Task')).toHaveCount(2);
});
