/// <reference types="cypress" />
/// <reference types="cypress-network-idle" />

import { faker } from '@faker-js/faker';
import login from '../../page/auth/login';
import { Locators } from '../../page/locators';
import posts from '../../page/auth/posts';

const loginPage = new login();
const postPage = new posts();
const postTitle = `QA-Post-${faker.lorem.word()}`;
const postDesc = `QA-post Description-${faker.lorem.word()}`;
const editPostTitle = `QA-Edited Title-${faker.lorem.word()}`;
const editPostDesc = faker.lorem.words();

describe('Posts CRUD Flow', () => {
  beforeEach(() => {
    cy.session('user-login', () => {
      cy.visit('/login');
      loginPage.validLogin();
      cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    });
    cy.visit('/');
  });

  it('Add POST as Draft', () => {
    cy.visit(Cypress.env('modules').postsListUrl);
    cy.get(Locators.header.postsPageHeader).contains('Posts');
    postPage.addPostAsDraft(postTitle, postDesc);
    postPage.verifyTitle(postTitle);
  });

  it('View POST', () => {
    cy.visit(Cypress.env('modules').postsListUrl);
    cy.wait(2000);
    postPage.clickExposeButton(postTitle);
    cy.get(Locators.listingPage.optionsOnExposeModal).contains('View').click();
    cy.get(Locators.postsModule.postTitleOnViewPage).should('contain', postTitle);
    cy.get(Locators.postsModule.postDescOnViewPage).should('contain', postDesc);
    cy.get(Locators.postsModule.backOnPostViewPage).contains('Back').click();
    cy.get(Locators.listingPage.rowsInList).contains(postTitle).should('be.visible');
  });

  it('Edit POST', () => {
    cy.visit(Cypress.env('modules').postsListUrl);
    cy.wait(2000);
    postPage.clickExposeButton(postTitle);
    postPage.editPost(editPostTitle, editPostDesc);
    cy.wait(2000);
    cy.get(Locators.inputs.searchField).clear();
    postPage.verifyTitle(editPostTitle);
  });

  it('Publish the drafted POST', () => {
    cy.visit(Cypress.env('modules').postsListUrl);
    cy.wait(2000);
    postPage.clickExposeButton(editPostTitle);
    postPage.publishPost(editPostTitle);
  });

  it('Delete the published POST', () => {
    cy.visit(Cypress.env('modules').postsListUrl);
    cy.wait(2000);
    postPage.clickExposeButton(editPostTitle);
    postPage.deleteAddedDraftPost(editPostTitle);
  });
});
