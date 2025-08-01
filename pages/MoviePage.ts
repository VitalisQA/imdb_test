import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MoviePage extends BasePage {

  readonly movieTitle = this.page.getByTestId('hero__pageTitle');
  readonly rating = this.page.getByTestId('hero-rating-bar__aggregate-rating__score');
  readonly year = this.page.getByTestId('title-details-releasedate');

  constructor(page: Page) {
    super(page);
  }


}
