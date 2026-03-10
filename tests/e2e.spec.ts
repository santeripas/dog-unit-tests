import { test, expect, Page, Response } from '@playwright/test';

test.describe('Dog Application - End-to-End Tests', () => {

  test('should display a dog image on initial page visit', async ({ page }: { page: Page }) => {

    const dogRequest = page.waitForResponse((res: Response) => 
      res.url().includes('/api/dogs/random') && res.status() === 200
    );

    await page.goto('/');
    await dogRequest;

    const dogImg = page.getByAltText('Random dog');
    await expect(dogImg).toBeVisible();

    const imageSource = await dogImg.getAttribute('src');
    expect(imageSource).not.toBeNull();
    
    expect(imageSource).toMatch(/^https:\/\//);
  });

  test('should update image when the fetch button is pressed', async ({ page }: { page: Page }) => {
    await page.goto('/');
    
    await page.waitForResponse('**/api/dogs/random');

    const actionButton = page.getByRole('button', { name: /get another dog/i });
    
    const nextDogRequest = page.waitForResponse('**/api/dogs/random');
    await actionButton.click();
    await nextDogRequest;

    const dogImg = page.getByAltText('Random dog');
    const newUrl = await dogImg.getAttribute('src');
    
    expect(newUrl).toBeTruthy();
    expect(newUrl).toContain('https://');
  });

  test('should show error notification if the API call is aborted', async ({ page }: { page: Page }) => {
    await page.route('**/api/dogs/random', (route) => route.abort());

    await page.goto('/');

    const errorBox = page.locator('text=/error/i').first();
    
    await expect(errorBox).toBeVisible();
  });
});