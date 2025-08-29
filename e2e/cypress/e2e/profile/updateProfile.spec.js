"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var faker_1 = require("@faker-js/faker");
var locators_1 = require("../../page/locators");
var login_1 = require("../../page/auth/login");
var loginPage = new login_1.default();
var personalName = faker_1.faker.name.fullName();
var personalEmail = faker_1.faker.internet.email();
describe('Profile flow', function () {
    beforeEach(function () {
        cy.session('user-login', function () {
            cy.visit('/');
            loginPage.validLogin();
            cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        });
    });
    it('update profile', function () {
        cy.visit(Cypress.env('modules').updatesListUrl);
        cy.get(locators_1.Locators.buttons.button).contains('Update Profile').click();
        cy.get(locators_1.Locators.profileModules.profileName).click().clear().type(personalName);
        cy.get(locators_1.Locators.profileModules.profileEmail).invoke('removeAttr', 'readonly').clear().type(personalEmail);
        cy.get(locators_1.Locators.buttons.submitButton).contains('Save').click({ force: true });
        cy.get(locators_1.Locators.alert.toastMsg).should('be.visible', 'Profile has been updated successfully');
    });
});
