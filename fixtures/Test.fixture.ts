import { test as base } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import {
  KeywordIntelligencePage
} from '../pages/KeywordIntelligencePage';

type PlumaFixtures = {
  loginPage: LoginPage;
  keywordPage: KeywordIntelligencePage;
};

export const test = base.extend<PlumaFixtures>({

  loginPage: async ({ page }, use) => {

    const loginPage = new LoginPage(page);

    await use(loginPage);
  },

  keywordPage: async ({ page }, use) => {

    const keywordPage =
      new KeywordIntelligencePage(page);

    await use(keywordPage);
  }

});

export { expect } from '@playwright/test';