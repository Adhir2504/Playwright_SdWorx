import { Page } from "@playwright/test";

export class AddVacancy {
    constructor(public page: Page) {}

    get addVacancyBtn() { return this.page.getByRole('button', { name: ' Add' }); }
    get vacancyName() { return this.page.getByRole('textbox').nth(1); }
    get jobTitle() { return this.page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2); }
    get hiringManager() { return this.page.getByRole('textbox', { name: 'Type for hints...' }); }
    get saveBtn() { return this.page.getByRole('button', { name: 'Save' }); }
    get successMessage() { return this.page.getByText('Successfully Saved'); }

    async addNewVacancy(vacancy: string, jobTitle: string, hintHiringManager: string,  hiringManager: string) {
        await this.addVacancyBtn.click();
        await this.vacancyName.fill(vacancy);
        await this.jobTitle.click();
        await this.page.getByRole('option', { name: jobTitle }).click();
        await this.hiringManager.fill(hintHiringManager);
        await this.page.getByRole('option', { name: hiringManager }).first().click();
        await this.saveBtn.click();
    }
    async verifyVacancyAdded() {
        // Wait for success message to appear (toast appears briefly)
        try {
            await this.successMessage.waitFor({ state: 'visible', timeout: 3000 });
            return true;
        } catch {
            // Toast disappeared too fast, check if form was cleared indicating success
            const vacancyNameValue = await this.vacancyName.inputValue();
            return vacancyNameValue === '';
        }
    }
}