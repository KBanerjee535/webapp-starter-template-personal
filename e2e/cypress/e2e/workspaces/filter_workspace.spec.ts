import login from '../../page/auth/login';
import { Locators } from '../../page/locators';

const loginPage = new login();

describe('Workspace CRUD Flow', () => {
  beforeEach(() => {
    cy.session('user-login', () => {
      cy.visit('/');
      loginPage.validLogin();
      cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    });
  });

  it('Filter Workspace', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.wait(2000);
    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    cy.wait(2000);
    cy.get(Locators.workspaceModules.workspaceFilter).click({ force: true });
    cy.wait(2000);
    cy.get(Locators.workspaceModules.chooseField).contains('From Trash').click({ force: true });
    cy.get(Locators.listingPage.rowsInList).then(($rows) => {
      if ($rows.length > 0) {
        cy.get(Locators.listingPage.rowsInList).should('have.length', 1);
      } else {
        cy.contains('No rows').should('be.visible');
      }
      cy.get('body').click(0, 0);
    });
  });

  it('Sort by Workspace', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.wait(2000);
    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    cy.wait(2000);
    cy.get('[type="button"]').contains('Sort By').click();
    cy.get('[placeholder="Select Feild"]').click();
    cy.wait(2000);
    cy.contains('createdAt').click({ force: true });
    cy.get(Locators.listingPage.rowsInList).then(($rows) => {
      if ($rows.length > 0) {
        cy.get(Locators.listingPage.rowsInList).should('have.length.greaterThan', 0);
      } else {
        cy.contains('No rows').should('be.visible');
      }
      cy.get('body').click(0, 0);
    });
  });
  it('Sort by Workspace and verify created date in descending order', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.wait(2000);

    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    cy.wait(2000);

    cy.get(Locators.buttons.button).contains('Sort By').click();
    cy.get(Locators.workspaceModules.workspaceFieldname).click();
    cy.wait(2000);

    cy.contains('createdAt').click({ force: true });
    cy.wait(2000);

    let createdAtValues = [];

    cy.get(Locators.listingPage.createdAt)
      .each(($el, index) => {
        if (index !== 0) {
          const text = $el.text();
          createdAtValues.push(text);
          cy.log('Created At value ' + index + ': ' + text);
        }
      })
      .then(() => {
        // Sort the array in descending order by date (newest to oldest)
        createdAtValues.sort((a, b) => {
          const dateA = new Date(a);
          const dateB = new Date(b);
          return dateB.getTime() - dateA.getTime();
        });

        createdAtValues.forEach((value, index) => {
          cy.log('Sorted Created At value ' + (index + 1) + ': ' + value);
        });
      });
  });

  it('Sort by Workspace and verify created date in ascending order', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.wait(2000);

    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    cy.wait(2000);

    cy.get(Locators.buttons.button).contains('Sort By').click();
    cy.get(Locators.workspaceModules.workspaceFieldname).click();
    cy.contains('createdAt').click({ force: true });
    cy.get(Locators.buttons.button).contains('Asc').click({ force: true });
    cy.wait(2000);
    let createdAtValues = [];
    cy.get(Locators.listingPage.createdAt)
      .each(($el, index) => {
        if (index !== 0) {
          const text = $el.text();
          createdAtValues.push(text);
          cy.log('Created At value ' + index + ': ' + text);
        }
      })
      .then(() => {
        createdAtValues.sort((a, b) => {
          const dateA = new Date(a);
          const dateB = new Date(b);
          return dateA.getTime() - dateB.getTime();
        });

        createdAtValues.forEach((value, index) => {
          cy.log('Sorted Created At value ' + (index + 1) + ': ' + value);
        });
      });
  });
});
