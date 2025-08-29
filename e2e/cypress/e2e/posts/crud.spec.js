"use strict";
/// <reference types="cypress" />
/// <reference types="cypress-network-idle" />
Object.defineProperty(exports, "__esModule", { value: true });
var faker_1 = require("@faker-js/faker");
var login_1 = require("../../page/auth/login");
var locators_1 = require("../../page/locators");
var posts_1 = require("../../page/auth/posts");
var loginPage = new login_1.default();
var postPage = new posts_1.default();
var postTitle = "QA-Post-".concat(faker_1.faker.lorem.word());
var postDesc = "QA-post Description-".concat(faker_1.faker.lorem.word());
var editPostTitle = "QA-Edited Title-".concat(faker_1.faker.lorem.word());
var editPostDesc = faker_1.faker.lorem.words();
describe('Posts CRUD Flow', function () {
    beforeEach(function () {
        cy.session('user-login', function () {
            cy.visit('/login');
            loginPage.validLogin();
            cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        });
        cy.visit('/');
    });
    it('Add POST as Draft', function () {
        cy.visit(Cypress.env('modules').postsListUrl);
        cy.get(locators_1.Locators.header.postsPageHeader).contains('Posts');
        postPage.addPostAsDraft(postTitle, postDesc);
        postPage.verifyTitle(postTitle);
    });
    it('View POST', function () {
        cy.visit(Cypress.env('modules').postsListUrl);
        cy.wait(2000);
        postPage.clickExposeButton(postTitle);
        cy.get(locators_1.Locators.listingPage.optionsOnExposeModal).contains('View').click();
        cy.get(locators_1.Locators.postsModule.postTitleOnViewPage).should('contain', postTitle);
        cy.get(locators_1.Locators.postsModule.postDescOnViewPage).should('contain', postDesc);
        cy.get(locators_1.Locators.postsModule.backOnPostViewPage).contains('Back').click();
        cy.get(locators_1.Locators.listingPage.rowsInList).contains(postTitle).should('be.visible');
    });
    it('Edit POST', function () {
        cy.visit(Cypress.env('modules').postsListUrl);
        cy.wait(2000);
        postPage.clickExposeButton(postTitle);
        postPage.editPost(editPostTitle, editPostDesc);
        cy.wait(2000);
        cy.get(locators_1.Locators.inputs.searchField).clear();
        postPage.verifyTitle(editPostTitle);
    });
    it('Publish the drafted POST', function () {
        cy.visit(Cypress.env('modules').postsListUrl);
        cy.wait(2000);
        postPage.clickExposeButton(editPostTitle);
        postPage.publishPost(editPostTitle);
    });
    it('Delete the published POST', function () {
        cy.visit(Cypress.env('modules').postsListUrl);
        cy.wait(2000);
        postPage.clickExposeButton(editPostTitle);
        postPage.deleteAddedDraftPost(editPostTitle);
    });
});
