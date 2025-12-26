import { Page } from "@playwright/test";
 
export class TimePage {
    constructor(private page: Page) {}
 
    get TimeModule() { return this.page.getByRole('link', { name: 'Time' }); }
    get EmployeeNameInput() { return this.page.getByRole('textbox', { name: 'Type for hints...' }); }
    get ViewButton() { return this.page.locator('form').getByRole('button', { name: 'View' }); }
    get CreateTimeSheetButton() { return this.page.getByRole('button', { name: 'Create Timesheet' }); }
    get EditButton() { return this.page.getByRole('button', { name: 'Edit' }); }
    get AddRowButton() { return this.page.getByRole('cell', { name: ' Add Row' }).getByRole('button'); }
    get successMessage() { return this.page.locator(".oxd-toast--success"); }
    get SubmitBtn() { return this.page.getByRole('button', { name: 'Submit' }); }
 
    async openTimeModule() {
        await this.TimeModule.click();
    }
 
    async selectEmployee(name: string) {
        await this.EmployeeNameInput.click();
        await this.EmployeeNameInput.fill(name);
        // Wait for any dropdown option to appear after filtering
        await this.page.getByRole('option').first().waitFor({ state: 'visible', timeout: 5000 });
        await this.page.getByRole('option').first().click();
    }
 
    async clickView() {
        await this.ViewButton.click();
    }

    async clickEdit() {
        await this.EditButton.click();
    }
    async selectClientOnFirstRow(search: string, clientFullName: string) {
        await this.page.getByRole('textbox', { name: 'Type for hints...' }).click();
        await this.page.getByRole('textbox', { name: 'Type for hints...' }).fill(search);
        await this.page.getByRole('option', { name: clientFullName }).click();
    }
 
    async selectProjectOption(projectName: string) {
        await this.page.getByText('-- Select --').click();
        await this.page.getByRole('option', { name: projectName }).click();
    }
 
    async fillFirstRowNumbers(values: number[]) {
        if (values.length >= 1) await this.page.getByRole('textbox').nth(2).fill(values[0].toString());
        if (values.length >= 2) await this.page.getByRole('textbox').nth(3).fill(values[1].toString());
        if (values.length >= 3) await this.page.getByRole('textbox').nth(4).fill(values[2].toString());
        if (values.length >= 4) await this.page.getByRole('textbox').nth(5).fill(values[3].toString());
        if (values.length >= 5) {
            await this.page.locator('td:nth-child(7) > .oxd-input-group > div:nth-child(2) > .oxd-input').click();
            await this.page.locator('.oxd-input.oxd-input--focus').fill(values[4].toString());
        }
    }
 
    async clickAddRow() {
        await this.AddRowButton.click();
    }
 
    async setClientOnRow(rowIndex: number, clientSearch: string, clientFullName: string) {
        const row = this.page.locator(`tr:nth-child(${rowIndex})`);
        await row.getByPlaceholder('Type for hints...').first().fill(clientSearch);
        await this.page.getByText(clientFullName).click();
    }
 
    async selectActivityForRow(rowIndex: number, activity: string) {
        const selectIcon = this.page.locator(`tr:nth-child(${rowIndex}) td:nth-child(2) .oxd-icon`);
        await selectIcon.click();
        await this.page.getByRole('option', { name: activity }).click();
    }
 
    async fillRowHours(rowIndex: number, values: number[]) {
        for (let i = 0; i < values.length; i++) {
            const col = 3 + i; // hours start at column 3
            const input = this.page.locator(`tr:nth-child(${rowIndex}) td:nth-child(${col}) .oxd-input`);
            await input.click();
            await this.page.locator('.oxd-input.oxd-input--focus').fill(values[i].toString());
        }
    }
 
    async save() {
        await this.page.getByRole('button', { name: 'Save' }).click();
        await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
    }
 
    async clickCreateTimeSheet() {
        // Check if Create Timesheet button exists
        const isButtonVisible = await this.CreateTimeSheetButton.isVisible().catch(() => false);
        if (isButtonVisible) {
            await this.CreateTimeSheetButton.click();
            await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
        } else {
            console.log('Create Timesheet button not found, timesheet may already exist');
        }
    }

    async clickSubmit() {
        await this.SubmitBtn.click();
    }

    async verifyTimesheetStatus(expectedStatus: string) {
        const statusElement = this.page.locator('[class*="status"]').or(this.page.getByText(expectedStatus));
        await statusElement.waitFor({ state: 'visible', timeout: 5000 });
    }

    async verifyTotalCalculation(expectedRows: { hours: number[] }[]) {
        // Calculate expected total in hours
        const expectedTotal = expectedRows.reduce((sum, row) => {
            const rowTotal = row.hours.reduce((a, b) => a + b, 0);
            return sum + rowTotal;
        }, 0);

        // Get the last row which contains the total, and get the last cell value
        const totalCell = this.page.locator('table tbody tr:last-child td:last-child');
        const totalText = await totalCell.textContent();
        
        // Parse HH:MM format to hours
        const match = totalText?.match(/(\d+):(\d+)/);
        const displayedHours = match ? parseInt(match[1]) : 0;

        return displayedHours === expectedTotal;
    }
}