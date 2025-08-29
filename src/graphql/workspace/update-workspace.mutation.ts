import { graphql } from 'gql';

export const UPDATE_WORKSPACE = graphql(`
  mutation UpdateWorkspace($updateWorkspaceInput: UpdateWorkspaceInput!) {
    updateWorkspace(updateWorkspaceInput: $updateWorkspaceInput) {
      id
    }
  }
`);
