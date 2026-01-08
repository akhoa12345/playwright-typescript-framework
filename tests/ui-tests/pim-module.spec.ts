import { expect } from '@playwright/test';
import { test } from '../../fixtures/hooks-fixture';
import pimModuleData from '../../data/pim-module-data.json';

test('[PIM] Verify that a new employee is successfully created under the PIM module', {
    tag: ['@UI', '@UAT'],
    annotation: {
        type: 'Test Case Link',
        description: 'https://github.com/microsoft/playwright/issues/23180',
    }
}, async ({ gotoUrl, pimPage, leftNavigationPage }) => {
    await test.step('Open PIM Module', async () => {
        await leftNavigationPage.openPimModule();
    })

    await test.step('Add Employee in PIM Module', async () => {
        await pimPage.addEmployee(pimModuleData.first_name, pimModuleData.middle_name, pimModuleData.last_name);
        await expect(pimPage.newEmployeeNameHeading).toHaveText(`${pimModuleData.first_name} ${pimModuleData.last_name}`);
    })
})
