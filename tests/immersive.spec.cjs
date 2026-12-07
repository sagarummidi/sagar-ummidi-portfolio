const { test, expect } = require('@playwright/test');
const fs = require('node:fs');

test('four environments update the exhibit and keep projects discoverable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto('http://127.0.0.1:4173/convergence.html');
  await expect(page.getByRole('heading', { name: /Systems in convergence/i })).toBeVisible();
  await expect(page.locator('[data-world="ai"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#stage')).toHaveAttribute('data-project-hotspots', '3');
  await expect(page.locator('#hotspot-layer .hotspot-button')).toHaveCount(3);
  await expect(page.locator('#hotspot-layer .hotspot-button').first()).toHaveAttribute('aria-label', /Locate PocketPal \/ Needle 3/);
  // The initial server-rendered cards are intentionally lightweight; switching fields hydrates the interactive controls.
  await page.locator('[data-world="space"]').click();
  await page.locator('[data-world="ai"]').click();
  await expect(page.locator('#project-list .project-focus')).toHaveCount(3);
  await expect(page.locator('#project-list .project-focus').first()).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#project-list .project-focus').first()).toHaveText(/Locate in 3D scene/i);
  await expect(page.locator('#project-detail')).toBeVisible();
  await expect(page.locator('#detail-title')).toHaveText('PocketPal / Needle 3');
  await expect(page.locator('#detail-story')).not.toBeEmpty();
  await expect(page.locator('#detail-limits')).not.toBeEmpty();
  await expect.poll(() => page.locator('#stage').getAttribute('data-renderer')).toMatch(/^(threejs|fallback)$/);
  fs.mkdirSync('artifacts', { recursive: true });
  console.log('CONVERGENCE_RENDERER_DESKTOP=' + await page.locator('#stage').getAttribute('data-renderer'));
  if (await page.locator('#stage').getAttribute('data-renderer') === 'threejs') {
    await expect(page.locator('#world-canvas')).toHaveAttribute('data-frame-cap', '45');
    expect(Number(await page.locator('#world-canvas').getAttribute('data-pixel-ratio'))).toBeLessThanOrEqual(1.35);
  }
  await page.waitForTimeout(1200);
  await expect.poll(() => page.locator('#world-canvas').getAttribute('data-project-points')).not.toBeNull();
  const firstNode = await page.evaluate(() => document.querySelector('#world-canvas').dataset.projectPoints.split('|')[0].split(',').map(Number));
  const canvasRect = await page.locator('#world-canvas').boundingBox();
  await page.mouse.click(canvasRect.x + firstNode[0], canvasRect.y + firstNode[1]);
  await expect(page.locator('.project[data-project-index="0"]')).toHaveClass(/is-selected/);
  await expect(page.locator('#interaction-status')).toContainText('Selected');
  // Capture the portfolio's intended core composition, not the close-up state used to test an exhibit.
  await page.locator('#core-return').click();
  await expect(page.locator('#core-return')).toBeHidden();
  await page.waitForTimeout(900);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('#main-title')).toBeInViewport();
  await page.waitForTimeout(100);
  await page.screenshot({ path: 'artifacts/convergence-desktop.png', fullPage: true, animations: 'disabled' });
  if (await page.locator('#stage').getAttribute('data-renderer') === 'threejs') {
    await page.evaluate(() => {
      window.__projectListMutations = 0;
      const observer = new MutationObserver(records => { window.__projectListMutations += records.length; });
      observer.observe(document.querySelector('#project-list'), { childList: true });
      window.__projectListObserver = observer;
    });
    await page.locator('[data-world="space"]').click();
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const mutations = await page.evaluate(() => { window.__projectListObserver.disconnect(); return window.__projectListMutations; });
    expect(mutations).toBe(1);
    await page.locator('[data-world="ai"]').click();
  }
  const cases = [
    ['space', /A wider/i, 'SPHEREx Explorer'],
    ['engineering', /Ideas meet/i, 'Remote-Controlled Wheelchair'],
    ['creative', /Make room/i, 'Thodu Child Safety'],
    ['ai', /Intelligence/i, 'PocketPal / Needle 3']
  ];
  for (const [key, heading, project] of cases) {
    await page.locator('[data-world="' + key + '"]').click();
    await expect(page.locator('[data-world="' + key + '"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#stage')).toHaveAttribute('data-field', key);
    await expect(page.locator('#stage')).toHaveAttribute('data-camera-pose', key);
    await expect(page.locator('#exhibit-heading')).toContainText(heading);
    await expect(page.locator('#project-list')).toContainText(project);
    await expect(page.locator('#detail-title')).toHaveText(project);
    await expect(page.locator('.detail-visual svg')).toBeVisible();
    const expectedNodes = key === 'space' ? '2' : '3';
    await expect(page.locator('#stage')).toHaveAttribute('data-project-hotspots', expectedNodes);
  }
  // Walk every project exhibit, not just the default card in each field.
  for (const key of ['ai', 'space', 'engineering', 'creative']) {
    await page.locator('[data-world="' + key + '"]').click();
    const cards = page.locator('#project-list .project');
    const count = await cards.count();
    for (let index = 0; index < count; index++) {
      const card = cards.nth(index);
      const projectName = (await card.locator('h3').textContent()).trim();
      await card.getByRole('button', { name: /Locate in 3D scene/i }).click();
      await expect(page.locator('#detail-title')).toHaveText(projectName);
      for (const id of ['detail-story', 'detail-tech', 'detail-evidence', 'detail-limits']) {
        await expect(page.locator('#' + id)).not.toBeEmpty();
      }
      await expect(page.locator('#detail-art')).toBeVisible();
    }
  }
  await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
  const firstProject = page.locator('#project-list .project').first();
  const locateButton = firstProject.getByRole('button', { name: /Locate in 3D scene/i });
  await locateButton.focus();
  await page.keyboard.press('Enter');
  await expect(locateButton).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#core-return')).toBeFocused();
  await expect(firstProject).toHaveClass(/is-selected/);
  await page.locator('#core-return').click();
  await expect(page.locator('#core-return')).toBeHidden();
  await expect(locateButton).toBeFocused();
  await expect(page.locator('#hotspot-layer .hotspot-button').first()).toHaveAttribute('aria-pressed', 'false');
  if (await page.locator('#stage').getAttribute('data-renderer') === 'threejs') {
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await expect.poll(() => page.locator('#world-canvas').getAttribute('data-rendering')).toBe('paused');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect.poll(() => page.locator('#world-canvas').getAttribute('data-rendering')).toBe('active');
  }
});

