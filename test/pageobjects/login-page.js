import { BasePage } from './index.js';
import loc from './locators/loc-login.js';

class LoginPage extends BasePage {
  async fillEmailOrPhone(emailOrPhone) {
    await this.typeOn($(loc.inputEmailOrPhone), emailOrPhone);
  }

  async fillPassword(password) {
    await this.typeOn($(loc.inputPassword), password);
  }

  async clickSignInButton() {
    await this.clickOn($(loc.btnSignIn));
    await this.isLoadComplete();
  }

  async login(emailOrPhone, password) {
    await this.fillEmailOrPhone(emailOrPhone);
    await this.fillPassword(password);
    await this.clickSignInButton();x
  }
}

export default new LoginPage();