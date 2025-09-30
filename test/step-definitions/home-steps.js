import { Given } from '@wdio/cucumber-framework';
import homePage from '../pageobjects/home-page.js';

Given('user visit voila homepage', async () => {
  await homePage.openVoila();
  await homePage.handleBottomSheetGetApp();
});
