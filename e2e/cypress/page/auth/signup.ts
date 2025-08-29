/// <reference types="cypress" />

import { Locators } from '../locators';
import { verifyAndVisitLinkInIframe } from '../../lib/utils';

export default class SignUp {
  userSignUp(userName, userPassword) {
    cy.visit('/register');
    cy.get(Locators.inputs.emailInput).type(`${userName}@itobuz.com`);
    cy.get(Locators.inputs.passwordInput).type(userPassword);
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.toastMsg).should(
      'contain.text',
      'Please check your email for verification'
    );
    cy.wait(1000);
    cy.visit(Cypress.env('mailHogUrl'));
    cy.wait(3000);

    cy.get(Locators.mailHogInbox.mailTo)
      .should('contain.text', `${userName}@itobuz.com`)
      .click();
    verifyAndVisitLinkInIframe('Welcome to Nest Starter Template!');
  }

  invalidSignUp(email, pwd) {
    cy.visit('/register');
    cy.get(Locators.inputs.emailInput).clear().type(email);
    cy.get(Locators.inputs.passwordInput).clear().type(pwd);
    cy.get(Locators.buttons.submitButton).click();
  }
}
