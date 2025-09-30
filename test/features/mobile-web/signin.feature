@mobile.web @login
Feature: Sign in with existing account on voila mweb platform

  Background:
    Given user visit voila homepage

  @positive @test.icad @virtual.acc
  Scenario: Verify user successfully sign in existing account with email and password on sign in page
    And user click "Account" on navbar
    And user click "Sign In" on account page
    And user sign in with email using order history account
