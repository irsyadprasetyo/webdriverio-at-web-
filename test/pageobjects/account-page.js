import BasePage from './helper/base-page.js';
import locAccountpage from './locators/loc-accountpage.js';

class AccountPage extends BasePage {
  async clickButtonOnAccountPage(option) {
    let element;

    switch (option.toLowerCase()) {
      case 'sign in':
        element = locAccountpage.buttonSignIn;
        break;
      case 'register':
        element = locAccountpage.buttonRegister;
        break;
      case 'my profile':
        element = locAccountpage.buttonMyProfile;
        break;
      case 'my address':
        element = locAccountpage.buttonMyAddress;
        break;
      case 'sign out':
        element = locAccountpage.buttonSignOut;
        break;
      default:
        throw new Error(`The option "${option}" is not a valid button to click.`);
    }
    await this.clickOn(element);
  }
}

export default new AccountPage();