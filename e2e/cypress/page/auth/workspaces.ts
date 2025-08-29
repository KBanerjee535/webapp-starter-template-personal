// workspace.ts
import { Locators } from '../locators';

export default class Workspace {
  // Add a new workspace
  addWorkspace(workspaceName: string): void {
    cy.get(Locators.workspaceModules.addWorkspaceButton).click();
    cy.get(Locators.workspaceModules.createWorkspace).type(workspaceName);
    cy.get(Locators.workspaceModules.workspaceButton).click();
  }

  // Edit an existing workspace
  editWorkspace(workspaceEdit: string): void {
    cy.get(Locators.workspaceModules.createWorkspace).clear().type(workspaceEdit); // Assuming you're clearing the input and typing a new value
    cy.get(Locators.workspaceModules.workspaceButton).click(); // Click the button to save the changes
  }
}
