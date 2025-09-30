Feature: Login functionality
  As a user
  I want to log in with valid and invalid credentials
  So that I can access secure areas of the application

  @desktop @positive
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I login with username "tomsmith" and password "SuperSecretPassword!"
    Then I should see the secure page

  @mobile.web @negative
  Scenario: Failed login with invalid credentials
    Given I am on the login page
    When I login with username "wrongUser" and password "wrongPass"
    Then I should see an error message
