import { Page } from "@playwright/test";

export class SearchVacancy {
    constructor(public page: Page) {}

    get jobTitle() { return this.page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2); }
    get vacancyList() { return this.page.locator('div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text');}
    get hiringManager() { return this.page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text'); }
    get status() { return this.page.locator('div:nth-child(4) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text'); }
    get searchBtn() { return this.page.getByRole('button', { name: 'Search' }); }
    get onerecord() { return this.page.getByText('(1) Record Found'); }

    async searchForVacancy(vacancy: string, jobTitle: string, hiringManager: string) {
        await this.vacancyList.click();
        await this.page.getByRole('option', { name: vacancy }).click();
        await this.jobTitle.click();
        await this.page.getByRole('option', { name: jobTitle }).click();
        await this.hiringManager.click();
        await this.page.getByRole('option', { name: hiringManager }).click();
        await this.status.click();
        await this.page.getByRole('option', { name: 'Active' }).click();
        await this.searchBtn.click();
        await this.onerecord.waitFor({ state: 'visible', timeout: 5000 });
    }
}