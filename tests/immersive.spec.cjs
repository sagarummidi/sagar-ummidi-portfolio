const { test, expect } = require('@playwright/test');

test('four environments update the exhibit and keep projects discoverable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto('http://127.0.0.1:4173/convergence.html');
  await expect(page.getByRole('heading', { name: /Systems in convergence/i })).toBeVisible();
  await expect(page.locator('[data-world="ai"]')).toHaveAttribute('aria-pressed', 'true');
  const cases = [
    ['space', /A wider/i, 'SPHEREx Explorer'],
    ['engineering', /Ideas meet/i, 'Remote-Controlled Wheelchair'],
    ['creative', /Make room/i, 'Thodu Child Safety'],
    ['ai', /Intelligence/i, 'PocketPal / Needle 3']
  ];
  for (const [key, heading, project] of cases) {
    await page.locator('[data-world="' + key + '"]').click();
    await expect(page.locator('[data-world="' + key + '"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#exhibit-heading')).toContainText(heading);
    await expect(page.locator('#project-list')).toContainText(project);
  }
  await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
});

test('mobile layout avoids horizontal overflow and preserves non-WebGL content', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4173/convergence.html');
  await expect(page.locator('[data-world="space"]')).toBeVisible();
  const dimensions = await page.locator('[data-world]').count();
  expect(dimensions).toBe(4);
  const widths = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth
  }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
  await page.locator('[data-world="engineering"]').click();
  await expect(page.locator('#project-list')).toContainText('Mining Lorry Safety');
  await expect(page.locator('#project-list')).toContainText('AC Bulb Brightness Controller');
});
