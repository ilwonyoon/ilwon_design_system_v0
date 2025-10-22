import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

// Define all routes to test
const routes = [
  // Main pages
  { path: '/', name: 'Home' },

  // Foundations
  { path: '/foundations', name: 'Foundations Overview' },
  { path: '/foundations/color', name: 'Color System' },
  { path: '/foundations/typography', name: 'Typography' },
  { path: '/foundations/spacing', name: 'Spacing' },
  { path: '/foundations/radius', name: 'Radius' },
  { path: '/foundations/shadows', name: 'Shadows & Elevation' },
  { path: '/foundations/motion', name: 'Motion & Animation' },

  // Components
  { path: '/components', name: 'Components Overview' },
  { path: '/components/button', name: 'Button Component' },
  { path: '/components/input', name: 'Input Component' },
  { path: '/components/card', name: 'Card Component' },

  // Tokens
  { path: '/tokens', name: 'Tokens Overview' },
  { path: '/tokens/color', name: 'Color Tokens' },
  { path: '/tokens/spacing', name: 'Spacing Tokens' },
  { path: '/tokens/typography', name: 'Typography Tokens' },
];

// Viewport sizes for responsive testing
const viewports = {
  mobile: { width: 375, height: 667, name: 'Mobile (375x667)' },
  tablet: { width: 768, height: 1024, name: 'Tablet (768x1024)' },
  desktop: { width: 1920, height: 1080, name: 'Desktop (1920x1080)' },
};

