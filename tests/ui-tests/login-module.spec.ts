import { expect } from '@playwright/test';
import { test } from '../../fixtures/hooks-fixture';
import loginModuleData from '../../data/login-module-data.json';

test.use({
    storageState: {
        cookies: [],
        origins: []
    }
})

test('[Login] Verify that the user cannot login with an invalid password', {
    tag: ['@UI', '@UAT'],
    annotation: {
        type: 'Test Case Link',
        description: 'https://github.com/microsoft/playwright/issues/23180',
    }
}, async ({ loginPage, gotoUrl, commonUtils }) => {
    const username = commonUtils.decryptData(process.env.USER_NAME!);
    await loginPage.loginOrangeHRM(username, loginModuleData.wrong_password);
    await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text);
    await expect(loginPage.usernameInput).toBeVisible();
})

test.describe('Invalid Login Test', {
    tag: '@InvalidLogin',
    annotation: {
        type: 'Story Link',
        description: 'https://github.com/microsoft/playwright/issues/23180'
    }
}, async () => {
    test('[Login] Verify that the user cannot login with an invalid username', {
        tag: ['@UI', '@UAT'],
        annotation: {
            type: 'Test Case Link',
            description: 'https://github.com/microsoft/playwright/issues/23180',
        }
    }, async ({ loginPage, gotoUrl, commonUtils }) => {
        const password = commonUtils.decryptData(process.env.PASSWORD!);
        await loginPage.loginOrangeHRM(loginModuleData.wrong_username, password);
        await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text);
        await expect(loginPage.usernameInput).toBeVisible();
    })

    test('[Login] Verify that the user cannot login with both an invalid username and password', {
        tag: ['@UI', '@DEV'],
        annotation: {
            type: 'Test Case Link',
            description: 'https://github.com/microsoft/playwright/issues/23180',
        }
    }, async ({ loginPage, gotoUrl }) => {
        await loginPage.loginOrangeHRM(loginModuleData.wrong_username, loginModuleData.wrong_password);
        await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text);
        await expect(loginPage.usernameInput).toBeVisible();
    })
})

test('[Login] Verify that the user can login with valid username and password', {
    tag: ['@VISUAL', '@UAT'],
    annotation: {
        type: 'Test Case Link',
        description: 'https://github.com/microsoft/playwright/issues/23180',
    }
}, async ({ loginPage, gotoUrl, commonUtils, leftNavigationPage }) => {
    const userName = commonUtils.decryptData(process.env.USER_NAME!);
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    
    await loginPage.loginOrangeHRM(userName, password);
    await expect(leftNavigationPage.orangeHrmLogo).toHaveScreenshot('OrangeHrmBrandLogo.png' );
    await expect(leftNavigationPage.leftNavigationPanel).toHaveScreenshot('LeftNavPanel.png' );

})

