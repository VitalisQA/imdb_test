import { Page, Locator, expect } from '@playwright/test';

export class Header {
    readonly page: Page;

    readonly header: Locator;
    readonly menuButton: Locator;
    readonly searchForm: Locator;
    readonly searchInput: Locator;
    readonly searchSuggestedList: Locator;

    constructor(page: Page) {
        this.page = page;

        this.header = page.locator('#imdbHeader');

        this.menuButton = this.header.getByText('Menu');
        
        this.searchForm = this.header.locator('#nav-search-form');
        this.searchInput = this.searchForm.getByTestId('suggestion-search');
        this.searchSuggestedList = this.searchForm.getByRole('listbox')
    }

}
