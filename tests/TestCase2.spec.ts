import { test, expect } from "@playwright/test";
import { LoginPage } from "../page-object-models/Login/LoginPage";
import { PimPage } from "../page-object-models/PIM/PimPage";
import { EmployeeListPage } from "../page-object-models/PIM/EmployeeListPage";
import { EmployeeContactPage } from "../page-object-models/PIM/ContactDetailsPage";
import * as data from "../test_data/employeeData.json";
import * as data2 from "../test_data/filePath.json";

test("Add Employee Contact Details - Test Case 2", async ({ page }) => {

    const login = new LoginPage(page);
    const pim = new PimPage(page);
    const empList = new EmployeeListPage(page);
    const empDetails = new EmployeeContactPage(page);

    // 1. Navigate
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // 2. Login
    await login.login(data.login.username, data.login.password);

    await pim.navigateToPimModule();

    // 3. Go to Employee List and select employee
    const fs = require('fs');
    const generatedIds = JSON.parse(fs.readFileSync('./test_data/generatedId.json', 'utf-8'));

    // Find the specific employee by name
    const employee = generatedIds.find((emp: any) => 
        emp.firstName === data.employee.firstName && 
        emp.lastName === data.employee.lastName
    );

    const generatedId = employee.employeeId;
    await empList.navigateToEmployeeList(data.employee.firstName, generatedId);

    // 4. Fill Contact Details
    await empDetails.navigateToContactDetails(
        data.address.street1,
        data.address.street2,
        data.address.city,
        data.address.state,
        data.address.zipCode,
        data.address.country,
        data.telephone.homeTelephone,
        data.telephone.mobile,
        data.telephone.workTelephone,
        data.email.workEmail,
        data.email.otherEmail
    );
    await empDetails.uploadAttachment(data2.path);

});
