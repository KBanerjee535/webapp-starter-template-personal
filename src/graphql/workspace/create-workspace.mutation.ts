import { graphql } from 'gql';

export const CREATE_WORKSPACE = graphql(`
  mutation CreateWorkspace($createWorkspaceInput: CreateWorkspaceInput!) {
    createWorkspace(createWorkspaceInput: $createWorkspaceInput) {
      id
    }
  }
`);
