import { test } from '../fixtures/ui-fixture';
import { expect } from '@playwright/test';

test('Search and Validate Movie', async ({ homePage, moviePage }) => {
  const movieTitle = 'Inception';
  await homePage.search(movieTitle);
  await expect(moviePage.movieTitle).toContainText(new RegExp(movieTitle, 'i'));
});

test('Navigate Top 250 Movies and Validate First Movie', async ({ homePage, top250Page }) => {
  await homePage.header.menuButton.click();
  await homePage.goViaMenuTo.top250Page();
  await expect(top250Page.moviesList).toBeVisible({timeout: 10000});
  const firstMovie = top250Page.moviesListItems.first()
  await top250Page.checkMovieOptionContains(firstMovie, {
    title: true,
    year: true,
    rating: true
  });
});