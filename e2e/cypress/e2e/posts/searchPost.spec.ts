/// <reference types="cypress" />
/// <reference types="cypress-network-idle" />

import { faker } from '@faker-js/faker';
import login from '../../page/auth/login';
import { Locators } from '../../page/locators';

const loginPage = new login();
const postTitle = faker.lorem.word();

describe('Posts search Flow', () => {
  beforeEach(() => {
    cy.session('user-login', () => {
      cy.visit('/');
      loginPage.validLogin();
      cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    });
    cy.visit('/');
  });

  it('Valid POST title search', () => {
    cy.visit(Cypress.env('modules').postsListUrl);
    cy.get(Locators.header.postsPageHeader).contains('Posts');
    cy.wait(2000);
    cy.get('body').then(($body) => {
      const titleFieldExists = $body.find(Locators.postsModule.titleField).length > 0;

      if (titleFieldExists) {
        cy.get(Locators.postsModule.titleField).then(($cells) => {
          const randomIndex = Math.floor(Math.random() * $cells.length);
          const randomPostTitle = $cells.eq(randomIndex).text();
          cy.get(Locators.inputs.searchField).type(randomPostTitle);
          cy.wait(2000);
          cy.get(Locators.postsModule.titleField).each(($el) => {
            cy.wrap($el).should('contain', randomPostTitle);
          });
        });
      } else {
        cy.get(Locators.postsModule.rowWrapper).should('be.visible').and('contain', 'No rows');
      }
    });
  });

  it('Invalid POST title search', () => {
    cy.visit(Cypress.env('modules').postsListUrl);
    cy.get(Locators.header.postsPageHeader).contains('Posts');
    cy.get(Locators.inputs.searchField).type(postTitle);
    cy.wait(2000);
    cy.get(Locators.postsModule.rowWrapper).should('contain', 'No rows');
  });
});
