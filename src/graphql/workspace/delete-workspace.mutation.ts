import { graphql } from 'gql';

export const DELETE_WORKSPACE = graphql(`
  mutation DeleteWorkSpace($deleteWorkspaceInput: WorkspaceDeleteInput) {
    deleteWorkSpace(deleteWorkspaceInput: $deleteWorkspaceInput)
  }
`);
