import { Page, Locator, expect } from '@playwright/test';
import { Header } from './components/header';
import { Menu } from './components/Menu';

export class BasePage {
  readonly page: Page;
  readonly header: Header
  readonly goViaMenuTo: Menu

  constructor(page: Page) {
    this.page = page;

    this.header = new Header(page);
    this.goViaMenuTo = new Menu(page);
  }

  async visit(url: string) {
    await this.page.goto(url);
  }

  /**
 * Search for a movie in the search bar.
 * It fills the search input, waits for the suggestions to appear, and clicks on the first
 * suggestion in the list.
 * @throws {Error} If the search input or suggested list is not visible.
 * @throws {Error} If the search suggestion list does not contain any options.
 * @throws {Error} If the search suggestion list is not visible.
 */

  async search(query: string) {
    await this.header.searchInput.fill(query);
    await expect(this.header.searchSuggestedList).toBeVisible();
    await this.header.searchSuggestedList.getByRole('option').first().click();
  }

}
