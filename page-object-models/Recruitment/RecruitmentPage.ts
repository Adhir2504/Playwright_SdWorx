import { Page } from "@playwright/test";

export class RecruitmentPage {
    constructor(public page: Page) {}   

    get recruitmentMenu() { return this.page.locator('a[href="/web/index.php/recruitment/viewRecruitmentModule"]'); }

    async navigateToRecruitmentModule() {
        await this.recruitmentMenu.click();
    }
}