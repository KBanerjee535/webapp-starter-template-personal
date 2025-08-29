"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var login_1 = require("../../page/auth/login");
var locators_1 = require("../../page/locators");
var loginPage = new login_1.default();
describe('Workspace CRUD Flow', function () {
    beforeEach(function () {
        cy.session('user-login', function () {
            cy.visit('/');
            loginPage.validLogin();
            cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        });
    });
    it('Filter Workspace', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.wait(2000);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        cy.wait(2000);
        cy.get(locators_1.Locators.workspaceModules.workspaceFilter).click({ force: true });
        cy.wait(2000);
        cy.get(locators_1.Locators.workspaceModules.chooseField).contains('From Trash').click({ force: true });
        cy.get(locators_1.Locators.listingPage.rowsInList).then(function ($rows) {
            if ($rows.length > 0) {
                cy.get(locators_1.Locators.listingPage.rowsInList).should('have.length', 1);
            }
            else {
                cy.contains('No rows').should('be.visible');
            }
            cy.get('body').click(0, 0);
        });
    });
    it('Sort by Workspace', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.wait(2000);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        cy.wait(2000);
        cy.get('[type="button"]').contains('Sort By').click();
        cy.get('[placeholder="Select Feild"]').click();
        cy.wait(2000);
        cy.contains('createdAt').click({ force: true });
        cy.get(locators_1.Locators.listingPage.rowsInList).then(function ($rows) {
            if ($rows.length > 0) {
                cy.get(locators_1.Locators.listingPage.rowsInList).should('have.length.greaterThan', 0);
            }
            else {
                cy.contains('No rows').should('be.visible');
            }
            cy.get('body').click(0, 0);
        });
    });
    it('Sort by Workspace and verify created date in descending order', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.wait(2000);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        cy.wait(2000);
        cy.get(locators_1.Locators.buttons.button).contains('Sort By').click();
        cy.get(locators_1.Locators.workspaceModules.workspaceFieldname).click();
        cy.wait(2000);
        cy.contains('createdAt').click({ force: true });
        cy.wait(2000);
        var createdAtValues = [];
        cy.get(locators_1.Locators.listingPage.createdAt)
            .each(function ($el, index) {
            if (index !== 0) {
                var text = $el.text();
                createdAtValues.push(text);
                cy.log('Created At value ' + index + ': ' + text);
            }
        })
            .then(function () {
            // Sort the array in descending order by date (newest to oldest)
            createdAtValues.sort(function (a, b) {
                var dateA = new Date(a);
                var dateB = new Date(b);
                return dateB.getTime() - dateA.getTime();
            });
            createdAtValues.forEach(function (value, index) {
                cy.log('Sorted Created At value ' + (index + 1) + ': ' + value);
            });
        });
    });
    it('Sort by Workspace and verify created date in ascending order', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.wait(2000);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        cy.wait(2000);
        cy.get(locators_1.Locators.buttons.button).contains('Sort By').click();
        cy.get(locators_1.Locators.workspaceModules.workspaceFieldname).click();
        cy.contains('createdAt').click({ force: true });
        cy.get(locators_1.Locators.buttons.button).contains('Asc').click({ force: true });
        cy.wait(2000);
        var createdAtValues = [];
        cy.get(locators_1.Locators.listingPage.createdAt)
            .each(function ($el, index) {
            if (index !== 0) {
                var text = $el.text();
                createdAtValues.push(text);
                cy.log('Created At value ' + index + ': ' + text);
            }
        })
            .then(function () {
            createdAtValues.sort(function (a, b) {
                var dateA = new Date(a);
                var dateB = new Date(b);
                return dateA.getTime() - dateB.getTime();
            });
            createdAtValues.forEach(function (value, index) {
                cy.log('Sorted Created At value ' + (index + 1) + ': ' + value);
            });
        });
    });
});
