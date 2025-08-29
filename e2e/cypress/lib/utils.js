"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPostByPostTitle = exports.entryPostDescInIframe = exports.verifyAndVisitLinkInIframe = exports.getIframeBody = void 0;
var locators_1 = require("../page/locators");
var getIframeBody = function () {
    return cy
        .get('iframe')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap);
};
exports.getIframeBody = getIframeBody;
var verifyAndVisitLinkInIframe = function (expectedText) {
    (0, exports.getIframeBody)().find('h1').should('contain.text', expectedText);
    (0, exports.getIframeBody)()
        .find('p a')
        .invoke('attr', 'href')
        .then(function (href) {
        cy.visit(href);
    });
};
exports.verifyAndVisitLinkInIframe = verifyAndVisitLinkInIframe;
var entryPostDescInIframe = function (postDesc) {
    return cy
        .get('iframe')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('p')
        .type(postDesc);
};
exports.entryPostDescInIframe = entryPostDescInIframe;
var getPostByPostTitle = function (postTitle) {
    return cy.get(locators_1.Locators.listingPage.rowsInList).each(function ($row) {
        if ($row.text().includes(postTitle)) {
            cy.wrap($row).find(locators_1.Locators.listingPage.exposeButton).click();
        }
    });
};
exports.getPostByPostTitle = getPostByPostTitle;
