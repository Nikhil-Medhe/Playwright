import { Page, expect } from '@playwright/test';
import { getDefaultLoginUser } from '../tests/loginUsers';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(returnPath: string = '/CatalogManager/CategoryTree.aspx') {
    const path = `/loginmanager/login.aspx?ReturnUrl=${encodeURIComponent(returnPath)}`;
    await this.page.goto(path);
  }

  async loginToWebsiteManager(options?: {
    company: string;
    username: string;
    password: string;
  }) {
    const { company, username, password } = options ?? getDefaultLoginUser();

    await this.page.getByPlaceholder('Enter company name').fill(company);
    await this.page.getByPlaceholder('Enter your user name').fill(username);
    await this.page.getByPlaceholder('Enter your password').fill(password);

    await this.page.selectOption('#ddlApplication', { label: 'Website Manager' });
    await this.page.getByRole('button', { name: 'Sign In' }).click();

    await expect(this.page).not.toHaveURL(/login\.aspx/);
  }
}

