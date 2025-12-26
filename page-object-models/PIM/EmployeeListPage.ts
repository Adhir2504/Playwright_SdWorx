import { Page } from "@playwright/test";
export class EmployeeListPage {
    constructor(public page: Page) {}

    get employeeTable() { return this.page.locator("//a[normalize-space()='Employee List']"); }
    get employeename() {return this.page.getByRole('textbox', { name: 'Type for hints...' }).first(); }
    get employeeId() {return this.page.getByRole('textbox').nth(2); }
    get serachEmployeeBtn() { return this.page.locator("//button[@type='submit']"); }

    async navigateToEmployeeList(first: string, generatedId?: string) {
        await this.employeeTable.click();
        await this.employeename.fill(first);
        if (generatedId) {
            await this.employeeId.fill(generatedId);
        }
        await this.serachEmployeeBtn.click();
    }
}
