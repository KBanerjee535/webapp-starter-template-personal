"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// workspace.ts
var locators_1 = require("../locators");
var Workspace = /** @class */ (function () {
    function Workspace() {
    }
    // Add a new workspace
    Workspace.prototype.addWorkspace = function (workspaceName) {
        cy.get(locators_1.Locators.workspaceModules.addWorkspaceButton).click();
        cy.get(locators_1.Locators.workspaceModules.createWorkspace).type(workspaceName);
        cy.get(locators_1.Locators.workspaceModules.workspaceButton).click();
    };
    // Edit an existing workspace
    Workspace.prototype.editWorkspace = function (workspaceEdit) {
        cy.get(locators_1.Locators.workspaceModules.createWorkspace).clear().type(workspaceEdit); // Assuming you're clearing the input and typing a new value
        cy.get(locators_1.Locators.workspaceModules.workspaceButton).click(); // Click the button to save the changes
    };
    return Workspace;
}());
exports.default = Workspace;
