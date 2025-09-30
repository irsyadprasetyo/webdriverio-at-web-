import { When } from '@wdio/cucumber-framework';
import loginPage from '../pageobjects/login-page.js';
import accountPage from '../pageobjects/account-page.js';
import { getConfigData } from '../pageobjects/helper/get-config-helper.js';

When('user click {string} on account page', async (option) => {
  await accountPage.clickButtonOnAccountPage(option.toLowerCase());
});

When('user sign in with email using order history account', async function () {
  let key;
  const tagsData = this.tags;
  switch (true) {
    case tagsData.includes('@virtual.acc'):
      key = 'data_va';
      break;
    case tagsData.includes('@bank.transfer'):
      key = 'data_bank_transfer';
      break;
    case tagsData.includes('@cc.debit'):
      key = 'data_cc_debit';
      break;
    default:
      key = 'data_va';
      break;
  }

  // NOTE: You'll also need to get the configData here
  const configData = getConfigData('order_hist');
  const userData = configData[key];
  await loginPage.login(userData.username, userData.password);
});