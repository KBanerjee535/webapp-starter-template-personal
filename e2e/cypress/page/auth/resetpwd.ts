/// <reference types="cypress" />

import { faker } from '@faker-js/faker';
import { Locators } from '../locators';
import { verifyAndVisitLinkInIframe } from '../../lib/utils';

export default class ResetPwd {
  passwordValidationCheck(userPassword) {
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.validationAlert)
      .first()
      .should('contain.text', 'Password must be at least 8 characters long');

    cy.get(Locators.inputs.passwordInput).type(faker.random.numeric(4));
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.validationAlert)
      .first()
      .should('contain.text', 'Password must be at least 8 characters long');

    cy.get(Locators.inputs.passwordInput).clear().type(faker.random.numeric(8));
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.validationAlert)
      .first()
      .should(
        'contain.text',
        'Password must contain at least one letter, one number, and one special character'
      );

    cy.get(Locators.inputs.passwordInput).clear().type(userPassword);
    cy.get(Locators.inputs.confirmPasswordInput).type(faker.random.numeric(4));
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.validationAlert)
      .last()
      .should('contain.text', 'Confirm Password not matched!');
  }

  resetPwd(userName, userPassword) {
    cy.get(Locators.inputs.emailInput).type(' ');
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.validationAlert)
      .first()
      .should('contain.text', 'Invalid email');
    cy.get(Locators.inputs.emailInput)
      .clear()
      .type(`${faker.name.firstName()}@${faker.lorem.word()}`);
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.validationAlert).should(
      'contain.text',
      'Invalid email'
    );

    cy.get(Locators.inputs.emailInput).clear().type(`${userName}@itobuz.com`);
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.toastMsg).should(
      'contain.text',
      'Password reset link sent to your email'
    );
    cy.wait(3000);
    cy.visit(Cypress.env('mailHogUrl'));
    cy.get('body div:nth-child(1) > div.col-md-3 > div')
      .should('contain.text', `${userName}@itobuz.com`)
      .click();
    verifyAndVisitLinkInIframe('Password reset request');
    this.passwordValidationCheck(userPassword);
    cy.get(Locators.inputs.passwordInput).clear().type(userPassword);
    cy.get(Locators.inputs.confirmPasswordInput).clear().type(userPassword);
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.toastMsg).should(
      'contain.text',
      'Password Changed Successfully. Please login'
    );
  }
}