test('mobile layout avoids horizontal overflow and preserves non-WebGL content', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4173/convergence.html');
  await expect(page.locator('[data-world="space"]')).toBeVisible();
  await expect.poll(() => page.locator('#stage').getAttribute('data-renderer')).toMatch(/^(threejs|fallback)$/);
  console.log('CONVERGENCE_RENDERER_MOBILE=' + await page.locator('#stage').getAttribute('data-renderer'));
  if (await page.locator('#stage').getAttribute('data-renderer') === 'threejs') {
    await expect(page.locator('#world-canvas')).toHaveAttribute('data-frame-cap', '30');
    expect(Number(await page.locator('#world-canvas').getAttribute('data-pixel-ratio'))).toBeLessThanOrEqual(1);
  }
  const dimensions = await page.locator('[data-world]').count();
  expect(dimensions).toBe(4);
  const widths = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth
  }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
  await page.locator('[data-world="engineering"]').click();
  await expect(page.locator('#project-list')).toContainText('Mining Lorry Safety');
  await expect(page.locator('#detail-title')).toHaveText('Remote-Controlled Wheelchair');
  await expect(page.locator('#project-list')).toContainText('AC Bulb Brightness Controller');
  const projectCard = page.locator('#project-list .project').nth(1);
  await projectCard.getByRole('button', { name: /Locate in 3D scene/i }).click();
  await expect(projectCard).toHaveClass(/is-selected/);
  await expect(page.locator('#detail-title')).toHaveText('Mining Lorry Safety');
  await expect(page.locator('#stage')).toHaveAttribute('data-project-hotspots', '3');
  // Restore the core view before capturing the responsive visual review.
  await page.locator('#core-return').click();
  await expect(page.locator('#core-return')).toBeHidden();
  await page.waitForTimeout(900);
  if (await page.locator('#stage').getAttribute('data-renderer') === 'threejs') {
    await page.waitForTimeout(400);
    const labelsInsideScene = await page.evaluate(() => {
      const scene = document.querySelector('#world-canvas').getBoundingClientRect();
      return Array.from(document.querySelectorAll('#hotspot-layer .hotspot-button:not([hidden])')).every(button => {
        const box = button.getBoundingClientRect();
        return box.left >= scene.left - 1 && box.right <= scene.right + 1 && box.top >= scene.top - 1 && box.bottom <= scene.bottom + 1;
      });
    });
    expect(labelsInsideScene).toBe(true);
    const labelsNotTruncated = await page.evaluate(() => Array.from(document.querySelectorAll('#hotspot-layer .hotspot-button:not([hidden])')).every(button => button.scrollWidth <= button.clientWidth + 1));
    expect(labelsNotTruncated).toBe(true);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(400);
  fs.mkdirSync('artifacts', { recursive: true });
  await page.screenshot({ path: 'artifacts/convergence-mobile.png', fullPage: true, animations: 'disabled' });
});


