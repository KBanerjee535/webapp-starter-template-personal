import { graphql } from 'gql';

export const RESTORE_WORKSPACE = graphql(`
  mutation Mutation($restoreWorkspaceInput: WorkspaceRestoreInput) {
    restoreWorkSpace(restoreWorkspaceInput: $restoreWorkspaceInput)
  }
`);
