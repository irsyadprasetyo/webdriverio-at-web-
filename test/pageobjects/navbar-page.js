import { BasePage } from './index.js';
import locNavbar from './locators/loc-navbar.js';

class NavbarPage extends BasePage {
  async clickNavbar(option) {
    if (!option) {
      throw new Error('Navbar option must be provided.');
    }

    const opt = option.toLowerCase();
    switch (opt) {
      case 'home':
        this.ele = $(locNavbar.homepage);
        await this.clickOn(this.ele);
        break;
      default:
        this.ele = $(locNavbar.navbar(opt));
        await this.clickOn(this.ele);
        break;
    }
  }
}

export default new NavbarPage();