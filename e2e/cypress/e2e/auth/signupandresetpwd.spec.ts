/// <reference types="cypress" />
/// <reference types="cypress-network-idle" />

import { faker } from '@faker-js/faker';
import { Locators } from '../../page/locators';
import signup from '../../page/auth/signup';
import resetpwd from '../../page/auth/resetpwd';

const signUpPage = new signup();
const resetPwdPage = new resetpwd();

const userName = `Jiniya+${faker.lorem.word()}`;
const userPassword = `${faker.internet.password(
  6,
  false,
  /[A-Za-z]/
)}${Math.floor(Math.random() * 10)}${'@#!$%'[Math.floor(Math.random() * 5)]}`;

describe('User Signup and Reset Password Flow', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('User Signup and Verification', () => {
    signUpPage.userSignUp(userName, userPassword);

    cy.get(Locators.alert.toastMsg).should(
      'contain.text',
      'Account verified. Please login'
    );
    cy.wait(3000);
  });

  it('User Signup negative flow', () => {
    signUpPage.invalidSignUp(' ', ' ');
    cy.get(Locators.alert.validationAlert)
      .first()
      .should('contain.text', 'Invalid email');
    cy.get(Locators.alert.validationAlert)
      .last()
      .should('contain.text', 'Password must be at least 8 characters long');
    signUpPage.invalidSignUp(
      `${faker.internet.email()}`,
      faker.random.numeric(8)
    );
    cy.get(Locators.alert.validationAlert)
      .last()
      .should(
        'contain.text',
        'Password must contain at least one letter, one number, and one special character'
      );
    signUpPage.invalidSignUp(`${faker.internet.email()}`, userPassword);
    cy.get(Locators.alert.toastMsg).should(
      'contain.text',
      'Please check your email for verification'
    );
  });

  it('Reset password positive and negative test', () => {
    cy.get(Locators.forgotPwd.forgotPwdLink).click();
    resetPwdPage.resetPwd(userName, userPassword);
  });
});
