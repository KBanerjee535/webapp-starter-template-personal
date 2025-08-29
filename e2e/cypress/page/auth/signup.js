"use strict";
/// <reference types="cypress" />
Object.defineProperty(exports, "__esModule", { value: true });
var locators_1 = require("../locators");
var utils_1 = require("../../lib/utils");
var SignUp = /** @class */ (function () {
    function SignUp() {
    }
    SignUp.prototype.userSignUp = function (userName, userPassword) {
        cy.visit('/register');
        cy.get(locators_1.Locators.inputs.emailInput).type("".concat(userName, "@itobuz.com"));
        cy.get(locators_1.Locators.inputs.passwordInput).type(userPassword);
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.toastMsg).should('contain.text', 'Please check your email for verification');
        cy.wait(1000);
        cy.visit(Cypress.env('mailHogUrl'));
        cy.wait(3000);
        cy.get(locators_1.Locators.mailHogInbox.mailTo)
            .should('contain.text', "".concat(userName, "@itobuz.com"))
            .click();
        (0, utils_1.verifyAndVisitLinkInIframe)('Welcome to Nest Starter Template!');
    };
    SignUp.prototype.invalidSignUp = function (email, pwd) {
        cy.visit('/register');
        cy.get(locators_1.Locators.inputs.emailInput).clear().type(email);
        cy.get(locators_1.Locators.inputs.passwordInput).clear().type(pwd);
        cy.get(locators_1.Locators.buttons.submitButton).click();
    };
    return SignUp;
}());
exports.default = SignUp;
