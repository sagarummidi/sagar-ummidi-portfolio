const { test, expect } = require('@playwright/test');

test('desktop filters, four-field navigation, and project dialog work', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.locator('.project:visible')).toHaveCount(11);
  await page.locator('[data-filter="space"]').click();
  const spaceCount = await page.locator('.project:visible').count();
  expect(spaceCount).toBeGreaterThan(0);
  expect(spaceCount).toBeLessThan(11);
  await expect(page.locator('#filterStatus')).toContainText(`Showing ${spaceCount} projects`);

  for (const dimension of ['space', 'engineering', 'creative', 'ai']) {
    await page.locator(`[data-dimension="${dimension}"]`).click();
    await expect(page.locator(`[data-dimension="${dimension}"]`)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator(`[data-filter="${dimension}"]`)).toHaveAttribute('aria-pressed', 'true');
    const visible = await page.locator('.project:visible').count();
    expect(visible).toBeGreaterThan(0);
    expect(visible).toBeLessThan(11);
  }
  await page.locator('[data-dimension="ai"]').click();
  await expect(page.locator('[data-filter="ai"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.project:visible')).toHaveCount(await page.locator('.project[data-category="ai"]').count());

  const firstCard = page.locator('.project:visible').first();
  const details = firstCard.locator('.details');
  await details.click();
  await expect(page.locator('#dialog')).toHaveAttribute('aria-hidden', 'false');
  await expect(page.locator('#dialogTitle')).not.toBeEmpty();
  await expect(page.locator('#dialogClose')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#dialogClose')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#dialogClose')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#dialog')).toHaveAttribute('aria-hidden', 'true');
  await expect(details).toBeFocused();
});

test('mobile layout keeps navigation usable without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('nav a[href="#work"]')).toBeVisible();
  await expect(page.locator('nav a[href="#about"]')).toBeVisible();
  await expect(page.locator('nav a[href="#contact"]')).toBeVisible();
  await expect(page.locator('[data-dimension="ai"]')).toBeVisible();
  const dimensions = await page.locator('[data-dimension]').count();
  expect(dimensions).toBe(4);
  const widths = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth
  }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
});
