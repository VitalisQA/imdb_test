import { Page, Locator, expect } from '@playwright/test';

export class Menu {
    readonly page: Page;
    readonly menu: Locator;
    readonly top250MoviesMenuItem: Locator;

    constructor(page: Page) {
        this.page = page;

        this.menu = this.page.getByTestId('panel');
        this.top250MoviesMenuItem = this.page.getByText('Top 250 Movies');
    }

    async top250Page() {
        await this.top250MoviesMenuItem.click();
        await expect(this.page).toHaveURL(/.*\/chart\/top/);
    }
}
