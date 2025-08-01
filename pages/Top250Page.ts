import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class Top250Page extends BasePage {
  readonly moviesList = this.page.getByTestId('chart-layout-main-column').locator('ul.ipc-metadata-list');
  readonly moviesListItems = this.moviesList.locator('li');

  constructor(page: Page) {
    super(page);
  }

  async checkMovieOptionContains(element: Locator, options: { title?: boolean, year?: boolean, rating?: boolean }) {
    const title = element.locator('.cli-title-metadata');
    const year = element.locator('.cli-title-metadata span').first();
    const rating = element.getByTestId('ratingGroup--imdb-rating');
    if (options.title) {
      await expect(title).toBeVisible();
      await expect(title).toHaveText(/.+/); // Ensure title is not empty
    } else {
      await expect(title).toBeHidden();
    }
    if (options.year) {
      await expect(year).toBeVisible();
      await expect(year).toHaveText(/^\d{4}$/); // Ensure year is a 4-digit number
    } else {
      await expect(year).toBeHidden();
    }
    if (options.rating) {
      await expect(rating).toBeVisible();
      await expect(rating).toHaveText(/^\d+(\.\d+)?/); // Ensure rating is a number
    } else {
      await expect(rating).toBeHidden();
    }
  }
}
