"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var login_1 = require("../../page/auth/login");
var locators_1 = require("../../page/locators");
var faker_1 = require("@faker-js/faker");
var loginPage = new login_1.default();
describe('Role module', function () {
    var newRoleName = faker_1.faker.lorem.word(10);
    var newRoleDescription = faker_1.faker.lorem.paragraph(1);
    beforeEach(function () {
        cy.session('user-login', function () {
            cy.visit('/');
            loginPage.validLogin();
            cy.get(locators_1.Locators.dashboardNavBar.sideNavbar).should('be.visible');
        });
        cy.visit('/');
    });
    it('Add new role with workspace and membership permission', function () {
        cy.get(locators_1.Locators.navBar.roleLink).click();
        cy.get(locators_1.Locators.roleModules.addNewRole).click();
        cy.get(locators_1.Locators.roleModules.name_NewRole).type(newRoleName);
        cy.get(locators_1.Locators.roleModules.description_NewRole).type(newRoleDescription);
        cy.get(locators_1.Locators.roleModules.workspace_selectall).click();
        cy.get(locators_1.Locators.roleModules.membership_selectall).click();
        cy.get(locators_1.Locators.roleModules.create_role).click();
        cy.contains('Role added successfully!');
        cy.get('[data-field="title"]').eq(1).should('contain', newRoleName);
    });
    it('Edit the role', function () {
        cy.get(locators_1.Locators.navBar.roleLink).click();
        cy.get(locators_1.Locators.roleModules.search_role).type(newRoleName);
        cy.wait(1000);
        cy.get(locators_1.Locators.roleModules.expose_menu).click();
        cy.get(locators_1.Locators.roleModules.edit_role).click();
        cy.get(locators_1.Locators.roleModules.membership_selectall).click();
        cy.get(locators_1.Locators.roleModules.media_selectall).click();
        cy.get(locators_1.Locators.roleModules.update_role).click();
        cy.contains('Role edited successfully!');
    });
    it('Edit the role with specific role pattern', function () {
        cy.get(locators_1.Locators.navBar.roleLink).click();
        cy.get(locators_1.Locators.roleModules.search_role).type(newRoleName);
        cy.wait(1000);
        cy.get(locators_1.Locators.roleModules.expose_menu).click();
        cy.get(locators_1.Locators.roleModules.edit_role).click();
        cy.get(locators_1.Locators.roleModules.expand_post).click();
        cy.get(locators_1.Locators.roleModules.create_post_permissions).click();
        cy.get(locators_1.Locators.roleModules.update_post_permissions).click();
        cy.get(locators_1.Locators.roleModules.update_role).click();
        cy.contains('Role edited successfully!');
    });
    it('Delete the role', function () {
        cy.get(locators_1.Locators.navBar.roleLink).click();
        cy.get(locators_1.Locators.roleModules.search_role).type(newRoleName);
        cy.wait(1000);
        cy.get(locators_1.Locators.roleModules.expose_menu).click();
        cy.get(locators_1.Locators.roleModules.delete_role).click();
        cy.get(locators_1.Locators.roleModules.delete_confirm).click();
        cy.contains('Role deleted successfully!');
        cy.contains('No rows');
    });
    it('Filter the role value', function () {
        cy.get(locators_1.Locators.navBar.roleLink).click();
        cy.wait(1000);
        cy.get(locators_1.Locators.roleModules.role_filter).click();
        cy.get(locators_1.Locators.roleModules.select_filter_value).click();
        cy.contains('From Trash').click();
        cy.get(locators_1.Locators.roleModules.table_data).should('have.length.greaterThan', 1);
        cy.get(locators_1.Locators.roleModules.remove_filter).click();
    });
    it('Sort in ascending any role table column', function () {
        cy.get(locators_1.Locators.navBar.roleLink).click();
        cy.wait(1000);
        cy.get(locators_1.Locators.roleModules.sort_role).click();
        cy.get(locators_1.Locators.roleModules.select_sort_value).click();
        cy.contains('title').click();
        cy.contains('Asc').click();
        cy.get(locators_1.Locators.roleModules.table_data).then(function ($elements) {
            var titleValues = [];
            $elements.each(function (index, el) {
                if (index !== 0) {
                    var text = Cypress.$(el).text().trim();
                    titleValues.push(text);
                }
            });
            cy.wrap(titleValues).then(function (values) {
                var sortedValues = __spreadArray([], values, true).sort(function (a, b) { return a.localeCompare(b, undefined, { sensitivity: 'base' }); });
                cy.log('Original Order:', values.join(', '));
                cy.log('Expected Ascending Order:', sortedValues.join(', '));
                expect(values).to.deep.equal(sortedValues);
            });
        });
    });
    it('Sort in descending any role table column', function () {
        cy.get(locators_1.Locators.navBar.roleLink).click();
        cy.wait(1000);
        cy.get(locators_1.Locators.roleModules.sort_role).click();
        cy.get(locators_1.Locators.roleModules.select_sort_value).click();
        cy.contains('title').click();
        cy.contains('Desc').click();
        cy.get(locators_1.Locators.roleModules.table_data).then(function ($elements) {
            var titleValues = [];
            $elements.each(function (index, el) {
                if (index !== 0) {
                    var text = Cypress.$(el).text().trim();
                    titleValues.push(text);
                }
            });
            cy.wrap(titleValues).then(function (values) {
                var sortedValues = __spreadArray([], values, true).sort(function (a, b) { return b.localeCompare(a, undefined, { sensitivity: 'base' }); });
                cy.log('Original Order:', values.join(', '));
                cy.log('Expected Descending Order:', sortedValues.join(', '));
                expect(values).to.deep.equal(sortedValues);
            });
        });
    });
});
