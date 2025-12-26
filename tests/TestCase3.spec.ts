import { test, expect } from "@playwright/test";
import { LoginPage } from "../page-object-models/Login/LoginPage";
import { PimPage } from "../page-object-models/PIM/PimPage";
import { DeleteEmployeePage } from "../page-object-models/PIM/DeleteEmployeePage";
import * as data from "../test_data/employeeData.json";

test("Delete Employee - Test Case 3", async ({ page }) => {

    const login = new LoginPage(page);
    const pim = new PimPage(page);
    const deleteEmp = new DeleteEmployeePage(page);

    // 1. Navigate
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // 2. Login
    await login.login(data.login.username, data.login.password);

    // 3. Navigate to PIM module
    await pim.navigateToPimModule();

    // 4. Read employee data from generatedId.json
    const fs = require('fs');
    const generatedIds = JSON.parse(fs.readFileSync('./test_data/generatedId.json', 'utf-8'));

    // Find the specific employee by name
    const employee = generatedIds.find((emp: any) => 
        emp.firstName === data.employee.firstName && 
        emp.lastName === data.employee.lastName
    );

    if (!employee) {
        throw new Error(`Employee ${data.employee.firstName} ${data.employee.lastName} not found in generatedId.json`);
    }

    // 5. Search for employee and delete using employee ID
    await deleteEmp.deleteEmployee(data.employee.firstName, employee.employeeId);

    // 6. Confirm deletion
    await deleteEmp.confirmDeletion();

    // 7. Verify success message is displayed
    const isDeleted = await deleteEmp.verifyEmployeeDeleted();
    await expect(isDeleted).toBeTruthy();

    // 8. Verify employee no longer appears in the list
    const notFound = await deleteEmp.searchEmployeeNotFound(data.employee.firstName, employee.employeeId);
    await expect(notFound).toBeTruthy();

    // 9. Remove deleted employee from generatedId.json
    const updatedIds = generatedIds.filter((emp: any) => 
        !(emp.firstName === data.employee.firstName && emp.lastName === data.employee.lastName)
    );
    fs.writeFileSync('./test_data/generatedId.json', JSON.stringify(updatedIds, null, 2));
});
