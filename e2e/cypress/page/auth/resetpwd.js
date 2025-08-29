"use strict";
/// <reference types="cypress" />
Object.defineProperty(exports, "__esModule", { value: true });
var faker_1 = require("@faker-js/faker");
var locators_1 = require("../locators");
var utils_1 = require("../../lib/utils");
var ResetPwd = /** @class */ (function () {
    function ResetPwd() {
    }
    ResetPwd.prototype.passwordValidationCheck = function (userPassword) {
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.validationAlert)
            .first()
            .should('contain.text', 'Password must be at least 8 characters long');
        cy.get(locators_1.Locators.inputs.passwordInput).type(faker_1.faker.random.numeric(4));
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.validationAlert)
            .first()
            .should('contain.text', 'Password must be at least 8 characters long');
        cy.get(locators_1.Locators.inputs.passwordInput).clear().type(faker_1.faker.random.numeric(8));
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.validationAlert)
            .first()
            .should('contain.text', 'Password must contain at least one letter, one number, and one special character');
        cy.get(locators_1.Locators.inputs.passwordInput).clear().type(userPassword);
        cy.get(locators_1.Locators.inputs.confirmPasswordInput).type(faker_1.faker.random.numeric(4));
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.validationAlert)
            .last()
            .should('contain.text', 'Confirm Password not matched!');
    };
    ResetPwd.prototype.resetPwd = function (userName, userPassword) {
        cy.get(locators_1.Locators.inputs.emailInput).type(' ');
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.validationAlert)
            .first()
            .should('contain.text', 'Invalid email');
        cy.get(locators_1.Locators.inputs.emailInput)
            .clear()
            .type("".concat(faker_1.faker.name.firstName(), "@").concat(faker_1.faker.lorem.word()));
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.validationAlert).should('contain.text', 'Invalid email');
        cy.get(locators_1.Locators.inputs.emailInput).clear().type("".concat(userName, "@itobuz.com"));
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.toastMsg).should('contain.text', 'Password reset link sent to your email');
        cy.wait(3000);
        cy.visit(Cypress.env('mailHogUrl'));
        cy.get('body div:nth-child(1) > div.col-md-3 > div')
            .should('contain.text', "".concat(userName, "@itobuz.com"))
            .click();
        (0, utils_1.verifyAndVisitLinkInIframe)('Password reset request');
        this.passwordValidationCheck(userPassword);
        cy.get(locators_1.Locators.inputs.passwordInput).clear().type(userPassword);
        cy.get(locators_1.Locators.inputs.confirmPasswordInput).clear().type(userPassword);
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.toastMsg).should('contain.text', 'Password Changed Successfully. Please login');
    };
    return ResetPwd;
}());
exports.default = ResetPwd;
