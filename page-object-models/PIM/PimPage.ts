import { Page } from "@playwright/test";

export class PimPage {
    constructor(public page: Page) {}

    get pimMenu() { return this.page.locator('a[href="/web/index.php/pim/viewPimModule"]'); }
    get addEmployeeBtn() { return this.page.locator("//button[normalize-space()='Add']"); }

    async navigateToPimModule() {
        await this.pimMenu.click();
    }
    async navigateToAddEmployee() {
        await this.addEmployeeBtn.click();
    }
}