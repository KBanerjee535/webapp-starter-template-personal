import { faker } from '@faker-js/faker';
import login from '../../page/auth/login';
import { Locators } from '../../page/locators';
import workspace from '../../page/auth/workspaces';

const loginPage = new login();
const workspacePage = new workspace();

describe('Workspace CRUD Flow', () => {
  const workspaceName = faker.lorem.word(7);
  beforeEach(() => {
    cy.session('user-login', () => {
      cy.visit('/');
      loginPage.validLogin();
      cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    });
    cy.visit('/');
  });

  it('Add Workspace Management', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    workspacePage.addWorkspace(workspaceName);
    cy.get(Locators.alert.toastMsg).should('be.visible', 'Workspace created successfully');
  });

  it('Edit Workspace Management', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    cy.wait(2000);
    cy.get(Locators.workspaceModules.workspaceSearchBar, { timeout: 6000 }).should('be.visible').type(workspaceName);

    cy.get(Locators.listingPage.exposeButton).last().click();
    cy.get(Locators.workspaceModules.workspaceExposeEdit).click();
    cy.get(Locators.workspaceModules.createWorkspace).clear().type(workspaceName);
    cy.get(Locators.buttons.submitButton).click();
    cy.get(Locators.alert.toastMsg).should('be.visible', 'Workspace updated successfully');
  });

  it('Delete Workspace Management', () => {
    cy.visit(Cypress.env('modules').workspacesListUrl);
    cy.get(Locators.header.postsPageHeader).contains('Workspace');
    cy.wait(2000);
    cy.get(Locators.workspaceModules.workspaceSearchBar).type(workspaceName);
    cy.wait(2000);
    cy.get(Locators.listingPage.exposeButton).last().click();
    cy.get(Locators.workspaceModules.workspaceExposeDelete).click();
    cy.get(Locators.workspaceModules.workspacePopUpDeleteButton).last().click();
    cy.get(Locators.alert.toastMsg).should('be.visible', 'Workspace deleted successfully');
  });
});
