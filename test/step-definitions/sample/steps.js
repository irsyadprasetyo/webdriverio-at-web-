import { Given, When, Then } from '@wdio/cucumber-framework';
import SampleLoginPage from '../../pageobjects/sample/sample-login-page.js';
import SampleSecurePage from '../../pageobjects/sample/sample-secure-page.js';

Given(/^I am on the login page$/, async () => {
    await SampleLoginPage.openSample();
});

When(/^I login with username "([^"]*)" and password "([^"]*)"$/, async (username, password) => {
    await SampleLoginPage.login(username, password);
});

Then(/^I should see the secure page$/, async () => {
    await expect(SampleSecurePage.flashAlert).exists;
});

Then(/^I should see an error message$/, async () => {
    await expect(SampleLoginPage.flashAlert).exists;
});
