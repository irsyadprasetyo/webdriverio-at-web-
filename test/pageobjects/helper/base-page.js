import { browser } from '@wdio/globals';

/**
 * main page object containing all methods, selectors and functionality
 * that is shared across all page objects
 */
export default class BasePage {
  constructor() {
    this.defaultTimeout = parseInt(process.env.EXPLICIT_WAIT || '5000', 10); // 10s default
  }

  /**
   * Opens a sub page of the page
   * @param path path of the sub page (e.g. /path/to/page.html)
   */
  openSample(path) {
    return browser.url(`https://the-internet.herokuapp.com/${path}`);
  }

  openVoilaHomePage(path = '') {
    return browser.url(path);
  }

  // ---------- Generic Wait Helpers ---------- //

  /**
   * Wait until element is visible
   * @param {string} locator - Selector of the element
   * @param {number} [timeout] - Timeout in ms
   * @returns {Promise<WebdriverIO.Element>}
   */
  async waitUntilVisible(locator, timeout = this.defaultTimeout) {
    const elem = await $(locator);
    await elem.waitForDisplayed({ timeout });
    return elem;
  }

  /**
   * Wait until element is clickable and return it
   * @param {string|WebdriverIO.Element} locator - selector or element
   * @param {number} [timeout=this.defaultTimeout] - wait timeout in ms
   * @returns {Promise<WebdriverIO.Element>}
   */
  async waitUntilClickable(locator, timeout = this.defaultTimeout) {
    const elem = (typeof locator === 'string') ? await $(locator) : locator;
    await elem.waitForClickable({ timeout });
    return elem;
  }

  /**
   * Wait until element exists in DOM
   * @param {string} locator
   * @param {number} [timeout]
   */
  async waitUntilPresent(locator, timeout = this.defaultTimeout) {
    const elem = await $(locator);
    await elem.waitForExist({ timeout });
    return elem;
  }

  /**
   * Wait until element is not visible
   * @param {string} locator
   * @param {number} [timeout]
   */
  async waitUntilInvisible(locator, timeout = this.defaultTimeout) {
    const elem = await $(locator);
    return elem.waitForDisplayed({
      timeout,
      reverse: true,
    });
  }

  // ---------- Actions ---------- //

  /**
   * Clicks on an element
   * @param {Promise<void>} locator - selector or element
   * @param {number} [timeout=this.defaultTimeout] - wait timeout in ms
   */
  async clickOn(locator, timeout = this.defaultTimeout) {
    const elem = await this.waitUntilClickable(locator, timeout);
    if (await elem.isClickable()) {
      await elem.click();
    } else {
      throw new Error(`Element not clickable: ${locator}`);
    }
  }

  /**
   * Click on an element with retry if first fails
   * @param {string} locator
   */
  async clickWithTryCatch(locator) {
    try {
      await this.clickOn(locator);
    } catch (err) {
      await this.clickOn(locator);
    }
  }

  /**
   * Wait until element is visible and return it
   * @param {string|WebdriverIO.Element} locator - selector or element
   * @param {number} [timeout=this.defaultTimeout] - wait timeout in ms
   * @returns {Promise<WebdriverIO.Element>}
   */
  async waitUntilVisible(locator, timeout = this.defaultTimeout) {
    const elem = (typeof locator === 'string') ? await $(locator) : locator;
    await elem.waitForDisplayed({ timeout });
    return elem;
  }

  /**
   * Types text into an input field after ensuring it's visible
   * @param {string|WebdriverIO.Element} locator - selector or element
   * @param {string} text - text to type
   */
  async typeOn(locator, text) {
    const elem = await this.waitUntilVisible(locator);

    // Clear first to avoid leftover input
    await elem.clearValue();

    // Defensive check: only type if text is not null/undefined
    if (typeof text === 'string' && text.length > 0) {
      await elem.setValue(text);
    }
  }

  /**
   * Hover to element
   * @param {string} locator
   */
  async hoverTo(locator) {
    const elem = await this.waitUntilVisible(locator);
    await elem.moveTo();
  }

  /**
   * Navigate to a relative path
   * @param {string} path
   */
  async openAt(path) {
    await browser.url(path);
  }

  /**
   * Opens a sample sub page
   * @param {string} path
   */
  async openSample(path) {
    return browser.url(`https://the-internet.herokuapp.com/${path}`);
  }

  /**
   * Maximize browser window
   */
  async maximize() {
    await browser.maximizeWindow();
  }

  /**
   * Set custom window size
   * @param {number} width
   * @param {number} height
   */
  async setScreenSize(width, height) {
    await browser.setWindowSize(width, height);
  }

  // ---------- Getters ---------- //

  /**
   * Get text of an element
   * @param {string} locator
   */
  async getText(locator) {
    const elem = await this.waitUntilVisible(locator);
    return elem.getText();
  }

  /**
   * Get attribute of an element
   * @param {string} locator
   * @param {string} attribute
   */
  async getAttribute(locator, attribute) {
    const elem = await this.waitUntilVisible(locator);
    return elem.getAttribute(attribute);
  }

  /**
   * Get current URL
   */
  async getCurrentUrl() {
    return browser.getUrl();
  }

  /**
   * Get current page title
   */
  async getTitle() {
    return browser.getTitle();
  }

  /**
   * Get all window handles
   */
  async getWindowHandles() {
    return browser.getWindowHandles();
  }

  // ---------- JS Executor ---------- //

  /**
   * Run custom JS on browser
   * @param {string|Function} script
   * @param {...*} args
   */
  async evaluateJavascript(script, ...args) {
    return browser.execute(script, ...args);
  }

  // ---------- Select Helpers ---------- //

  /**
   * Select dropdown option by index
   */
  async selectByIndex(locator, index) {
    const elem = await this.waitUntilVisible(locator);
    await elem.selectByIndex(index);
  }

  /**
   * Select dropdown option by value
   */
  async selectByValue(locator, value) {
    const elem = await this.waitUntilVisible(locator);
    await elem.selectByAttribute('value', value);
  }

  /**
   * Select dropdown option by visible text
   */
  async selectByVisibleText(locator, text) {
    const elem = await this.waitUntilVisible(locator);
    await elem.selectByVisibleText(text);
  }

  /**
   * Deselect all options in multi-select
   */
  async deselectAll(locator) {
    const elem = await this.waitUntilVisible(locator);
    const options = await elem.$$('option:checked');
    for (const opt of options) {
      await opt.click();
    }
  }

  // ---------- Alert ---------- //

  /**
   * Get alert text
   */
  async getAlert() {
    return browser.getAlertText();
  }

  /**
   * Accept alert
   */
  async acceptAlert() {
    await browser.acceptAlert();
  }

  /**
   * Dismiss alert
   */
  async dismissAlert() {
    await browser.dismissAlert();
  }

  // ---------- Misc ---------- //

  /**
   * Pause execution
   * @param {number} seconds
   */
  async waitABit(seconds) {
    await browser.pause(seconds * 1000);
  }

  /**
   * Check if element is displayed
   * @param {string} locator
   */
  async isDisplayed(locator) {
    try {
      const elem = await $(locator);
      return elem.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Check if element is enabled
   * @param {string} locator
   */
  async isEnabled(locator) {
    try {
      const elem = await $(locator);
      return elem.isEnabled();
    } catch {
      return false;
    }
  }

  /**
   * Wait until page load is complete
   */
  async isLoadComplete() {
    return browser.waitUntil(
      async () =>
        (await browser.execute('return document.readyState')) === 'complete',
      {
        timeout: 7000,
        timeoutMsg: 'BasePage did not load completely within 7s',
      },
    );
  }
}