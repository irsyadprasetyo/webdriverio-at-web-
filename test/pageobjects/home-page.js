import locHomepage from './locators/loc-homepage.js';
import BasePage from './helper/base-page.js';
import 'dotenv/config';
import * as assert from 'node:assert';

class HomePage extends BasePage {
  async openVoila(path) {
    await this.openVoilaHomePage(path);
  }

  async isOnHomePage() {
    assert.true(this.isDisplayed(locHomepage.shoppingBag));
  }

  async handleBottomSheetGetApp() {
    const timeout = process.env.STEP_TIMEOUT;
    try {
      await this.clickOn($(locHomepage.buttonNowPopup));
    } catch (error) {
      console.log(`Pop-up was not found within ${timeout}ms: ${error.message}`);
    }
  }
}

export default new HomePage();