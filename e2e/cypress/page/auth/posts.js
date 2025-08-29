"use strict";
/// <reference types="cypress" />
Object.defineProperty(exports, "__esModule", { value: true });
var locators_1 = require("../locators");
var utils_1 = require("../../lib/utils");
var Posts = /** @class */ (function () {
    function Posts() {
    }
    Posts.prototype.addPostAsDraft = function (postTitle, postDescription) {
        cy.get(locators_1.Locators.postsModule.addPostButton).contains('Add').click();
        cy.get(locators_1.Locators.header.pageHeaderOnAddPostPage).contains('Add Post');
        cy.get(locators_1.Locators.inputs.titleField).type(postTitle);
        (0, utils_1.entryPostDescInIframe)(postDescription);
        cy.get(locators_1.Locators.postsModule.draftPostButton).click();
        cy.wait(2000);
    };
    Posts.prototype.verifyTitle = function (postTitle) {
        cy.get(locators_1.Locators.listingPage.rowsInList).then(function ($rows) {
            var matchingRow = $rows.filter(function (_index, row) { return row.innerText.includes(postTitle); });
            if (matchingRow.length > 0) {
                cy.wrap(matchingRow).each(function ($row) {
                    cy.wrap($row).find(locators_1.Locators.postsModule.postStatus).should('contain', 'Draft');
                });
            }
            else {
                cy.get(locators_1.Locators.inputs.searchField).type(postTitle);
                cy.wait(2000);
                cy.get(locators_1.Locators.listingPage.rowsInList).should('contain', postTitle);
                cy.get(locators_1.Locators.listingPage.rowsInList).contains(postTitle).should('be.visible');
            }
        });
    };
    Posts.prototype.clickExposeButton = function (postTitle) {
        var postTitleFound = false;
        cy.get(locators_1.Locators.listingPage.rowsInList)
            .each(function ($row) {
            if ($row.text().includes(postTitle)) {
                cy.wrap($row).find(locators_1.Locators.listingPage.exposeButton).click();
                postTitleFound = true;
            }
        })
            .then(function () {
            if (!postTitleFound) {
                cy.get(locators_1.Locators.inputs.searchField).type(postTitle);
                cy.wait(2000);
                cy.get(locators_1.Locators.listingPage.rowsInList).should('contain', postTitle);
                cy.get(locators_1.Locators.listingPage.rowGroup).find(locators_1.Locators.listingPage.exposeButton).click();
            }
        });
    };
    Posts.prototype.editPost = function (editPostTitle, editPostDesc) {
        cy.get(locators_1.Locators.listingPage.optionsOnExposeModal).contains('Edit').click();
        cy.get(locators_1.Locators.inputs.titleField).clear().type(editPostTitle);
        (0, utils_1.entryPostDescInIframe)(editPostDesc);
        cy.get(locators_1.Locators.postsModule.draftPostButton).click();
    };
    Posts.prototype.publishPost = function (editPostTitle) {
        cy.get(locators_1.Locators.listingPage.optionsOnExposeModal).contains('Published').click();
        cy.wait(2000);
        cy.get(locators_1.Locators.listingPage.rowsInList).each(function ($row) {
            if ($row.text().includes(editPostTitle)) {
                cy.wrap($row).find(locators_1.Locators.postsModule.postStatus).should('contain', 'Published');
            }
        });
    };
    Posts.prototype.deleteAddedDraftPost = function (editPostTitle) {
        cy.get(locators_1.Locators.listingPage.optionsOnExposeModal).contains('Delete').click();
        cy.get(locators_1.Locators.listingPage.rowsInList).should('not.contain', editPostTitle);
    };
    return Posts;
}());
exports.default = Posts;