test('non-WebGL fallback keeps field switching and project selection usable', async ({ page }) => {
  await page.route('https://cdn.jsdelivr.net/**', route => route.abort());
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4173/convergence.html');
  await expect(page.locator('#stage')).toHaveAttribute('data-renderer', 'fallback');
  await page.locator('[data-world="creative"]').click();
  const project = page.locator('#project-list .project').first();
  const locate = project.getByRole('button', { name: /Locate in 3D scene/i });
  await locate.click();
  await expect(project).toHaveClass(/is-selected/);
  await expect(locate).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#project-list')).toContainText('Beyond Pixels');
  await expect(page.locator('#detail-title')).toHaveText('Thodu Child Safety');
});

test('WebGL renderer initialization failure falls back without breaking field switching', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
      return original.call(this, type, ...args);
    };
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4173/convergence.html');
  await expect(page.locator('#stage')).toHaveAttribute('data-renderer', 'fallback');
  await expect(page.locator('#fallback')).toHaveClass(/visible/);
  await page.locator('[data-world="engineering"]').click();
  await expect(page.locator('#exhibit-heading')).toContainText('Ideas meet');
  await expect(page.locator('#project-list')).toContainText('Mining Lorry Safety');
  const project = page.locator('#project-list .project').first();
  const locate = project.getByRole('button', { name: /Locate in 3D scene/i });
  await locate.click();
  await expect(project).toHaveClass(/is-selected/);
  await expect(locate).toHaveAttribute('aria-pressed', 'true');
});


test('reduced-motion mode preserves keyboard navigation and comfortable touch targets', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4173/convergence.html');
  // The field controls are visible in the static HTML before the Three.js module binds their handlers.
  await expect.poll(() => page.locator('#stage').getAttribute('data-renderer')).toMatch(/^(threejs|fallback)$/);
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  if (await page.locator('#stage').getAttribute('data-renderer') === 'threejs') {
    await expect.poll(() => page.locator('#world-canvas').getAttribute('data-rendering')).toBe('paused');
  }
  await page.locator('[data-world="space"]').click();
  await expect(page.locator('[data-world="space"]')).toHaveAttribute('aria-pressed', 'true');
  if (await page.locator('#stage').getAttribute('data-renderer') === 'threejs') {
    await expect.poll(() => page.locator('#world-canvas').getAttribute('data-rendering')).toBe('paused');
  }
  await expect(page.locator('[data-world="ai"]')).toHaveAttribute('aria-pressed', 'false');
  const fieldHeights = await page.locator('[data-world]').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().height));
  expect(fieldHeights.every(height => height >= 44)).toBe(true);
  const hotspotHeights = await page.locator('#hotspot-layer .hotspot-button:not([hidden])').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().height));
  expect(hotspotHeights.length).toBeGreaterThan(0);
  expect(hotspotHeights.every(height => height >= 44)).toBe(true);
  const firstProject = page.locator('#project-list .project').first();
  const locate = firstProject.getByRole('button', { name: /Locate in 3D scene/i });
  expect(await locate.evaluate(node => node.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  await locate.focus();
  await page.keyboard.press('Enter');
  await expect(locate).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#interaction-status')).toContainText('Selected SPHEREx Explorer');
  await expect(page.locator('#core-return')).toBeVisible();
  const returnHeight = await page.locator('#core-return').evaluate(node => node.getBoundingClientRect().height);
  expect(returnHeight).toBeGreaterThanOrEqual(44);
  await page.locator('#core-return').click();
  await expect(page.locator('#core-return')).toBeHidden();
});
