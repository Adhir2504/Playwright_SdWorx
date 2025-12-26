import { Page } from "@playwright/test";

export class EditVacancy {
    constructor(public page: Page) {}

    get editBtn() { return this.page.getByRole('button').filter({ hasText: /^$/ }).nth(4); }
    get vacancyName() { return this.page.getByRole('textbox').nth(1); }
    get saveBtn() { return this.page.getByRole('button', { name: 'Save' }); }
    get successMessage() { return this.page.locator(".oxd-toast--success"); }

    async editExistingVacancy(vacancy: string, ) {
        await this.editBtn.click();
        await this.vacancyName.fill(vacancy + " - Edited");
        await this.saveBtn.click();
        await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
    }
}
