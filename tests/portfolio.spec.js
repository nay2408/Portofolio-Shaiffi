import { test, expect } from '@playwright/test';

test.describe('Portfolio — smoke QA', () => {
  test('accueil, projets et contenu accessible', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('NAY');
    await expect(page.locator('#projets article')).toHaveCount(3);
    await page.locator('#projets').scrollIntoViewIfNeeded();
    await expect(page.locator('#projets article').first()).toBeVisible();

    await page.locator('#about').scrollIntoViewIfNeeded();
    await expect(page.getByText('Ce que je vérifie systématiquement')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('skip link et navigation par ancres', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: /Aller au contenu/i });
    await expect(skip).toBeFocused();
    await skip.press('Enter');
    await expect(page.locator('#main-content')).toBeVisible();
  });

  test('sélecteur FR/EN et attribut lang', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(/QA Engineer/);
    await page.getByRole('button', { name: 'Français' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  });

  test('mobile 390px sans débordement horizontal', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    );
    expect(overflow).toBe(false);

    const menuButton = page.getByRole('button', { name: /Ouvrir le menu/i });
    await menuButton.click();
    await expect(page.getByRole('button', { name: 'Projets', exact: true })).toBeVisible();
  });

  test('contact, mentions légales et fermeture Échap', async ({ page }) => {
    await page.goto('/');
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await expect(page.getByLabel('Nom complet *')).toBeVisible();
    await expect(page.getByLabel('Email *')).toBeVisible();
    await expect(page.getByLabel('Message *')).toBeVisible();

    await page.getByRole('button', { name: 'Mentions légales' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
});
