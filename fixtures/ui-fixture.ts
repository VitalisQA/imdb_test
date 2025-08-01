import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { MoviePage } from '../pages/MoviePage';
import { Top250Page } from '../pages/Top250Page';

type TestFixtures = {
    homePage: HomePage;
    moviePage: MoviePage;
    top250Page: Top250Page;
}

export const test = base.extend<TestFixtures>({
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await homePage.visit('/');
        await use(homePage);
        await homePage.page.close();
    },
    moviePage: async ({ page }, use) => {
        const moviePage = new MoviePage(page);
        await use(moviePage);
        await moviePage.page.close();
    },
    top250Page: async ({ page }, use) => {
        const top250Page = new Top250Page(page);
        await use(top250Page);
        await top250Page.page.close();
    }
});