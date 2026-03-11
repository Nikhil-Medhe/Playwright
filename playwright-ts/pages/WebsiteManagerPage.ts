import { Page } from '@playwright/test';

export class WebsiteManagerPage {
  constructor(private readonly page: Page) {}

  async openCadSiteVersionDetails() {
    await this.page
      .getByRole('cell', { name: 'Cad Site Version', exact: true })
      .click();

    const editButton = this.page.locator('#dgViewVersions_ctl09_iBtnEditVersion');
    await editButton.hover();

    const detailsHighlight = this.page.locator('#menuItemHilite0');
    await detailsHighlight.waitFor({ state: 'attached', timeout: 10000 });
    await detailsHighlight.click({ force: true });
  }
}

