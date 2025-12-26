import { test, expect } from "@playwright/test";
import { RecruitmentPage } from "../page-object-models/Recruitment/RecruitmentPage";
import { VacancyPage } from "../page-object-models/Recruitment/NavVacanciesPage";
import { AddVacancy } from "../page-object-models/Recruitment/AddVacancy";
import { LoginPage } from "../page-object-models/Login/LoginPage";
import { EditVacancy } from "../page-object-models/Recruitment/EditVacancy";
import { SearchVacancy } from "../page-object-models/Recruitment/SearchVacancy";
import { DeleteVacancy } from "../page-object-models/Recruitment/DeleteVacancy";
import * as data from "../test_data/vacancy.json";
import * as empData from "../test_data/employeeData.json";

test("Add Job Vacancy - Test Case 5", async ({ page }) => {

    const login = new LoginPage(page);
    const recruitment = new RecruitmentPage(page);
    const navVacancies = new VacancyPage(page);
    const addVacancy = new AddVacancy(page);
    const editVacancy = new EditVacancy(page);
    const searchVacancy = new SearchVacancy(page);
    const deleteVacancy = new DeleteVacancy(page);

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await login.login(empData.login.username, empData.login.password);
    await recruitment.navigateToRecruitmentModule();
    await navVacancies.navigateToVacancyPage();
    await addVacancy.addNewVacancy(
        data.vacancyName,
        data.JobTitle,
        data.HintHiringManager,
        data.HiringManager
    );

    await addVacancy.verifyVacancyAdded();

    await navVacancies.navigateToVacancyPage();
    await searchVacancy.searchForVacancy(
        data.vacancyName,
        data.JobTitle,
        data.HintHiringManager
    );
    await editVacancy.editExistingVacancy(
        data.vacancyName,
    );

    await navVacancies.navigateToVacancyPage();
    await searchVacancy.searchForVacancy(
        data.vacancyName,
        data.JobTitle,
        data.HintHiringManager
    );

    await deleteVacancy.deleteExistingVacancy();

    await deleteVacancy.verifyVacancyDeleted();

});