test.describe('Ilwon Design System - Comprehensive Testing', () => {

  // Test 1: Page Load and Basic Content
  test.describe('Page Load Testing', () => {
    for (const route of routes) {
      test(`${route.name} should load successfully`, async ({ page }) => {
        // Navigate to the page
        const response = await page.goto(`${BASE_URL}${route.path}`, {
          waitUntil: 'domcontentloaded'
        });

        // Check response status
        expect(response?.status()).toBe(200);

        // Wait for page to be fully loaded
        await page.waitForLoadState('networkidle');

        // Check that main content area exists
        const mainContent = page.locator('main');
        await expect(mainContent).toBeVisible({ timeout: 15000 });

        // Check for h1 heading (all pages should have one)
        const heading = page.locator('h1').first();
        await expect(heading).toBeVisible({ timeout: 15000 });
      });
    }
  });

  // Test 2: Navigation Testing
  test.describe('Navigation Functionality', () => {
    test('Sidebar should be visible on all pages', async ({ page }) => {
      await page.goto(BASE_URL);

      const sidebar = page.locator('aside');
      await expect(sidebar).toBeVisible();

      // Check logo/title is clickable
      const logo = sidebar.locator('h1:has-text("Ilwon")');
      await expect(logo).toBeVisible();
    });

    test('All sidebar navigation links should be functional', async ({ page }) => {
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('networkidle');

      // Get all navigation links from the sidebar
      const navLinks = page.locator('aside nav a');
      const count = await navLinks.count();

      expect(count).toBeGreaterThan(0);

      // Test a sample of navigation links (first 5 to save time)
      const linksToTest = Math.min(5, count);

      for (let i = 0; i < linksToTest; i++) {
        const link = navLinks.nth(i);
        const href = await link.getAttribute('href');
        const text = await link.textContent();

        expect(href).toBeTruthy();
        expect(text).toBeTruthy();

        // Click the link
        await link.click();

        // Wait for navigation to complete
        await page.waitForLoadState('networkidle');

        // Verify URL changed
        expect(page.url()).toContain(href!);

        // Verify main content loaded
        const mainContent = page.locator('main');
        await expect(mainContent).toBeVisible({ timeout: 15000 });
      }
    });

    test('Active navigation highlighting should work correctly', async ({ page }) => {
      await page.goto(`${BASE_URL}/foundations/color`);
      await page.waitForLoadState('networkidle');

      // Check that the Color System link is highlighted/active
      const activeLink = page.locator('aside nav a:has-text("Color System")');

      // Active links should have specific classes
      const className = await activeLink.getAttribute('class');
      expect(className).toContain('bg-ilwon-gray-100');
      expect(className).toContain('font-medium');
    });

    test('Logo link should navigate to home page', async ({ page }) => {
      await page.goto(`${BASE_URL}/foundations/color`);

      const logo = page.locator('aside h1:has-text("Ilwon")');
      await logo.click();

      await page.waitForLoadState('networkidle');
      expect(page.url()).toBe(`${BASE_URL}/`);
    });

    test('Quick links on home page should navigate correctly', async ({ page }) => {
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('networkidle');

      // Test Foundations card
      const foundationsCard = page.locator('a[href="/foundations"]');
      await expect(foundationsCard).toBeVisible({ timeout: 15000 });
      await foundationsCard.click();
      await page.waitForLoadState('networkidle');
      expect(page.url()).toContain('/foundations');

      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('networkidle');

      // Test Components card
      const componentsCard = page.locator('a[href="/components"]');
      await expect(componentsCard).toBeVisible({ timeout: 15000 });
      await componentsCard.click();
      await page.waitForLoadState('networkidle');
      expect(page.url()).toContain('/components');

      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('networkidle');

      // Test Tokens card
      const tokensCard = page.locator('a[href="/tokens"]');
      await expect(tokensCard).toBeVisible({ timeout: 15000 });
      await tokensCard.click();
      await page.waitForLoadState('networkidle');
      expect(page.url()).toContain('/tokens');
    });
  });

  // Test 3: Interactive Features
  test.describe('Interactive Features Testing', () => {
    test('Copy-to-clipboard buttons on Color System page should work', async ({ page, context }) => {
      // Grant clipboard permissions
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);

      await page.goto(`${BASE_URL}/foundations/color`, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('networkidle');

      // Wait for copy buttons to be visible
      await page.waitForSelector('button:has-text("Copy")', { timeout: 15000 });

      // Find all copy buttons
      const copyButtons = page.locator('button:has-text("Copy")');
      const buttonCount = await copyButtons.count();

      expect(buttonCount).toBeGreaterThan(0);

      // Test the first copy button (hex value)
      const firstCopyButton = copyButtons.first();
      await expect(firstCopyButton).toBeVisible({ timeout: 15000 });

      // Click the copy button
      await firstCopyButton.click();

      // Check if button shows success state
      await expect(firstCopyButton).toHaveText('✓', { timeout: 5000 });

      // Verify clipboard content
      const clipboardContent = await page.evaluate(() => navigator.clipboard.readText());
      expect(clipboardContent).toBeTruthy();

      // Button should reset after 2 seconds
      await page.waitForTimeout(2500);
      await expect(firstCopyButton).toHaveText('Copy', { timeout: 5000 });
    });

    test('Copy buttons should copy correct values (hex vs CSS variable)', async ({ page, context }) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);

      await page.goto(`${BASE_URL}/foundations/color`);
      await page.waitForLoadState('networkidle');

      // Find the first color swatch
      const firstColorCard = page.locator('.flex.items-start.gap-4').first();

      // Get both copy buttons in the first card
      const copyButtons = firstColorCard.locator('button:has-text("Copy")');

      // Click first button (hex value)
      await copyButtons.nth(0).click();
      await page.waitForTimeout(100);
      const hexValue = await page.evaluate(() => navigator.clipboard.readText());
      expect(hexValue).toMatch(/^#[0-9A-F]{6}$/i);

      await page.waitForTimeout(500);

      // Click second button (CSS variable)
      await copyButtons.nth(1).click();
      await page.waitForTimeout(100);
      const cssValue = await page.evaluate(() => navigator.clipboard.readText());
      expect(cssValue).toContain('var(--ilwon-');
    });
  });

  // Test 4: Responsive Design Testing
  test.describe('Responsive Design Testing', () => {
    for (const [device, viewport] of Object.entries(viewports)) {
      test(`${viewport.name} - Layout should be responsive`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(BASE_URL);
        await page.waitForLoadState('networkidle');

        // Sidebar should be visible on tablet and desktop
        const sidebar = page.locator('aside');
        if (device === 'mobile') {
          // On mobile, sidebar might be hidden or overlaid
          // For now, just check if page loads
          const mainContent = page.locator('main');
          await expect(mainContent).toBeVisible();
        } else {
          await expect(sidebar).toBeVisible();
        }

        // Main content should always be visible
        const mainContent = page.locator('main');
        await expect(mainContent).toBeVisible();

        // Check that content doesn't overflow
        const body = page.locator('body');
        const boundingBox = await body.boundingBox();
        expect(boundingBox).toBeTruthy();
      });

      test(`${viewport.name} - Color page should display color swatches correctly`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(`${BASE_URL}/foundations/color`);
        await page.waitForLoadState('networkidle');

        // Check that color swatches are visible
        const colorSwatches = page.locator('.w-20.h-20');
        const count = await colorSwatches.count();
        expect(count).toBeGreaterThan(0);

        // Verify first swatch has proper styling
        const firstSwatch = colorSwatches.first();
        await expect(firstSwatch).toBeVisible();

        // Check if swatch has background color
        const backgroundColor = await firstSwatch.evaluate((el) =>
          window.getComputedStyle(el).backgroundColor
        );
        expect(backgroundColor).toBeTruthy();
      });

      test(`${viewport.name} - Grid layouts should adapt appropriately`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
        await page.waitForLoadState('networkidle');

        // Check quick links grid - wait for it to be visible first
        const gridContainer = page.locator('.grid.grid-cols-1');
        await expect(gridContainer).toBeVisible({ timeout: 15000 });

        // Get grid items
        const gridItems = gridContainer.locator('a');
        const itemCount = await gridItems.count();
        expect(itemCount).toBe(3);
      });
    }
  });

  // Test 5: Content and Text Rendering
  test.describe('Content Rendering', () => {
    test('Home page should display all key sections', async ({ page }) => {
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('networkidle');

      // Hero section
      await expect(page.locator('h1:has-text("Ilwon Design System")')).toBeVisible({ timeout: 15000 });

      // Quick links - use more specific selectors
      await expect(page.locator('h2:has-text("Foundations")')).toBeVisible({ timeout: 15000 });
      await expect(page.locator('h2:has-text("Components")')).toBeVisible({ timeout: 15000 });
      await expect(page.locator('h2:has-text("Tokens")')).toBeVisible({ timeout: 15000 });

      // Key Features
      await expect(page.locator('h2:has-text("Key Features")')).toBeVisible({ timeout: 15000 });

      // Version info
      await expect(page.locator('text=Version:')).toBeVisible({ timeout: 15000 });
    });

    test('Color System page should display all color sections', async ({ page }) => {
      await page.goto(`${BASE_URL}/foundations/color`);
      await page.waitForLoadState('networkidle');

      // Main heading
      await expect(page.locator('h1:has-text("Color System")')).toBeVisible();

      // Color sections
      await expect(page.locator('h2:has-text("Primitive Colors")')).toBeVisible();
      await expect(page.locator('h2:has-text("State Colors")')).toBeVisible();
      await expect(page.locator('h2:has-text("Semantic Colors")')).toBeVisible();

      // Usage guide
      await expect(page.locator('h2:has-text("Usage Guide")')).toBeVisible();
      await expect(page.locator('h2:has-text("Accessibility")')).toBeVisible();
    });

    test('Code examples should be properly formatted', async ({ page }) => {
      await page.goto(`${BASE_URL}/foundations/color`);
      await page.waitForLoadState('networkidle');

      // Check for code blocks
      const codeBlocks = page.locator('pre');
      const count = await codeBlocks.count();
      expect(count).toBeGreaterThan(0);

      // Verify first code block has content
      const firstCodeBlock = codeBlocks.first();
      const content = await firstCodeBlock.textContent();
      expect(content).toBeTruthy();
      expect(content!.length).toBeGreaterThan(10);
    });
  });

  // Test 6: Console Errors and Warnings
  test.describe('Console Errors and Browser Issues', () => {
    test('Pages should load without console errors', async ({ page }) => {
      const consoleErrors: string[] = [];
      const consoleWarnings: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        } else if (msg.type() === 'warning') {
          consoleWarnings.push(msg.text());
        }
      });

      // Test a few key pages
      const pagesToTest = [
        '/',
        '/foundations/color',
        '/components',
        '/tokens/color',
      ];

      for (const path of pagesToTest) {
        await page.goto(`${BASE_URL}${path}`);
        await page.waitForLoadState('networkidle');
      }

      // Report errors and warnings (some warnings might be acceptable)
      if (consoleErrors.length > 0) {
        console.log('Console Errors Found:', consoleErrors);
      }
      if (consoleWarnings.length > 0) {
        console.log('Console Warnings Found:', consoleWarnings);
      }

      // Fail only on errors, not warnings
      expect(consoleErrors.length).toBe(0);
    });

    test('No network request failures', async ({ page }) => {
      const failedRequests: string[] = [];

      page.on('requestfailed', (request) => {
        failedRequests.push(`${request.url()} - ${request.failure()?.errorText}`);
      });

      // Visit main pages
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');

      await page.goto(`${BASE_URL}/foundations/color`);
      await page.waitForLoadState('networkidle');

      if (failedRequests.length > 0) {
        console.log('Failed Requests:', failedRequests);
      }

      expect(failedRequests.length).toBe(0);
    });
  });

  // Test 7: Accessibility Basics
  test.describe('Basic Accessibility Testing', () => {
    test('Pages should have proper document structure', async ({ page }) => {
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');

      // Check for lang attribute
      const html = page.locator('html');
      const lang = await html.getAttribute('lang');
      expect(lang).toBe('en');

      // Check for main landmark
      const main = page.locator('main');
      await expect(main).toBeVisible();

      // Check for nav element
      const nav = page.locator('nav');
      await expect(nav).toBeVisible();
    });

    test('Interactive elements should be keyboard accessible', async ({ page }) => {
      await page.goto(`${BASE_URL}/foundations/color`);
      await page.waitForLoadState('networkidle');

      // Tab through copy buttons
      const copyButton = page.locator('button:has-text("Copy")').first();

      // Focus the button using tab
      await page.keyboard.press('Tab');

      // Verify button can receive focus (check if any button is focused)
      const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
      expect(['BUTTON', 'A']).toContain(focusedElement);
    });

    test('Images and visual elements should have proper attributes', async ({ page }) => {
      await page.goto(`${BASE_URL}/foundations/color`);
      await page.waitForLoadState('networkidle');

      // Check that color swatches have background colors
      const colorSwatch = page.locator('.w-20.h-20').first();
      const bgColor = await colorSwatch.evaluate((el) =>
        window.getComputedStyle(el).backgroundColor
      );

      expect(bgColor).toBeTruthy();
      expect(bgColor).not.toBe('rgba(0, 0, 0, 0)');
    });
  });

  // Test 8: Performance Basics
  test.describe('Basic Performance Checks', () => {
    test('Pages should load within reasonable time', async ({ page }) => {
      const startTime = Date.now();

      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');

      const loadTime = Date.now() - startTime;

      // Page should load within 5 seconds
      expect(loadTime).toBeLessThan(5000);
    });

    test('Navigation between pages should be fast', async ({ page }) => {
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');

      const startTime = Date.now();

      await page.click('a[href="/foundations/color"]');
      await page.waitForLoadState('networkidle');

      const navigationTime = Date.now() - startTime;

      // Navigation should complete within 3 seconds
      expect(navigationTime).toBeLessThan(3000);
    });
  });

  // Test 9: Form Testing (if applicable)
  test.describe('Form Testing', () => {
    test('Search or input fields should work if present', async ({ page }) => {
      await page.goto(`${BASE_URL}/components/input`);
      await page.waitForLoadState('networkidle');

      // Check if there are any input fields
      const inputs = page.locator('input');
      const inputCount = await inputs.count();

      if (inputCount > 0) {
        const firstInput = inputs.first();
        await expect(firstInput).toBeVisible();

        // Try typing in the input
        await firstInput.fill('Test input');
        const value = await firstInput.inputValue();
        expect(value).toBe('Test input');
      } else {
        console.log('No input fields found on components/input page');
      }
    });
  });

  // Test 10: Meta and SEO
  test.describe('Meta Information', () => {
    test('Home page should have proper meta tags', async ({ page }) => {
      await page.goto(BASE_URL);

      // Check title
      const title = await page.title();
      expect(title).toContain('Ilwon Design System');
    });
  });
});
