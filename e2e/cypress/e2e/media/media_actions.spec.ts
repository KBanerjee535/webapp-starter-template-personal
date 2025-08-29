import login from '../../page/auth/login';
import { Locators } from '../../page/locators';

const loginPage = new login();

describe('Media module', () => {
  const imagePath = 'images/user.png';
  beforeEach(() => {
    cy.session('user-login', () => {
      cy.visit('/');
      loginPage.validLogin();
      cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    });
    cy.visit('/');
  });

  it('Upload a image', () => {
    cy.get(Locators.navBar.mediaLink).click();
    cy.get(Locators.mediaModules.uploadMedia).click();
    cy.get(Locators.mediaModules.uploadImage).selectFile(imagePath, { force: true });
    cy.get(Locators.mediaModules.uploadButton).click();
    cy.contains('File uploaded successfully').should('be.visible');
  });

  it('Validate list/grid view', () => {
    cy.get(Locators.navBar.mediaLink).click();
    cy.get(Locators.mediaModules.listView).click();
    cy.get(Locators.mediaModules.exposeMenu).should('be.visible'); // validate that list view is visible
    cy.get(Locators.mediaModules.gridView).click();
    cy.get(Locators.mediaModules.exposeMenu).should('not.exist'); // validate that grid view is visible
  });

  it('View/edit a media', () => {
    cy.get(Locators.navBar.mediaLink).click();
    cy.get(Locators.mediaModules.exposeMenu).first().click();
    cy.get(Locators.mediaModules.viewButton).click();
    cy.contains('File Details').should('be.visible');
    // need to add delete code here. we are waiting for bug fixes of the delete button.
  });
});
