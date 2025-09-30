class LocatorAccountPage {
  static buttonRegister = "button[data-test-id='CT_RegisterButton_Profile']"
  static buttonSignIn = "button[data-test-id='CT_SignInButton_Profile']"
  static buttonMyProfile = "a[href='/account/my-profile']"
  static buttonMyAddress = "a[href='/account/address']"
  static buttonOrderHist = "a[href*='order/history']"
  static buttonSignOut = "div[data-test-id='CT_Logout']"
}

export default LocatorAccountPage;