import { test, expect } from '../../fixtures/Test.fixture';

import { keywordData } from '../../dataTest/dataFile';

test.describe('Pluma - Keyword Intelligence', () => {
  test.setTimeout(30 * 60 * 1000);

  test.beforeEach(async ({ page, loginPage }) => {

    await page.goto('/login');

    await loginPage.login(
      process.env.TEST_EMAIL!,
      process.env.TEST_PASSWORD!
    );

    // Navigate to Keyword Intelligence
    await page.getByText('Keyword Intelligence').click();
    //title displayed

    await expect(
      await page.locator('p.keyword-hero-subtitle')).toBeVisible();

  });

  test('KI_001 - Analyze keyword for Tunisia', async ({
    keywordPage
  }) => {

    const data = keywordData.validKeyword;

    await keywordPage.analyzeKeyword(
      data.keyword,
      data.country,
      data.language
    );
    
    // Verify analysis results
    await expect(keywordPage.resultsTable).toBeVisible();

    // click to reset 
    await keywordPage.resetSearch();
    //verify input is empty 
    await expect(keywordPage.noResultsMessage ).toBeVisible();

  });


});