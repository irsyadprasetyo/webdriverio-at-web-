class LocatorNavbarMobileWeb {
  static homepage = 'div[data-test-id=\'CT_home_navigation-item_0\']';

  static navbar(opt) {
    return `//a[@data-test-id='CT_home_navigation-link' and contains(@href, '${opt.toLowerCase()}')]`;
  }
}

export default LocatorNavbarMobileWeb;