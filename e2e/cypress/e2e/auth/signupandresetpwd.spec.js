"use strict";
/// <reference types="cypress" />
/// <reference types="cypress-network-idle" />
Object.defineProperty(exports, "__esModule", { value: true });
var faker_1 = require("@faker-js/faker");
var locators_1 = require("../../page/locators");
var signup_1 = require("../../page/auth/signup");
var resetpwd_1 = require("../../page/auth/resetpwd");
var signUpPage = new signup_1.default();
var resetPwdPage = new resetpwd_1.default();
var userName = "Jiniya+".concat(faker_1.faker.lorem.word());
var userPassword = "".concat(faker_1.faker.internet.password(6, false, /[A-Za-z]/)).concat(Math.floor(Math.random() * 10)).concat('@#!$%'[Math.floor(Math.random() * 5)]);
describe('User Signup and Reset Password Flow', function () {
    beforeEach(function () {
        cy.visit('/login');
    });
    it('User Signup and Verification', function () {
        signUpPage.userSignUp(userName, userPassword);
        cy.get(locators_1.Locators.alert.toastMsg).should('contain.text', 'Account verified. Please login');
        cy.wait(3000);
    });
    it('User Signup negative flow', function () {
        signUpPage.invalidSignUp(' ', ' ');
        cy.get(locators_1.Locators.alert.validationAlert)
            .first()
            .should('contain.text', 'Invalid email');
        cy.get(locators_1.Locators.alert.validationAlert)
            .last()
            .should('contain.text', 'Password must be at least 8 characters long');
        signUpPage.invalidSignUp("".concat(faker_1.faker.internet.email()), faker_1.faker.random.numeric(8));
        cy.get(locators_1.Locators.alert.validationAlert)
            .last()
            .should('contain.text', 'Password must contain at least one letter, one number, and one special character');
        signUpPage.invalidSignUp("".concat(faker_1.faker.internet.email()), userPassword);
        cy.get(locators_1.Locators.alert.toastMsg).should('contain.text', 'Please check your email for verification');
    });
    it('Reset password positive and negative test', function () {
        cy.get(locators_1.Locators.forgotPwd.forgotPwdLink).click();
        resetPwdPage.resetPwd(userName, userPassword);
    });
});
