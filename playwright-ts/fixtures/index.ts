import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { getDefaultLoginUser } from '../tests/loginUsers';

type Fixtures = {
  loginPage: LoginPage;
  loggedInWebsiteManagerPage: Page;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  loggedInWebsiteManagerPage: async ({ page, loginPage }, use) => {
    await loginPage.goto('/WebSiteManager/WebMainViewVersions.aspx');
    const creds = getDefaultLoginUser();
    await loginPage.loginToWebsiteManager(creds);
    await use(page);
  },
});

export { expect } from '@playwright/test';

