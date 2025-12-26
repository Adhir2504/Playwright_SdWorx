import { Page } from "@playwright/test";

export class DeleteVacancy {
    constructor(public page: Page) {}

    get deleteBtn() { return this.page.getByRole('button').filter({ hasText: /^$/ }).nth(3); }
    get confirmDeleteBtn() { return this.page.getByRole('button', { name: ' Yes, Delete' }); }
    get successMessage() { return this.page.locator(".oxd-toast--success"); }
    get norecord() { return this.page.getByText('InfoNo Records Found×'); }

    async deleteExistingVacancy() {
        await this.deleteBtn.click();
        await this.confirmDeleteBtn.click();
        await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
    }

    async verifyVacancyDeleted() {
        try {
            await this.norecord.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch {
            return false;
        }       
    }
}