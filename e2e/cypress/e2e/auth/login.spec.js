"use strict";
/// <reference types="cypress" />
/// <reference types="cypress-network-idle" />
Object.defineProperty(exports, "__esModule", { value: true });
var faker_1 = require("@faker-js/faker");
var login_1 = require("../../page/auth/login");
var locators_1 = require("../../page/locators");
var loginPage = new login_1.default();
describe('Login flow', function () {
    it('Valid Login Test', function () {
        cy.visit('/login');
        cy.get(locators_1.Locators.header.loginPageHeader).should('contain.text', 'Login To Your Account');
        loginPage.validLogin();
        cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        cy.get(locators_1.Locators.dashboardNavBar.logoutLink).click();
        cy.get(locators_1.Locators.header.loginPageHeader).should('contain.text', 'Login To Your Account');
    });
    it('Invalid login test', function () {
        var userCredentials = Cypress.env('user');
        cy.visit('/login');
        loginPage.invalidLogin(' ', ' ');
        cy.get(locators_1.Locators.alert.validationAlert)
            .first()
            .should('contain.text', 'Invalid email');
        cy.get(locators_1.Locators.alert.validationAlert)
            .last()
            .should('contain.text', 'Password is required');
        loginPage.invalidLogin(userCredentials.email, faker_1.faker.random.numeric(4));
        cy.get(locators_1.Locators.alert.toastMsg).should('contain.text', 'Invalid email or password');
        loginPage.invalidLogin('test@test.com', userCredentials.password);
        cy.get(locators_1.Locators.alert.toastMsg).should('contain.text', 'Invalid email or password');
    });
});
