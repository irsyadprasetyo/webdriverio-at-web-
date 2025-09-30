import { $ } from '@wdio/globals';
import BasePage from '../helper/base-page.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class SampleLoginPage extends BasePage {
  /**
   * define selectors using getter methods
   */
  get inputUsername() {
    return $('#username');
  }

  get inputPassword() {
    return $('#password');
  }

  get btnSubmit() {
    return $('button[type="submit"]');
  }

  /**
   * a method to encapsule automation code to interact with the page
   * e.g. to login using username and password
   */
  async login(username, password) {
    await this.typeOn(this.inputUsername, username)
    await this.typeOn(this.inputPassword, password);
    await this.clickOn(this.btnSubmit);
  }

  /**
   * overwrite specific options to adapt it to page object
   */
  openSample() {
    return super.openSample('login');
  }
}

export default new SampleLoginPage();
