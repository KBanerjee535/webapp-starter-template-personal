"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var faker_1 = require("@faker-js/faker");
var login_1 = require("../../page/auth/login");
var locators_1 = require("../../page/locators");
var loginPage = new login_1.default();
describe('Workspace list search, filter, sort, actions test', function () {
    beforeEach(function () {
        cy.session('user-login', function () {
            cy.visit('/');
            loginPage.validLogin();
            cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        });
        cy.visit('/');
    });
    it('Workspace list search', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.wait(6000);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        cy.get(locators_1.Locators.workspaceModules.workspaceList).then(function ($elements) {
            var numElements = $elements.length;
            for (var i = 1; i < numElements; i++) {
                var elementText = $elements[i].innerText.trim();
                cy.get(locators_1.Locators.workspaceModules.workspaceSearchBar).clear().type(elementText).type('{enter}');
                cy.wait(1000);
                cy.get(locators_1.Locators.listingPage.rowsInList).should('have.length.greaterThan', 1);
            }
        });
    });
    it('Workspace with invalid data', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        var fakeSearchTerm = faker_1.faker.random.words();
        cy.get(locators_1.Locators.workspaceModules.workspaceSearchBar).clear().type(fakeSearchTerm).type('{enter}');
        cy.wait(1000);
        cy.get(locators_1.Locators.listingPage.rowsInList).should('have.length', 1);
        cy.contains('No rows');
    });
});
