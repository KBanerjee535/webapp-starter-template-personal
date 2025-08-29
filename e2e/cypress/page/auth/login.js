"use strict";
/// <reference types="cypress" />
Object.defineProperty(exports, "__esModule", { value: true });
var locators_1 = require("../locators");
var Login = /** @class */ (function () {
    function Login() {
    }
    Login.prototype.validLogin = function () {
        var userCredentials = Cypress.env('user');
        cy.get(locators_1.Locators.inputs.emailInput).type(userCredentials.email);
        cy.get(locators_1.Locators.inputs.passwordInput).type(userCredentials.password);
        cy.get(locators_1.Locators.buttons.submitButton).click();
        return userCredentials;
    };
    Login.prototype.invalidLogin = function (userEmail, password) {
        cy.get(locators_1.Locators.inputs.emailInput).clear().type(userEmail);
        cy.get(locators_1.Locators.inputs.passwordInput).clear().type(password);
        cy.get(locators_1.Locators.buttons.submitButton).click();
    };
    return Login;
}());
exports.default = Login;
