import { faker } from '@faker-js/faker';
import { Locators } from '../../page/locators';
import login from '../../page/auth/login';

const loginPage = new login();
let personalName = faker.name.fullName();
let personalEmail = faker.internet.email();

describe('Profile flow', () => {
  beforeEach(() => {
    cy.session('user-login', () => {
      cy.visit('/');
      loginPage.validLogin();
      cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    });
  });

  it('update profile', () => {
    cy.visit(Cypress.env('modules').updatesListUrl);
    cy.get(Locators.buttons.button).contains('Update Profile').click();
    cy.get(Locators.profileModules.profileName).click().clear().type(personalName);
    cy.get(Locators.profileModules.profileEmail).invoke('removeAttr', 'readonly').clear().type(personalEmail);
    cy.get(Locators.buttons.submitButton).contains('Save').click({ force: true });
    cy.get(Locators.alert.toastMsg).should('be.visible', 'Profile has been updated successfully');
  });
});
