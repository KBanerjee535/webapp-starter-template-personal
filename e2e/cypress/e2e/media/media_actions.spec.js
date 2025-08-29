"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var login_1 = require("../../page/auth/login");
var locators_1 = require("../../page/locators");
var loginPage = new login_1.default();
describe('Media module', function () {
    var imagePath = 'images/user.png';
    beforeEach(function () {
        cy.session('user-login', function () {
            cy.visit('/');
            loginPage.validLogin();
            cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        });
        cy.visit('/');
    });
    it('Upload a image', function () {
        cy.get(locators_1.Locators.navBar.mediaLink).click();
        cy.get(locators_1.Locators.mediaModules.uploadMedia).click();
        cy.get(locators_1.Locators.mediaModules.uploadImage).selectFile(imagePath, { force: true });
        cy.get(locators_1.Locators.mediaModules.uploadButton).click();
        cy.contains('File uploaded successfully').should('be.visible');
    });
    it('Validate list/grid view', function () {
        cy.get(locators_1.Locators.navBar.mediaLink).click();
        cy.get(locators_1.Locators.mediaModules.listView).click();
        cy.get(locators_1.Locators.mediaModules.exposeMenu).should('be.visible'); // validate that list view is visible
        cy.get(locators_1.Locators.mediaModules.gridView).click();
        cy.get(locators_1.Locators.mediaModules.exposeMenu).should('not.exist'); // validate that grid view is visible
    });
    it('View/edit a media', function () {
        cy.get(locators_1.Locators.navBar.mediaLink).click();
        cy.get(locators_1.Locators.mediaModules.exposeMenu).first().click();
        cy.get(locators_1.Locators.mediaModules.viewButton).click();
        cy.contains('File Details').should('be.visible');
        // need to add delete code here. we are waiting for bug fixes of the delete button.
    });
});
