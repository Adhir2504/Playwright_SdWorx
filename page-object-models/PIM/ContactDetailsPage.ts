import { Page } from '@playwright/test';

export class EmployeeContactPage {
    constructor(public page: Page) {}

    get employeeProfile() { return this.page.getByRole('button').filter({ hasText: /^$/ }).nth(3)}
    get contactDetailsTab() { return this.page.getByRole('link', { name: 'Contact Details' }); }
    get street1() { return this.page.getByRole('textbox').nth(1); }
    get street2() { return this.page.getByRole('textbox').nth(2); }
    get city() { return this.page.getByRole('textbox').nth(3); }
    get state() { return this.page.getByRole('textbox').nth(4); }
    get zipCode() { return this.page.getByRole('textbox').nth(5); }
    get country() { return this.page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow'); }
    get CountryDropdown() { return this.page.locator("//div[@role='listbox' or @aria-haspopup='listbox']");}
    get homeTelephone() { return this.page.locator('div:nth-child(6) > .oxd-grid-3 > div > .oxd-input-group > div:nth-child(2) > .oxd-input').first(); }
    get mobile() { return this.page.locator('div:nth-child(6) > .oxd-grid-3 > div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-input'); }
    get workTelephone() { return this.page.locator('div:nth-child(6) > .oxd-grid-3 > div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-input'); }
    get workEmail() { return this.page.locator('div:nth-child(9) > .oxd-grid-3 > div > .oxd-input-group > div:nth-child(2) > .oxd-input').first(); }
    get otherEmail() { return this.page.locator('div:nth-child(9) > .oxd-grid-3 > div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-input'); }
    get saveBtn() { return this.page.getByRole('button', { name: 'Save' }); }
    get addBtn() { return this.page.getByRole('button', { name: ' Add' }); }
    get browseBtn() { return this.page.locator('.oxd-icon.bi-upload'); }
    get uploadBtn() { return this.page.getByRole('button', { name: 'Save' }).nth(1); }

    async navigateToContactDetails(street1: string, street2: string, city: string, state: string, zip: string, country: string, homeTel: string, mobile: string, workTel: string, workEmail: string, otherEmail: string) {
        await this.employeeProfile.click();
        await this.contactDetailsTab.click();
        await this.street1.fill(street1);
        await this.street2.fill(street2);
        await this.city.fill(city);
        await this.state.fill(state);
        await this.zipCode.fill(zip);

        await this.country.click();
        await this.CountryDropdown.waitFor({ state: 'visible', timeout: 5000 });
        await this.CountryDropdown.getByRole('option', { name: country }).click();
        
        await this.homeTelephone.fill(homeTel);
        await this.mobile.fill(mobile);
        await this.workTelephone.fill(workTel);
        await this.workEmail.fill(workEmail);
        await this.otherEmail.fill(otherEmail);
        await this.saveBtn.click();
    }
    async uploadAttachment(filePath: string) {
        await this.addBtn.click();
        const [fileChooser] = await Promise.all([
            this.page.waitForEvent('filechooser'),
            this.browseBtn.click()
        ]);
        await fileChooser.setFiles(filePath);
        await this.uploadBtn.click();
    }
}

