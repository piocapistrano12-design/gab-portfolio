import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** Collects console errors, uncaught exceptions and failed files from the site itself. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  return errors;
}

/** Scrolls through the page so lazy images and scroll effects run. */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise(r => setTimeout(r, 100));
    }
  });
}

test('opening can be skipped, and the page runs without errors', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/');
  await expect(page.locator('#intro')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#intro')).toBeHidden();
  await expect(page.locator('html')).not.toHaveClass(/build|intro-on/, { timeout: 10_000 });
  await expect(page.locator('h1')).toBeVisible();
  await scrollThrough(page);
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(extra, 'sideways scroll with motion on').toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test('theme follows the system, and a click is remembered', async ({ page, colorScheme }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const other = colorScheme === 'dark' ? 'light' : 'dark';
  const background = () => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  const before = await background();
  await page.getByRole('button', { name: `Switch to ${other} mode` }).click();
  await expect.poll(background).not.toBe(before);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', other);
});

test('"Hire me" shows a way to write, clear of the menu', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', { name: 'Hire me' }).click();
  await expect(page.getByRole('link', { name: 'Message me on Messenger' })).toBeInViewport({ ratio: 1 });
  const menu = (await page.locator('.topnav > div').boundingBox())!;
  for (const id of ['work', 'skills', 'contact']) {
    await page.evaluate(i => document.querySelector<HTMLElement>(`nav a[href="#${i}"]`)!.click(), id);
    await expect.poll(async () => (await page.locator(`#${id} h2`).first().boundingBox())!.y, id).toBeGreaterThanOrEqual(menu.y + menu.height);
    await expect(page.locator(`#${id} h2`).first()).toBeInViewport();
  }
});

test('cursors rest clear of the face and buttons, and stay off once switched off', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('intro', 'seen'));
  await page.goto('/');
  // Where each cursor is heading, not where it is on the way.
  const covered = () => page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.hero .btn')].map(e => e.getBoundingClientRect());
    const f = document.querySelector('.photo img')!.getBoundingClientRect();
    boxes.push(new DOMRect(f.left + f.width * 0.3, f.top + f.height * 0.05, f.width * 0.4, f.height * 0.55));
    return [...document.querySelectorAll<HTMLElement>('#cursors .cu')].filter(c => {
      const m = c.style.transform.match(/translate\((-?[\d.]+)px, ?(-?[\d.]+)px/); if (!m || getComputedStyle(c).display === 'none') return false;
      const x = +m[1] + 16, y = +m[2] + 18, l = c.querySelector('span')!;
      return boxes.some(b => x < b.right && x + l.offsetWidth > b.left && y < b.bottom && y + l.offsetHeight > b.top);
    }).length;
  });
  await page.waitForTimeout(1500);
  for (let i = 0; i < 12; i++) { expect(await covered()).toBe(0); await page.waitForTimeout(400); }
  await page.getByRole('switch', { name: /Cursors/ }).click();
  await page.reload();
  await expect(page.getByRole('switch', { name: 'Cursors off' })).toBeVisible();
  await expect(page.locator('#cursors')).toBeHidden();
});

test('the 3D machine starts, and the list follows the scroll', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/#training');
  const scene = page.locator('.mc');
  await expect(scene).toHaveClass(/ready/, { timeout: 20_000 });
  await page.evaluate(() => { const e = document.querySelector<HTMLElement>('.mc')!; scrollTo({ top: e.getBoundingClientRect().top + scrollY + 0.47 * (e.offsetHeight - innerHeight), behavior: 'instant' }); });
  await expect(scene.locator('li[aria-current]')).toContainText('Set up computer networks', { timeout: 20_000 });
  expect(errors).toEqual([]);
});

test('letters press skill keys only while the board is in use', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#skills');
  const screen = page.locator('.kb-lcd');
  await page.keyboard.press('f');
  await expect(screen).toContainText('Ready');
  await page.locator('.kb-tab').first().focus();
  await page.keyboard.press('f');
  await expect(screen).toContainText('Figma');
});

test('every project has its own page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/work/wtd/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('WTD: Win The Day');
  await expect(page).toHaveTitle(/^WTD \|/);
  await expect(page.getByRole('link', { name: 'Gab Gabriel Pio M. Capistrano' })).toBeVisible();
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(extra).toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(v => v.id)).toEqual([]);
  await page.getByRole('link', { name: /Next project/ }).click();
  await expect(page).toHaveURL(/\/work\/bdrrt\/$/);
  await page.getByRole('link', { name: 'All projects' }).click();
  await expect(page.locator('#work')).toBeInViewport();
});

test.describe('with reduced motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await scrollThrough(page);
  });

  test('no sideways scroll', async ({ page }) => {
    for (const width of [320, page.viewportSize()!.width]) {
      await page.setViewportSize({ width, height: 844 });
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(extra, `extra width at ${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test('every image loads', async ({ page }) => {
    // Lazy images in the moving logo strip may never come on screen, so load them all.
    await page.evaluate(() => { for (const i of document.images) i.loading = 'eager'; });
    const broken = () => page.evaluate(() => [...document.images].filter(i => !(i.complete && i.naturalWidth)).map(i => i.src));
    await expect.poll(broken).toEqual([]);
  });

  test('a project opens, steps, closes, and gives focus back', async ({ page }) => {
    const open = page.getByRole('button', { name: 'Open project' });
    await open.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const first = await dialog.getByRole('heading', { level: 2 }).textContent();
    await dialog.getByRole('button', { name: 'Next project', exact: true }).click();
    await expect(dialog.getByRole('heading', { level: 2 })).not.toHaveText(first!);
    const { violations } = await new AxeBuilder({ page }).include('dialog[open]').analyze();
    expect(violations.map(v => v.id)).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
  });

  test('an open project has an address, and Back closes it', async ({ page }) => {
    const home = await page.title();
    await page.getByRole('group', { name: /Project gallery/ }).press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(page).toHaveURL(/\/work\/streetwrapping\/$/);
    await expect(page).toHaveTitle(/^StreetWrapping \|/);
    await dialog.getByRole('button', { name: 'Next project', exact: true }).click();
    await expect(page).toHaveURL(/\/work\/primo-shine/);
    await page.goBack();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/$/);
    await expect(page).toHaveTitle(home);
    await page.goForward();
    await expect(dialog.getByRole('heading', { level: 2 })).toHaveText(/Primo Shine/);
  });

  test('stepping by keyboard keeps focus, and "Hire me" goes from a project to Contact', async ({ page }) => {
    await page.getByRole('button', { name: 'Open project' }).click();
    const dialog = page.getByRole('dialog'), next = dialog.getByRole('button', { name: 'Next project', exact: true });
    await next.press('Enter');
    await expect(next).toBeFocused();
    await dialog.locator('.case-next').press('Enter');
    await expect(dialog.getByRole('heading', { level: 2 })).toBeFocused();
    await dialog.getByRole('link', { name: 'Hire me' }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.getByRole('link', { name: 'Message me on Messenger' })).toBeInViewport({ ratio: 1 });
  });

  test('passes the axe accessibility check', async ({ page }) => {
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(v => `${v.id} (${v.impact}): ${v.nodes.map(n => n.target).join(', ')}`)).toEqual([]);
  });
});
