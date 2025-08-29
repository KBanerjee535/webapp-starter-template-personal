import login from '../../page/auth/login';
import { Locators } from '../../page/locators';
import { faker } from '@faker-js/faker';

const loginPage = new login();

describe('Role module', () => {
  const newRoleName = faker.lorem.word(10);
  const newRoleDescription = faker.lorem.paragraph(1);
  beforeEach(() => {
    cy.session('user-login', () => {
      cy.visit('/');
      loginPage.validLogin();
      cy.get(Locators.dashboardNavBar.sideNavbar).should('be.visible');
    });
    cy.visit('/');
  });

  it('Add new role with workspace and membership permission', () => {
    cy.get(Locators.navBar.roleLink).click();
    cy.get(Locators.roleModules.addNewRole).click();
    cy.get(Locators.roleModules.name_NewRole).type(newRoleName);
    cy.get(Locators.roleModules.description_NewRole).type(newRoleDescription);
    cy.get(Locators.roleModules.workspace_selectall).click();
    cy.get(Locators.roleModules.membership_selectall).click();
    cy.get(Locators.roleModules.create_role).click();
    cy.contains('Role added successfully!');
    cy.get('[data-field="title"]').eq(1).should('contain', newRoleName);
  });

  it('Edit the role', () => {
    cy.get(Locators.navBar.roleLink).click();
    cy.get(Locators.roleModules.search_role).type(newRoleName);
    cy.wait(1000);
    cy.get(Locators.roleModules.expose_menu).click();
    cy.get(Locators.roleModules.edit_role).click();
    cy.get(Locators.roleModules.membership_selectall).click();
    cy.get(Locators.roleModules.media_selectall).click();
    cy.get(Locators.roleModules.update_role).click();
    cy.contains('Role edited successfully!');
  });

  it('Edit the role with specific role pattern', () => {
    cy.get(Locators.navBar.roleLink).click();
    cy.get(Locators.roleModules.search_role).type(newRoleName);
    cy.wait(1000);
    cy.get(Locators.roleModules.expose_menu).click();
    cy.get(Locators.roleModules.edit_role).click();
    cy.get(Locators.roleModules.expand_post).click();
    cy.get(Locators.roleModules.create_post_permissions).click();
    cy.get(Locators.roleModules.update_post_permissions).click();
    cy.get(Locators.roleModules.update_role).click();
    cy.contains('Role edited successfully!');
  });

  it('Delete the role', () => {
    cy.get(Locators.navBar.roleLink).click();
    cy.get(Locators.roleModules.search_role).type(newRoleName);
    cy.wait(1000);
    cy.get(Locators.roleModules.expose_menu).click();
    cy.get(Locators.roleModules.delete_role).click();
    cy.get(Locators.roleModules.delete_confirm).click();
    cy.contains('Role deleted successfully!');
    cy.contains('No rows');
  });

  it('Filter the role value', () => {
    cy.get(Locators.navBar.roleLink).click();
    cy.wait(1000);
    cy.get(Locators.roleModules.role_filter).click();
    cy.get(Locators.roleModules.select_filter_value).click();
    cy.contains('From Trash').click();
    cy.get(Locators.roleModules.table_data).should('have.length.greaterThan', 1);
    cy.get(Locators.roleModules.remove_filter).click();
  });

  it('Sort in ascending any role table column', () => {
    cy.get(Locators.navBar.roleLink).click();
    cy.wait(1000);
    cy.get(Locators.roleModules.sort_role).click();
    cy.get(Locators.roleModules.select_sort_value).click();
    cy.contains('title').click();
    cy.contains('Asc').click();
    cy.get(Locators.roleModules.table_data).then(($elements) => {
      let titleValues = [];

      $elements.each((index, el) => {
        if (index !== 0) {
          const text = Cypress.$(el).text().trim();
          titleValues.push(text);
        }
      });

      cy.wrap(titleValues).then((values) => {
        const sortedValues = [...values].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
        cy.log('Original Order:', values.join(', '));
        cy.log('Expected Ascending Order:', sortedValues.join(', '));
        expect(values).to.deep.equal(sortedValues);
      });
    });
  });

  it('Sort in descending any role table column', () => {
    cy.get(Locators.navBar.roleLink).click();
    cy.wait(1000);
    cy.get(Locators.roleModules.sort_role).click();
    cy.get(Locators.roleModules.select_sort_value).click();
    cy.contains('title').click();
    cy.contains('Desc').click();

    cy.get(Locators.roleModules.table_data).then(($elements) => {
      let titleValues = [];

      $elements.each((index, el) => {
        if (index !== 0) {
          const text = Cypress.$(el).text().trim();
          titleValues.push(text);
        }
      });

      cy.wrap(titleValues).then((values) => {
        const sortedValues = [...values].sort((a, b) => b.localeCompare(a, undefined, { sensitivity: 'base' }));
        cy.log('Original Order:', values.join(', '));
        cy.log('Expected Descending Order:', sortedValues.join(', '));
        expect(values).to.deep.equal(sortedValues);
      });
    });
  });
});
