"use strict";
/// <reference types="cypress" />
/// <reference types="cypress-network-idle" />
Object.defineProperty(exports, "__esModule", { value: true });
var faker_1 = require("@faker-js/faker");
var login_1 = require("../../page/auth/login");
var locators_1 = require("../../page/locators");
var loginPage = new login_1.default();
var postTitle = faker_1.faker.lorem.word();
describe('Posts search Flow', function () {
    beforeEach(function () {
        cy.session('user-login', function () {
            cy.visit('/');
            loginPage.validLogin();
            cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        });
        cy.visit('/');
    });
    it('Valid POST title search', function () {
        cy.visit(Cypress.env('modules').postsListUrl);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Posts');
        cy.wait(2000);
        cy.get('body').then(function ($body) {
            var titleFieldExists = $body.find(locators_1.Locators.postsModule.titleField).length > 0;
            if (titleFieldExists) {
                cy.get(locators_1.Locators.postsModule.titleField).then(function ($cells) {
                    var randomIndex = Math.floor(Math.random() * $cells.length);
                    var randomPostTitle = $cells.eq(randomIndex).text();
                    cy.get(locators_1.Locators.inputs.searchField).type(randomPostTitle);
                    cy.wait(2000);
                    cy.get(locators_1.Locators.postsModule.titleField).each(function ($el) {
                        cy.wrap($el).should('contain', randomPostTitle);
                    });
                });
            }
            else {
                cy.get(locators_1.Locators.postsModule.rowWrapper).should('be.visible').and('contain', 'No rows');
            }
        });
    });
    it('Invalid POST title search', function () {
        cy.visit(Cypress.env('modules').postsListUrl);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Posts');
        cy.get(locators_1.Locators.inputs.searchField).type(postTitle);
        cy.wait(2000);
        cy.get(locators_1.Locators.postsModule.rowWrapper).should('contain', 'No rows');
    });
});
