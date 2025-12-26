import { Page } from "@playwright/test";

export class VacancyPage {
    constructor(public page: Page) {}

    get vacancyPage() { return this.page.getByRole('link', { name: 'Vacancies' }); }

    async navigateToVacancyPage() {
        await this.vacancyPage.click();
    }
}