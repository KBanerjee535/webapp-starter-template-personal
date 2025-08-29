"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var faker_1 = require("@faker-js/faker");
var login_1 = require("../../page/auth/login");
var locators_1 = require("../../page/locators");
var workspaces_1 = require("../../page/auth/workspaces");
var loginPage = new login_1.default();
var workspacePage = new workspaces_1.default();
describe('Workspace CRUD Flow', function () {
    var workspaceName = faker_1.faker.lorem.word(7);
    beforeEach(function () {
        cy.session('user-login', function () {
            cy.visit('/');
            loginPage.validLogin();
            cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        });
        cy.visit('/');
    });
    it('Add Workspace Management', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        workspacePage.addWorkspace(workspaceName);
        cy.get(locators_1.Locators.alert.toastMsg).should('be.visible', 'Workspace created successfully');
    });
    it('Edit Workspace Management', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        cy.wait(2000);
        cy.get(locators_1.Locators.workspaceModules.workspaceSearchBar, { timeout: 6000 }).should('be.visible').type(workspaceName);
        cy.get(locators_1.Locators.listingPage.exposeButton).last().click();
        cy.get(locators_1.Locators.workspaceModules.workspaceExposeEdit).click();
        cy.get(locators_1.Locators.workspaceModules.createWorkspace).clear().type(workspaceName);
        cy.get(locators_1.Locators.buttons.submitButton).click();
        cy.get(locators_1.Locators.alert.toastMsg).should('be.visible', 'Workspace updated successfully');
    });
    it('Delete Workspace Management', function () {
        cy.visit(Cypress.env('modules').workspacesListUrl);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Workspace');
        cy.wait(2000);
        cy.get(locators_1.Locators.workspaceModules.workspaceSearchBar).type(workspaceName);
        cy.wait(2000);
        cy.get(locators_1.Locators.listingPage.exposeButton).last().click();
        cy.get(locators_1.Locators.workspaceModules.workspaceExposeDelete).click();
        cy.get(locators_1.Locators.workspaceModules.workspacePopUpDeleteButton).last().click();
        cy.get(locators_1.Locators.alert.toastMsg).should('be.visible', 'Workspace deleted successfully');
    });
});
