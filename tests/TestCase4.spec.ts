import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-object-models/Login/LoginPage';
import { TimePage } from '../page-object-models/Time/TimePage';
import * as empData from '../test_data/employeeData.json';
import * as timeData from '../test_data/timeEntryData.json';
 
test('time entry flow using POM', async ({ page }) => {
  const login = new LoginPage(page);
  await login.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  await login.login(empData.login.username, empData.login.password);
 
  const time = new TimePage(page);
  await time.openTimeModule();
  await time.selectEmployee(empData.employee.firstName);
  await time.clickView();
  await time.clickCreateTimeSheet();
  await time.clickEdit();
 
  // First row: select client/project/activity and fill hours
  await time.selectClientOnFirstRow(timeData.rows[0].clientCode, timeData.rows[0].client);
  await time.selectProjectOption(timeData.rows[0].project);
  await time.fillFirstRowNumbers(timeData.rows[0].hours);
 
  // Add second row and fill
  await time.clickAddRow();
  await time.setClientOnRow(2, timeData.rows[1].clientCode, timeData.rows[1].client);
  await time.selectActivityForRow(2, timeData.rows[1].activity);
  await time.fillRowHours(2, timeData.rows[1].hours);
 
  // Add third row and fill
  await time.clickAddRow();
  await time.setClientOnRow(3, timeData.rows[2].clientCode, timeData.rows[2].client);
  await time.selectActivityForRow(3, timeData.rows[2].activity);
  await time.fillRowHours(3, timeData.rows[2].hours);
 
  // Save
  await time.save();

  await time.clickSubmit();

  // Verify timesheet status is Submitted
  await time.verifyTimesheetStatus('Submitted');

  // Verify total calculation
  const isTotalCorrect = await time.verifyTotalCalculation(timeData.rows);
  await expect(isTotalCorrect).toBeTruthy();
});
