import { Page } from '@playwright/test';

export class DeleteEmployeePage {
    constructor(public page: Page) {}

    get employeeTable() { return this.page.locator("//a[normalize-space()='Employee List']"); }
    get employeename() { return this.page.getByRole('textbox', { name: 'Type for hints...' }).first(); }
    get employeeId() { return this.page.getByRole('textbox').nth(2); }
    get serachEmployeeBtn() { return this.page.locator("//button[@type='submit']"); }
    get deleteBtn() { return this.page.getByRole('button').filter({ hasText: /^$/ }).nth(4); }
    get confirmDeleteBtn() { return this.page.getByRole('button', { name: 'Yes, Delete' }); }
    get successMessage() { return this.page.locator(".oxd-toast--success"); }
    get noRecordsMessage() { return this.page.locator("//div[contains(text(), 'No Records Found')]"); }

    async navigateToEmployeeList(employeeName: string) {
        await this.employeeTable.click();
        await this.employeename.fill(employeeName);
        await this.serachEmployeeBtn.click();
    }

    async deleteEmployee(employeeName: string, employeeId?: string) {
        // Navigate to employee list
        await this.employeeTable.click();
        await this.employeename.fill(employeeName);
        
        // Fill employee ID if provided
        if (employeeId) {
            await this.employeeId.fill(employeeId);
        }
        
        await this.serachEmployeeBtn.click();
        
        // Wait for search results to load
        await this.page.waitForLoadState('networkidle');
        
        // Click delete button
        await this.deleteBtn.waitFor({ state: 'visible', timeout: 5000 });
        await this.deleteBtn.click();
    }

    async confirmDeletion() {
        // Wait for confirmation dialog
        await this.confirmDeleteBtn.waitFor({ state: 'visible', timeout: 5000 });
        await this.confirmDeleteBtn.click();
    }

    async verifyEmployeeDeleted() {
        // Wait for success message
        await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
        
        // Verify success message is displayed
        const messageText = await this.successMessage.textContent();
        return messageText?.includes('Successfully') || messageText?.includes('success');
    }

    async searchEmployeeNotFound(employeeName: string, employeeId?: string) {
    // Clear previous search
        await this.employeeTable.click();
        await this.employeename.clear();
        await this.employeeId.clear();
        
        // Search for employee again with ID for accuracy
        await this.employeename.fill(employeeName);
        
        // Fill employee ID if provided
        if (employeeId) {
            await this.employeeId.fill(employeeId);
        }
        
        await this.serachEmployeeBtn.click();
        
        // Wait for page load
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(1000);
        
        // Check if "No Records Found" message appears or table is empty
        const noRecordsVisible = await this.noRecordsMessage.isVisible().catch(() => false);
        const tableBody = await this.page.locator('tbody tr').count();
        
        return noRecordsVisible || tableBody === 0;
    }
}
