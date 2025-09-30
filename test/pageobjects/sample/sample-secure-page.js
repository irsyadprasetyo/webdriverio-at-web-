import BasePage from '../helper/base-page.js';

class SampleSecurePage extends BasePage {
    get flashAlert() { return $('#flash'); }

    openSample() {
        return super.openSample('/secure');
    }
}

export default new SampleSecurePage();
