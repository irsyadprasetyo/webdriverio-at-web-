import { When } from '@wdio/cucumber-framework';
import navbarPage from '../pageobjects/navbar-page.js';

When('user click {string} on navbar', async (option) => {
  await navbarPage.clickNavbar(option);
});