/// <reference types="cypress" />

import { Locators } from '../locators';

export default class Login {
  validLogin() {
    const userCredentials = Cypress.env('user');
    cy.get(Locators.inputs.emailInput).type(userCredentials.email);
    cy.get(Locators.inputs.passwordInput).type(userCredentials.password);
    cy.get(Locators.buttons.submitButton).click();
    return userCredentials;
  }

  invalidLogin(userEmail, password) {
    cy.get(Locators.inputs.emailInput).clear().type(userEmail);
    cy.get(Locators.inputs.passwordInput).clear().type(password);
    cy.get(Locators.buttons.submitButton).click();
  }
}
