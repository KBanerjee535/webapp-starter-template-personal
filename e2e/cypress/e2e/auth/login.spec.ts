/// <reference types="cypress" />
/// <reference types="cypress-network-idle" />

import { faker } from '@faker-js/faker';
import login from '../../page/auth/login';
import { Locators } from '../../page/locators';

const loginPage = new login();

describe('Login flow', () => {
  it('Valid Login Test', () => {
    cy.visit('/login');
    cy.get(Locators.header.loginPageHeader).should(
      'contain.text',
      'Login To Your Account'
    );
    loginPage.validLogin();
    cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    cy.get(Locators.dashboardNavBar.logoutLink).click();
    cy.get(Locators.header.loginPageHeader).should(
      'contain.text',
      'Login To Your Account'
    );
  });

  it('Invalid login test', () => {
    const userCredentials = Cypress.env('user');
    cy.visit('/login');
    loginPage.invalidLogin(' ', ' ');
    cy.get(Locators.alert.validationAlert)
      .first()
      .should('contain.text', 'Invalid email');
    cy.get(Locators.alert.validationAlert)
      .last()
      .should('contain.text', 'Password is required');
    loginPage.invalidLogin(userCredentials.email, faker.random.numeric(4));
    cy.get(Locators.alert.toastMsg).should(
      'contain.text',
      'Invalid email or password'
    );
    loginPage.invalidLogin('test@test.com', userCredentials.password);
    cy.get(Locators.alert.toastMsg).should(
      'contain.text',
      'Invalid email or password'
    );
  });
});
