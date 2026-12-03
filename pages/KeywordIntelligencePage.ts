
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class KeywordIntelligencePage extends BasePage {

  readonly keywordInput: Locator;
  readonly languageSelect: Locator;
  readonly countrySelect: Locator;
  readonly analyzeButton: Locator;
  readonly resetButton: Locator;
  readonly resultsTable: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.keywordInput = page.getByLabel('Keyword or niche input');

    // Language dropdown
    this.languageSelect = page.getByText('English', { exact: true });

    // Country dropdown
    this.countrySelect = page.getByText('United States', { exact: true });

    this.analyzeButton = page.getByRole('button', {name: 'Analyze keywords'});

    this.resetButton = page.getByRole('button', {name: 'Reset' });

    this.resultsTable = page.locator('div.flex.flex-col').locator('div').nth(0);

    this.noResultsMessage = page.getByText('No clusters yet. Run an analysis to see results.',{ exact: true });
  }

  // Dynamic country selection
  async selectCountry(country: string) {

    await this.countrySelect.click();

    // Search country in dropdown
    const searchInput = this.page.getByRole('textbox').last();

    await searchInput.fill(country);

    // Select country dynamically
    await this.page.getByText(country, {
      exact: true
    }).last().click();
  }

  // Dynamic language selection
  async selectLanguage(language: string) {

    await this.languageSelect.click();

    await this.page.getByText(language, {
      exact: true
    }).last().click();
  }

  async analyzeKeyword(
    keyword: string,
    country: string,
    language: string
  ) {

    await this.keywordInput.fill(keyword);

    await this.selectCountry(country);

    await this.selectLanguage(language);

    await this.analyzeButton.click();
    // Wait until results are displayed
    await this.waitForAnalysisResults();
  }

async waitForAnalysisResults() {
  console.log('Waiting for keyword analysis results...');

  try {
    await this.resultsTable.waitFor({
      state: 'visible',
      timeout: 25 * 60 * 1000 
    });

    console.log('Analysis results are displayed!');

  } catch (error) {
    console.error('Analysis timeout: results were not displayed.');

    await this.page.screenshot({
      path: 'screenshots/analysis-timeout.png',
      fullPage: true
    });

    throw error;
  }
}


  async resetSearch() {
    await this.resetButton.click();
  }
}
