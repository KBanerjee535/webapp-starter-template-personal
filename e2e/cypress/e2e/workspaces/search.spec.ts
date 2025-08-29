import { faker } from '@faker-js/faker';
import login from '../../page/auth/login';
import { Locators } from '../../page/locators';
const loginPage = new login();
describe('Workspace list search, filter, sort, actions test', () => {
  beforeEach(() => {
    cy.session('user-login', () => {
      cy.visit('/');
      loginPage.validLogin();
      cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    });
    cy.visit('/');
  });

  it('Workspace list search', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.wait(6000);
    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    cy.get(Locators.workspaceModules.workspaceList).then(($elements) => {
      const numElements = $elements.length;
      for (let i = 1; i < numElements; i++) {
        const elementText = $elements[i].innerText.trim();
        cy.get(Locators.workspaceModules.workspaceSearchBar).clear().type(elementText).type('{enter}');
        cy.wait(1000);
        cy.get(Locators.listingPage.rowsInList).should('have.length.greaterThan', 1);
      }
    });
  });
  it('Workspace with invalid data', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    const fakeSearchTerm = faker.random.words();
    cy.get(Locators.workspaceModules.workspaceSearchBar).clear().type(fakeSearchTerm).type('{enter}');
    cy.wait(1000);
    cy.get(Locators.listingPage.rowsInList).should('have.length', 1);
    cy.contains('No rows');
  });
});
